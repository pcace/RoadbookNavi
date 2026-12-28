<h1 align="center">
  <a href="https://roadbooknavi.de">
    <img src=".github/assets/readme-header.svg" alt="RoadbookNavi" width="720" />
  </a>
</h1>

<p align="center">
Route planner, roadbook generator, PDF exporter, and GPS navigation app for macOS,
Windows, Linux, and Android. Import and export OpenRally GPX roadbooks and
Rally Navigator 2 projects. Export tracks as GPX or GeoJSON and print roadbooks
as PDFs. No account required.
</p>

<p align="center">
  <a href="https://roadbooknavi.de">Website</a> ·
  <a href="https://roadbooknavi.de/app/">Start online</a> ·
  <a href="https://github.com/pcace/RoadbookNavi/releases/latest">Downloads</a> ·
  <a href="https://roadbooknavi.de/help/en/">Help</a> ·
  <a href="https://github.com/pcace/RoadbookNavi/issues">Issues</a>
</p>

## First steps

Follow the illustrated handbook: [English](public/help/en.md) ·
[Deutsch](public/help/de.md). It covers planning, renaming, deleting, exports,
GPS navigation and offline preparation. The same Markdown guides are available
in the app through **Help** and on the website.

For a finished [OpenRally roadbook](public/help/en.md#open-a-roadbook-you-received),
open the GPX file in **Routes List**. Its entries and drawings work without a
track. For an ordinary GPX track, use **Import GPX Template** in the planner
to calculate a new route.

## Development

```bash
pnpm install
pnpm dev
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, builds, and checks;
[ARCHITECTURE.md](ARCHITECTURE.md) for the code structure; and
[RELEASING.md](RELEASING.md) for releases.

## License

[GPL-3.0-only](LICENSE). Preserve [NOTICE](NOTICE) when redistributing.
Bundled components and assets retain their own licenses; see
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
