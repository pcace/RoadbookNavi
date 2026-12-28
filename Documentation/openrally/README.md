# OpenRally in RoadbookNavi

The library exchanges finished roadbooks as GPX 1.1 with OpenRally
extensions. The planner still uses plain GPX as a template. A planning copy
can recalculate a route from a track while keeping the imported book intact.
Keep the RN2 source for editable drawings, smart tags and layout choices.

## Supported exchange

[OpenRally v1.0.2 Cross-Country](https://github.com/openrally/openrally/tree/v1.0.2/cross-country)
is the writing baseline for new roadbooks and RN2 conversions. The reader
also recognizes compatible Cross-Country files using the v1.0.0, v1.0.1 and
v1.0.3 namespace URIs. The prefix is arbitrary. No schema download, account
or route calculation is needed to open an existing book.

| Data      | Interpretation                                                                                                                                                                                                        |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Document  | One stage per UTF-8 GPX file. At most 25 MB and 20,000 roadbook entries.                                                                                                                                              |
| Metadata  | Title, units and optional total book distance. Distances in kilometres for metric files. Both spellings `statue` and `statute` indicate miles. The reader converts distances to metres.                               |
| Waypoints | One visible entry per `wpt`, in document order. Coordinates, name, optional description or comment, cumulative `distance` and optional integer `cap` in degrees. Zero is a valid heading.                             |
| Drawing   | `tulip` and `notes` contain self-contained SVG or PNG/JPEG data URLs. Unsupported or external drawing content can prevent import. Plain notes are preserved. Long notes can be abbreviated on a fixed-height PDF row. |
| Controls  | Display supported instructions including dangers, speeds, zone boundaries, stops and time controls. No timing, waypoint validation, speed monitoring or scoring.                                                      |
| Geometry  | Optional `trk` with a single continuous segment. The exact track, elevation where available and waypoint coordinates remain distinct. Sharing without the track still reveals waypoint locations.                     |

[The reader and writer](../../src/core/openrally.ts) check the fields used for
navigation. Ambiguous kilometre resets, tied or decreasing distances,
placeholder targets at 0/0, additional GPX routes, mixed versions and
unsupported rally instructions stop the import. The reader does not claim
complete XSD validation. These restrictions protect the distance-based index
used to select the next entry.

An imported book retains the original XML alongside its display data.
**Original OpenRally** returns that source text. Regular export keeps its
version, precision and additional fields, applies any title change and
optionally removes the track. Opening a file on the web may strip a UTF-8
byte order mark. Existing local projects need no migration.

## Checking interoperability

[route2.gpx](route2.gpx) is a test vector based on
[route2.json](../../src/fixtures/route2.json), with four sample text notes
and one drawing in the notes column. Use it for format testing only.

- 53 track points with elevations and six waypoints with SVG tulips.
- Expected index distances in metres are 0, 86, 966, 1143, 1327 and 1890.
- Expected CAP values are 248, 273, 167, 189, 107 and 107.
- The second entry has a graphic and the text `A & B`. Its distance from
  the preceding point is 86 m. The PDF shows 880 m to the next point.
- Without the track, the book must produce the same index and drawings.

Run `pnpm test` and the [manual exchange checks](../../TESTING.md#openrally-exchange).
For independent validation, check out the upstream v1.0.2 tag. From its
repository root, use the following command on a **newly generated** file.

```sh
xmllint --nonet --noout --schema cross-country/test_wrapper.xsd /path/to/route.openrally.gpx
```

Check a negative copy with `<or:danger>4</or:danger>` inside one waypoint's
extensions. The wrapper must reject it. The release wrapper's import still
says v1.0.1 while its target schema says v1.0.2. libxml2 accepted the positive
examples with both the original and a locally corrected wrapper.

## Priorities for upstream contributions

1. **Publish a reference stage and expected output.** A small, public route
   with a loop, separate waypoint and track positions, real SVG and PNG
   drawings and a reference rendering would let independent readers compare
   results. Include files with and without a track. The current examples use
   placeholder positions. [Issue #7](https://github.com/openrally/openrally/issues/7)
   reports missing drawings in Rally Navigator imports.
2. **Specify distance and ordering rules.** Document printed distance,
   cumulative progress, the exact row where a reset applies, rounding and
   multiple controls at one distance. State which row owns each partial
   distance. [PR #9](https://github.com/openrally/openrally/pull/9) proposes
   distance from the preceding point. The [review](https://github.com/openrally/openrally/pull/9#pullrequestreview-6529510459)
   discusses alternative attributes and a minor release. A loop fixture
   should also define how to match repeated locations to track positions.
3. **Define a portable graphics subset.** Cover viewports, marker sizing,
   local references, raster image types, text fallbacks and behaviour when
   a reader cannot reproduce a symbol. Include valid and invalid examples
   so losing a turn arrow fails a test.
4. **Align release schemas and compatibility tests.** Reconcile transfer
   times in [#3](https://github.com/openrally/openrally/pull/3) and #9.
   Apply the reader guidance in [#10](https://github.com/openrally/openrally/pull/10)
   and the offline checks in [#11](https://github.com/openrally/openrally/pull/11).
   [#6](https://github.com/openrally/openrally/pull/6) would help publish
   the schemas. Tag each supported set of rules explicitly.

To reproduce the version issue, these are the strict wrapper results for
the upstream files checked during development. CC means Cross-Country
and RR means Road Rally.

| Input                        | v1.0.2 | Master | #3   | #9 CC | #9 RR |
| ---------------------------- | ------ | ------ | ---- | ----- | ----- |
| v1.0.2 example or route2.gpx | pass   | fail   | fail | fail  | fail  |
| Master example               | fail   | pass   | pass | pass  | pass  |
| #3 example                   | fail   | fail   | pass | fail  | fail  |
| #9 CC example                | fail   | fail   | fail | pass  | pass  |
| #9 RR example                | fail   | fail   | fail | fail  | pass  |

The checked commits were `e8a1e25`, `e5ea5fa`, `8ee0a3f` and `128f737`
respectively. All but the release used the same v1.0.3 URI. For example,
`dt time="600"` passed only the two #9 validators. Passing a schema test
cannot establish whether a third-party application will preserve a book.
