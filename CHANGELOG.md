## [1.42.0](https://github.com/pcace/RoadbookNavi/compare/v1.41.1...v1.42.0) (2026-12-28)

### New features

- import and export OpenRally GPX roadbooks ([#113](https://github.com/pcace/RoadbookNavi/issues/113)) ([543c823](https://github.com/pcace/RoadbookNavi/commit/543c823e7857453339c14104c239481c9872e18c))

### Build and dependencies

- move native releases to macOS 15 runners ([bc9df10](https://github.com/pcace/RoadbookNavi/commit/bc9df104f5ce0df59f226f9e218999e43a0229cd))

## [1.41.1](https://github.com/pcace/RoadbookNavi/compare/v1.41.0...v1.41.1) (2026-11-09)

### Bug fixes

- keep iPhone roadbook controls clear of browser bars ([e83280a](https://github.com/pcace/RoadbookNavi/commit/e83280ab0b817e0a47265637a750d05ddde88eac))
- move help below downloads and open translated guides ([3a4c4ab](https://github.com/pcace/RoadbookNavi/commit/3a4c4ab6cf1099f7ca3eafc5217b3afbe2bd9a6b))
- remove the empty strip below iPhone controls ([9a66390](https://github.com/pcace/RoadbookNavi/commit/9a66390dbaa0837d3e0768dd16d1eeb2413ecf5e))
- restore the planner after the iOS keyboard closes ([37b14fd](https://github.com/pcace/RoadbookNavi/commit/37b14fdf8c42c025ca541e045f8a07ae6bda7e86))

## [1.41.0](https://github.com/pcace/RoadbookNavi/compare/v1.40.0...v1.41.0) (2026-11-01)

### New features

- add searchable user guides with current screenshots ([9a9f2e6](https://github.com/pcace/RoadbookNavi/commit/9a9f2e62d2a57e790efe4a2abd40e45ab3e1548b))
- add Spanish and French language support ([cd48401](https://github.com/pcace/RoadbookNavi/commit/cd484010bb7f087fd5f8fa8ce71c123624b4c7ce))
- translate the updated user guide into Spanish and French ([c594987](https://github.com/pcace/RoadbookNavi/commit/c5949870bd5276a7cd4e68512b22dbc65d83ea82))

### Documentation

- polish the GitHub project landing page ([e299873](https://github.com/pcace/RoadbookNavi/commit/e29987387a8a35532d8a023422baacb24cfbced8))

## [1.41.0-beta.1](https://github.com/pcace/RoadbookNavi/compare/v1.40.0...v1.41.0-beta.1) (2026-11-01)

### New features

- add searchable user guides with current screenshots ([9a9f2e6](https://github.com/pcace/RoadbookNavi/commit/9a9f2e62d2a57e790efe4a2abd40e45ab3e1548b))
- add Spanish and French language support ([cd48401](https://github.com/pcace/RoadbookNavi/commit/cd484010bb7f087fd5f8fa8ce71c123624b4c7ce))
- translate the updated user guide into Spanish and French ([c594987](https://github.com/pcace/RoadbookNavi/commit/c5949870bd5276a7cd4e68512b22dbc65d83ea82))

### Documentation

- polish the GitHub project landing page ([e299873](https://github.com/pcace/RoadbookNavi/commit/e29987387a8a35532d8a023422baacb24cfbced8))

## [1.40.0](https://github.com/pcace/RoadbookNavi/compare/v1.39.0...v1.40.0) (2026-10-31)

### New features

- add beta web app with online BRouter routing ([fa9e0c9](https://github.com/pcace/RoadbookNavi/commit/fa9e0c9d802d469755a8df8b7a3cd5afab3e1b4c))
- add direct installer downloads to the website ([5e8a47a](https://github.com/pcace/RoadbookNavi/commit/5e8a47acdc16dbe15b11d3fef620a71e2f5c7a90))
- **ci:** add persistent Goose PR reviews ([d7c9b3e](https://github.com/pcace/RoadbookNavi/commit/d7c9b3e9527c35502ddf6651d6675c1bd7f86b1c))
- replace Goose reviewer with Pi and GitHub Agentic Workflows ([78fbbe6](https://github.com/pcace/RoadbookNavi/commit/78fbbe6ad10cf0d67282a83ff4090350f12cc561))

### Bug fixes

- **ci:** accept native Goose shell output normalization ([c0a7de3](https://github.com/pcace/RoadbookNavi/commit/c0a7de385c2468e2fca1976be59ecf9d58c19841))
- **ci:** preserve multiline task context during recipe rendering ([37248e0](https://github.com/pcace/RoadbookNavi/commit/37248e0d8043026800eaf119b056856df8e2f0a1))
- **ci:** reply automatically to PR comments and pushes ([e0d477c](https://github.com/pcace/RoadbookNavi/commit/e0d477c3e21ba6fa85fe0fc829e743afdf8c8ba2))
- **ci:** require fresh context before accepting continued reviews ([6c5faf3](https://github.com/pcace/RoadbookNavi/commit/6c5faf346433f3c80b1287fb5d58e349b3a85961))
- **ci:** restore PR sessions and answer explicit review commands ([132902b](https://github.com/pcace/RoadbookNavi/commit/132902b3953a0979ca26ea6496a4206b10b459e0))
- **deps:** adapt to pbf and pdfjs API changes ([c257da6](https://github.com/pcace/RoadbookNavi/commit/c257da6b4e59e20f14143adcbbc9686bf9d197db))
- ground review severity in actual impact ([e3da2be](https://github.com/pcace/RoadbookNavi/commit/e3da2be87454e5e5b618d5dcff42e8626c8a4bb1))
- let the reviewer read its previous bot comments ([c6fa7fd](https://github.com/pcace/RoadbookNavi/commit/c6fa7fdcea5f197dafcb321b6853bc65c8f81a1f))
- preserve PR discussion links through phone redaction ([4b47f0b](https://github.com/pcace/RoadbookNavi/commit/4b47f0b3785c39bd989c22a8b24a72b4d9664e68))
- publish all reviewer thread replies in one bounded batch ([76d8d3b](https://github.com/pcace/RoadbookNavi/commit/76d8d3b1705b430f74646b5bb19e32c79e5f9b7b))
- publish releases after maintainer merges version PRs ([c9f3fe5](https://github.com/pcace/RoadbookNavi/commit/c9f3fe56b2ac18820ace23f15657d0df2769733e))
- read approved inline threads with complete REST metadata ([a712402](https://github.com/pcace/RoadbookNavi/commit/a712402d5a2a589c06be54f147548db89fb256d7))
- read roadbook PDF text without stream async iteration ([7dc15f6](https://github.com/pcace/RoadbookNavi/commit/7dc15f6a8a2df5148d0c5d417118772434e49403))
- remove trailing whitespace from roadbook PDF views ([3d81029](https://github.com/pcace/RoadbookNavi/commit/3d81029a4164cc5c5fc8a5cd17d9e3cfe13b9c28))
- remove web beta notice above roadbooks ([69a1b34](https://github.com/pcace/RoadbookNavi/commit/69a1b34964c44540ce68d27d2352124ee4aab951))
- render encoded comment links as explicit Markdown ([ad6574e](https://github.com/pcace/RoadbookNavi/commit/ad6574e1900cb66fa3582dd1d606cdde1ba44d2d))
- require demonstrated impact when reassessing review priority ([4bcecb9](https://github.com/pcace/RoadbookNavi/commit/4bcecb9bf3103734482edad7a8446f0a7eae4b22))
- restore native builds, map tiles and roadbook PDFs ([4077fc8](https://github.com/pcace/RoadbookNavi/commit/4077fc8332cfef96e4c5c2fff41e35c6bda4d927))
- review exact PR files after framework configuration restoration ([bf75800](https://github.com/pcace/RoadbookNavi/commit/bf758007a89fb7da5dfaa293430ba8491128627d))
- **review:** explain provider failures without losing PR memory ([d9af06c](https://github.com/pcace/RoadbookNavi/commit/d9af06cab22404be7e207ac450700126e3f71dbf))
- support reviewer models absent from the pricing catalog ([5067d9b](https://github.com/pcace/RoadbookNavi/commit/5067d9bca7af83c101dbd2031aaf16a49c24792b))
- update release tooling for current changelog preset ([eaf621f](https://github.com/pcace/RoadbookNavi/commit/eaf621f967d0391b7fc97f1328d4c229cf0d3b53))
- use GitHub node IDs for reviewer thread replies ([1b36764](https://github.com/pcace/RoadbookNavi/commit/1b36764a270e916a4ac6ce63c364f23e7a7cab45))

### Documentation

- add repository skill for safe PDF runtime updates ([d5648bc](https://github.com/pcace/RoadbookNavi/commit/d5648bc760ce5ce54172cab3de4353f980526b93))
- **ci:** clarify review continuation verification ([7594b5e](https://github.com/pcace/RoadbookNavi/commit/7594b5ea531c4a236ffe20ba46ff3730eefe252e))
- **ci:** record successful review session continuation ([5268d8b](https://github.com/pcace/RoadbookNavi/commit/5268d8b3771999f28be255fe36a989d8792f917c))
- explain discussion visibility boundary ([1e0644e](https://github.com/pcace/RoadbookNavi/commit/1e0644ed86b60d6f388af83db08a9aed206d3da9))
- keep website setup documentation self-contained ([bf00f55](https://github.com/pcace/RoadbookNavi/commit/bf00f5542da54d23b1f7ec9711082ced4444a7b0))
- keep website setup documentation self-contained ([c9828f7](https://github.com/pcace/RoadbookNavi/commit/c9828f77897ba445f70136b58d77559eadf818c6))
- reduce readmes to essential project information ([0e3bf1d](https://github.com/pcace/RoadbookNavi/commit/0e3bf1d2fefee74a773797bbcb91f9f1a7d30747))
- reduce readmes to essential project information ([e27bdef](https://github.com/pcace/RoadbookNavi/commit/e27bdef23dcce88808e9bfb2d530e62ac6ec2224))
- update the production web app labels ([46ee7d7](https://github.com/pcace/RoadbookNavi/commit/46ee7d72834de84b86b292535a510b02b592c0bd))
- update the production web app labels ([39043a9](https://github.com/pcace/RoadbookNavi/commit/39043a933a51d833e1f71a75598a3507b2d428bd))

### Build and dependencies

- add staged Pi and OpenRouter integration test ([b270547](https://github.com/pcace/RoadbookNavi/commit/b2705472c92ac502e4fe37d5673acefd957a5b21))
- allow stable Pages dispatch from the default branch ([3cc2129](https://github.com/pcace/RoadbookNavi/commit/3cc21293ed12c62af6a632be29688171719d0f1a))
- install released AI reviewer package ([e3af413](https://github.com/pcace/RoadbookNavi/commit/e3af413f81d9868a870c8507c095bcbf71d3fe31))
- leave generated agentic workflow formatting to the compiler ([dcdf2a3](https://github.com/pcace/RoadbookNavi/commit/dcdf2a3e23172719a6393ff89a39dc3d37abcdd8))
- publish stable website independently from beta ([be3925e](https://github.com/pcace/RoadbookNavi/commit/be3925ea31ab4684bcba7331a0a9c3486f63747c))
- publish the production website from the main repository ([e48cc24](https://github.com/pcace/RoadbookNavi/commit/e48cc24d2b1e00e89476b343d529c53a8ebd6c4f))
- retire the beta website and keep one production site ([26ce45e](https://github.com/pcace/RoadbookNavi/commit/26ce45ee675f7fe21ad58c54da802c24f5c5ea8c))
- **review:** isolate fixed-free provider failures ([a31240f](https://github.com/pcace/RoadbookNavi/commit/a31240f47bae35f68cdf4e555876d868e5cf1f48))
- select the OpenRouter model through a repository variable ([e1ccb84](https://github.com/pcace/RoadbookNavi/commit/e1ccb84fbfd048a36151a4e06f45423e3881473e))
- update AI reviewer package to v0.1.1 ([47b63c8](https://github.com/pcace/RoadbookNavi/commit/47b63c83f5f88c8681f0b7183159b5112ff66c4d))
- verify native Pi search and output detection through OpenRouter ([6564b3b](https://github.com/pcace/RoadbookNavi/commit/6564b3ba77a984cdbef7d9d5066e045809f84831))

## [1.39.0-beta.8](https://github.com/pcace/RoadbookNavi/compare/v1.39.0-beta.7...v1.39.0-beta.8) (2026-10-31)

### New features

- add direct installer downloads to the website ([5e8a47a](https://github.com/pcace/RoadbookNavi/commit/5e8a47acdc16dbe15b11d3fef620a71e2f5c7a90))

### Bug fixes

- read roadbook PDF text without stream async iteration ([7dc15f6](https://github.com/pcace/RoadbookNavi/commit/7dc15f6a8a2df5148d0c5d417118772434e49403))
- remove trailing whitespace from roadbook PDF views ([3d81029](https://github.com/pcace/RoadbookNavi/commit/3d81029a4164cc5c5fc8a5cd17d9e3cfe13b9c28))

### Documentation

- keep website setup documentation self-contained ([bf00f55](https://github.com/pcace/RoadbookNavi/commit/bf00f5542da54d23b1f7ec9711082ced4444a7b0))
- reduce readmes to essential project information ([0e3bf1d](https://github.com/pcace/RoadbookNavi/commit/0e3bf1d2fefee74a773797bbcb91f9f1a7d30747))
- update the production web app labels ([46ee7d7](https://github.com/pcace/RoadbookNavi/commit/46ee7d72834de84b86b292535a510b02b592c0bd))

### Build and dependencies

- allow stable Pages dispatch from the default branch ([3cc2129](https://github.com/pcace/RoadbookNavi/commit/3cc21293ed12c62af6a632be29688171719d0f1a))
- retire the beta website and keep one production site ([26ce45e](https://github.com/pcace/RoadbookNavi/commit/26ce45ee675f7fe21ad58c54da802c24f5c5ea8c))

## [1.39.0-beta.7](https://github.com/pcace/RoadbookNavi/compare/v1.39.0-beta.6...v1.39.0-beta.7) (2026-10-27)

### New features

- add beta web app with online BRouter routing ([fa9e0c9](https://github.com/pcace/RoadbookNavi/commit/fa9e0c9d802d469755a8df8b7a3cd5afab3e1b4c))
- replace Goose reviewer with Pi and GitHub Agentic Workflows ([78fbbe6](https://github.com/pcace/RoadbookNavi/commit/78fbbe6ad10cf0d67282a83ff4090350f12cc561))

### Bug fixes

- **ci:** accept native Goose shell output normalization ([c0a7de3](https://github.com/pcace/RoadbookNavi/commit/c0a7de385c2468e2fca1976be59ecf9d58c19841))
- **ci:** preserve multiline task context during recipe rendering ([37248e0](https://github.com/pcace/RoadbookNavi/commit/37248e0d8043026800eaf119b056856df8e2f0a1))
- **ci:** reply automatically to PR comments and pushes ([e0d477c](https://github.com/pcace/RoadbookNavi/commit/e0d477c3e21ba6fa85fe0fc829e743afdf8c8ba2))
- **ci:** require fresh context before accepting continued reviews ([6c5faf3](https://github.com/pcace/RoadbookNavi/commit/6c5faf346433f3c80b1287fb5d58e349b3a85961))
- **ci:** restore PR sessions and answer explicit review commands ([132902b](https://github.com/pcace/RoadbookNavi/commit/132902b3953a0979ca26ea6496a4206b10b459e0))
- **deps:** adapt to pbf and pdfjs API changes ([c257da6](https://github.com/pcace/RoadbookNavi/commit/c257da6b4e59e20f14143adcbbc9686bf9d197db))
- ground review severity in actual impact ([e3da2be](https://github.com/pcace/RoadbookNavi/commit/e3da2be87454e5e5b618d5dcff42e8626c8a4bb1))
- let the reviewer read its previous bot comments ([c6fa7fd](https://github.com/pcace/RoadbookNavi/commit/c6fa7fdcea5f197dafcb321b6853bc65c8f81a1f))
- preserve PR discussion links through phone redaction ([4b47f0b](https://github.com/pcace/RoadbookNavi/commit/4b47f0b3785c39bd989c22a8b24a72b4d9664e68))
- publish all reviewer thread replies in one bounded batch ([76d8d3b](https://github.com/pcace/RoadbookNavi/commit/76d8d3b1705b430f74646b5bb19e32c79e5f9b7b))
- publish releases after maintainer merges version PRs ([c9f3fe5](https://github.com/pcace/RoadbookNavi/commit/c9f3fe56b2ac18820ace23f15657d0df2769733e))
- read approved inline threads with complete REST metadata ([a712402](https://github.com/pcace/RoadbookNavi/commit/a712402d5a2a589c06be54f147548db89fb256d7))
- remove web beta notice above roadbooks ([69a1b34](https://github.com/pcace/RoadbookNavi/commit/69a1b34964c44540ce68d27d2352124ee4aab951))
- render encoded comment links as explicit Markdown ([ad6574e](https://github.com/pcace/RoadbookNavi/commit/ad6574e1900cb66fa3582dd1d606cdde1ba44d2d))
- require demonstrated impact when reassessing review priority ([4bcecb9](https://github.com/pcace/RoadbookNavi/commit/4bcecb9bf3103734482edad7a8446f0a7eae4b22))
- restore native builds, map tiles and roadbook PDFs ([4077fc8](https://github.com/pcace/RoadbookNavi/commit/4077fc8332cfef96e4c5c2fff41e35c6bda4d927))
- review exact PR files after framework configuration restoration ([bf75800](https://github.com/pcace/RoadbookNavi/commit/bf758007a89fb7da5dfaa293430ba8491128627d))
- **review:** explain provider failures without losing PR memory ([d9af06c](https://github.com/pcace/RoadbookNavi/commit/d9af06cab22404be7e207ac450700126e3f71dbf))
- support reviewer models absent from the pricing catalog ([5067d9b](https://github.com/pcace/RoadbookNavi/commit/5067d9bca7af83c101dbd2031aaf16a49c24792b))
- update release tooling for current changelog preset ([eaf621f](https://github.com/pcace/RoadbookNavi/commit/eaf621f967d0391b7fc97f1328d4c229cf0d3b53))
- use GitHub node IDs for reviewer thread replies ([1b36764](https://github.com/pcace/RoadbookNavi/commit/1b36764a270e916a4ac6ce63c364f23e7a7cab45))

### Documentation

- add repository skill for safe PDF runtime updates ([d5648bc](https://github.com/pcace/RoadbookNavi/commit/d5648bc760ce5ce54172cab3de4353f980526b93))
- **ci:** clarify review continuation verification ([7594b5e](https://github.com/pcace/RoadbookNavi/commit/7594b5ea531c4a236ffe20ba46ff3730eefe252e))
- **ci:** record successful review session continuation ([5268d8b](https://github.com/pcace/RoadbookNavi/commit/5268d8b3771999f28be255fe36a989d8792f917c))
- explain discussion visibility boundary ([1e0644e](https://github.com/pcace/RoadbookNavi/commit/1e0644ed86b60d6f388af83db08a9aed206d3da9))

### Build and dependencies

- add staged Pi and OpenRouter integration test ([b270547](https://github.com/pcace/RoadbookNavi/commit/b2705472c92ac502e4fe37d5673acefd957a5b21))
- install released AI reviewer package ([e3af413](https://github.com/pcace/RoadbookNavi/commit/e3af413f81d9868a870c8507c095bcbf71d3fe31))
- leave generated agentic workflow formatting to the compiler ([dcdf2a3](https://github.com/pcace/RoadbookNavi/commit/dcdf2a3e23172719a6393ff89a39dc3d37abcdd8))
- **review:** isolate fixed-free provider failures ([a31240f](https://github.com/pcace/RoadbookNavi/commit/a31240f47bae35f68cdf4e555876d868e5cf1f48))
- select the OpenRouter model through a repository variable ([e1ccb84](https://github.com/pcace/RoadbookNavi/commit/e1ccb84fbfd048a36151a4e06f45423e3881473e))
- update AI reviewer package to v0.1.1 ([47b63c8](https://github.com/pcace/RoadbookNavi/commit/47b63c83f5f88c8681f0b7183159b5112ff66c4d))
- verify native Pi search and output detection through OpenRouter ([6564b3b](https://github.com/pcace/RoadbookNavi/commit/6564b3ba77a984cdbef7d9d5066e045809f84831))

## [1.39.0-beta.6](https://github.com/pcace/RoadbookNavi/compare/v1.39.0-beta.5...v1.39.0-beta.6) (2026-10-21)

### New features

- **ci:** add persistent Goose PR reviews ([d7c9b3e](https://github.com/pcace/RoadbookNavi/commit/d7c9b3e9527c35502ddf6651d6675c1bd7f86b1c))

## [1.39.0](https://github.com/pcace/RoadbookNavi/compare/v1.38.5...v1.39.0) (2026-10-07)

### New features

- load map and routing data on demand ([#9](https://github.com/pcace/RoadbookNavi/issues/9)) ([e261a98](https://github.com/pcace/RoadbookNavi/commit/e261a98cf57d65778a0c8dad40cb95aa13f372fe)), closes [#4](https://github.com/pcace/RoadbookNavi/issues/4) [#5](https://github.com/pcace/RoadbookNavi/issues/5)
- **map:** use on-demand OpenFreeMap and BRouter data ([61116e3](https://github.com/pcace/RoadbookNavi/commit/61116e33fd4088137060d18642df8d4dc635cba2))
- **obf-bridge:** resident OBF query service with vendored sources and build script ([baaf442](https://github.com/pcace/RoadbookNavi/commit/baaf442a377742288b05d0eaf24602c87e25e972))
- **obf-bridge:** rust bridge client with end-to-end test against real OBF ([56ab3ea](https://github.com/pcace/RoadbookNavi/commit/56ab3eab3a925f8675316b6b4117ec490406b8f5))
- **obf:** rebuild storage, catalogue and install around OBF bridge; drop legacy import pipeline ([b5658da](https://github.com/pcace/RoadbookNavi/commit/b5658da967e343823b4c5f84f42ac30566628ebb))
- **settings:** add GitHub release update check ([4cc28c6](https://github.com/pcace/RoadbookNavi/commit/4cc28c6b1d8bd949773c57200873443fe5c28ec7))

### Bug fixes

- :bug: windows routing problems ([f1738cc](https://github.com/pcace/RoadbookNavi/commit/f1738ccf9e3bc98797ed3baeb5ef5842b2cebd96))
- **route-builder:** remove obsolete distance limits ([616c058](https://github.com/pcace/RoadbookNavi/commit/616c05830611fa0acc4bb715f3476d0d43eaf702))
- synchronize main with current dev ([99f0384](https://github.com/pcace/RoadbookNavi/commit/99f03843a421570c3d415c2842f2b5d9bcecc494))
- **windows:** normalize routing engine paths ([f260d46](https://github.com/pcace/RoadbookNavi/commit/f260d46026fad020490d6d77cee2b04b50580f72))

### Documentation

- **obf-spike:** license assessment for OBF data, jars and download endpoint ([9160248](https://github.com/pcace/RoadbookNavi/commit/9160248b89306ec04996f1020c7c095a3e4fc017))
- **region-format:** document OsmAnd OBF spike results and reproduction ([c6e2bda](https://github.com/pcace/RoadbookNavi/commit/c6e2bda130d5b55bebb87d031e8d6f0b6ac2edd1))

### Build and dependencies

- close pull requests with malformed titles ([#4](https://github.com/pcace/RoadbookNavi/issues/4)) ([#5](https://github.com/pcace/RoadbookNavi/issues/5)) ([8172144](https://github.com/pcace/RoadbookNavi/commit/8172144a5c7c47d2759f2ecbb638c3862a56f4bd))

## [1.39.0-beta.5](https://github.com/pcace/RoadbookNavi/compare/v1.39.0-beta.4...v1.39.0-beta.5) (2026-10-04)

### Bug fixes

- **route-builder:** remove obsolete distance limits ([616c058](https://github.com/pcace/RoadbookNavi/commit/616c05830611fa0acc4bb715f3476d0d43eaf702))

## [1.39.0-beta.4](https://github.com/pcace/RoadbookNavi/compare/v1.39.0-beta.3...v1.39.0-beta.4) (2026-10-04)

### Bug fixes

- **windows:** normalize routing engine paths ([f260d46](https://github.com/pcace/RoadbookNavi/commit/f260d46026fad020490d6d77cee2b04b50580f72))

## [1.39.0-beta.3](https://github.com/pcace/RoadbookNavi/compare/v1.39.0-beta.2...v1.39.0-beta.3) (2026-10-04)

### Bug fixes

- :bug: windows routing problems ([f1738cc](https://github.com/pcace/RoadbookNavi/commit/f1738ccf9e3bc98797ed3baeb5ef5842b2cebd96))

## [1.39.0-beta.2](https://github.com/pcace/RoadbookNavi/compare/v1.39.0-beta.1...v1.39.0-beta.2) (2026-10-03)

### New features

- **settings:** add GitHub release update check ([4cc28c6](https://github.com/pcace/RoadbookNavi/commit/4cc28c6b1d8bd949773c57200873443fe5c28ec7))

## [1.39.0-beta.1](https://github.com/pcace/RoadbookNavi/compare/v1.38.5...v1.39.0-beta.1) (2026-10-01)

### New features

- **map:** use on-demand OpenFreeMap and BRouter data ([61116e3](https://github.com/pcace/RoadbookNavi/commit/61116e33fd4088137060d18642df8d4dc635cba2))
- **obf-bridge:** resident OBF query service with vendored sources and build script ([baaf442](https://github.com/pcace/RoadbookNavi/commit/baaf442a377742288b05d0eaf24602c87e25e972))
- **obf-bridge:** rust bridge client with end-to-end test against real OBF ([56ab3ea](https://github.com/pcace/RoadbookNavi/commit/56ab3eab3a925f8675316b6b4117ec490406b8f5))
- **obf:** rebuild storage, catalogue and install around OBF bridge; drop legacy import pipeline ([b5658da](https://github.com/pcace/RoadbookNavi/commit/b5658da967e343823b4c5f84f42ac30566628ebb))

### Documentation

- **obf-spike:** license assessment for OBF data, jars and download endpoint ([9160248](https://github.com/pcace/RoadbookNavi/commit/9160248b89306ec04996f1020c7c095a3e4fc017))
- **region-format:** document OsmAnd OBF spike results and reproduction ([c6e2bda](https://github.com/pcace/RoadbookNavi/commit/c6e2bda130d5b55bebb87d031e8d6f0b6ac2edd1))

### Build and dependencies

- close pull requests with malformed titles ([#4](https://github.com/pcace/RoadbookNavi/issues/4)) ([#5](https://github.com/pcace/RoadbookNavi/issues/5)) ([8172144](https://github.com/pcace/RoadbookNavi/commit/8172144a5c7c47d2759f2ecbb638c3862a56f4bd))

## [1.38.5](https://github.com/pcace/RoadbookNavi/compare/v1.38.4...v1.38.5) (2026-09-29)

### Bug fixes

- **macos:** request location permission ([#7](https://github.com/pcace/RoadbookNavi/issues/7)) ([ff23ede](https://github.com/pcace/RoadbookNavi/commit/ff23ede3af872278fbc007d73f8e90296fd3d73f))

### Build and dependencies

- close pull requests with malformed titles ([#4](https://github.com/pcace/RoadbookNavi/issues/4)) ([e4d6540](https://github.com/pcace/RoadbookNavi/commit/e4d65409952bbd156acd97cc6944e971680f9cff))
- format generated changelog ([ed24eeb](https://github.com/pcace/RoadbookNavi/commit/ed24eeb7d777564d7ed26707c0f5985dd90df18b))

## [1.38.4](https://github.com/pcace/RoadbookNavi/compare/v1.38.3...v1.38.4) (2026-09-29)

### Bug fixes

- use package manager version in workflows ([b209774](https://github.com/pcace/RoadbookNavi/commit/b2097741e1c7ba2f817cd2823e44d966804c0f56))

### Build and dependencies

- configure stable and beta releases ([499a7ad](https://github.com/pcace/RoadbookNavi/commit/499a7ad00abd55867a409cc983a728f7e4625a10))
- use compatible changelog preset ([bfdfbc6](https://github.com/pcace/RoadbookNavi/commit/bfdfbc6a9fc9bc7880a429858817ba3c5b1eac19))

# Changelog

RoadbookNavi is now maintained as a local-first native application. Earlier
server and website release history was removed together with those components.
New releases are recorded by the release workflow described in [RELEASING.md](RELEASING.md).
