# Changelog

## [4.3.0](https://github.com/Zoramite/literally/compare/literally-v4.2.0...literally-v4.3.0) (2026-12-16)


### Features

* add er-tabs, er-segmented-control, interactive a11y controller, and form ergonomics ([a583a8d](https://github.com/Zoramite/literally/commit/a583a8d40e58d0b32f445b6d9a7b335d5da66bf3))

## [4.2.0](https://github.com/Zoramite/literally/compare/literally-v4.1.0...literally-v4.2.0) (2026-12-16)


### Features

* improve UI a11y, native links, decoupled tokens, and add er-dialog ([e1d8cd7](https://github.com/Zoramite/literally/commit/e1d8cd7cb1e6909347b8ce0bd2a270079f2cd16d))

## [4.1.0](https://github.com/Zoramite/literally/compare/literally-v4.0.0...literally-v4.1.0) (2026-11-27)


### Features

* add LocalizationConsumerMixin and enhance router with setRootPath support ([7ee6d85](https://github.com/Zoramite/literally/commit/7ee6d85ee4c04226c3dc5206443681293a399fe9))
* add page meta management and SSR rendering for routing ([aa62844](https://github.com/Zoramite/literally/commit/aa628442eb65ad5fd5bb9dc2bfc721fbadbe99d8))
* support dynamic function titles and titleKey options in router page titles ([06d3292](https://github.com/Zoramite/literally/commit/06d32923957435781d49e23ba7eb06b00bf9a43d))


### Bug Fixes

* debounce duplicate route changed debug logs in router mixin ([1436ac9](https://github.com/Zoramite/literally/commit/1436ac9ea4e352284e2c651a25467f2dfd015407))

## [4.0.0](https://github.com/Zoramite/literally/compare/literally-v3.9.0...literally-v4.0.0) (2026-11-18)


### ⚠ BREAKING CHANGES

* extract UI and layout components into @littoral/ui

### Features

* add RedirectRoute and support navigation history replacement ([fcce980](https://github.com/Zoramite/literally/commit/fcce980c65904fb72526d7189bffbcc2fbe7a68f))
* extract UI and layout components into @littoral/ui ([6cb0ef9](https://github.com/Zoramite/literally/commit/6cb0ef99f6eb06f43fe1323eabff38b3e26e4c23))

## [3.9.0](https://github.com/Zoramite/literally/compare/literally-v3.8.0...literally-v3.9.0) (2026-11-12)


### Features

* add automatic page title management and route page options to router mixin ([ff0388a](https://github.com/Zoramite/literally/commit/ff0388a94293b2cc290b9d25ebdbcea8e8bb832e))

## [3.8.0](https://github.com/Zoramite/literally/compare/literally-v3.7.0...literally-v3.8.0) (2026-11-01)


### Features

* add feature flag system and firebase Firestore storage adapter ([631af35](https://github.com/Zoramite/literally/commit/631af35bc39fa4e9f34b32c2b09b66a9bbe54fd4))
* pass permissions to route content rendering and update component documentation ([0db157a](https://github.com/Zoramite/literally/commit/0db157ac951be840900df937e866d41dcdfc683b))


### Bug Fixes

* import er-icon component in er-fab and add test for its registration ([a3bbd50](https://github.com/Zoramite/literally/commit/a3bbd50b26824c32bc85a0cc5c5494b4034fcbcb))
* Set default font settings for theme mixin ([f098cca](https://github.com/Zoramite/literally/commit/f098cca201140a5091d6f2b3dd557bb3d28a3d51))

## [3.7.0](https://github.com/Zoramite/literally/compare/literally-v3.6.0...literally-v3.7.0) (2026-10-25)


### Features

* Flexible routing types and resolvers ([de12691](https://github.com/Zoramite/literally/commit/de1269147cece6f7f3f6c9c142001e0d6d55c61b))

## [3.6.0](https://github.com/Zoramite/literally/compare/literally-v3.5.0...literally-v3.6.0) (2026-10-20)


### Features

* add er-button component with stories and tests ([6cad7e8](https://github.com/Zoramite/literally/commit/6cad7e86e87571bc92c933db16d0cc9bf760e25b))

## [3.5.0](https://github.com/Zoramite/literally/compare/literally-v3.4.0...literally-v3.5.0) (2026-10-19)


### Features

* add navigation blocking and router context capabilities to router mixin ([d2819dd](https://github.com/Zoramite/literally/commit/d2819dd42fcbcbaa50f9cc3e6ada997a1ea7fcf0))

## [3.4.0](https://github.com/Zoramite/literally/compare/literally-v3.3.0...literally-v3.4.0) (2026-09-30)


### Features

* add subgrid detection and full-width host styles to er-grid ([ff70c2b](https://github.com/Zoramite/literally/commit/ff70c2beff71bcc0ce29ee0ed810420c27a068b3))
* add subgrid support and documentation for ErGrid components ([80d99ea](https://github.com/Zoramite/literally/commit/80d99ea2e9dc89505092ac639636ac00128483fb))

## [3.3.0](https://github.com/Zoramite/literally/compare/literally-v3.2.0...literally-v3.3.0) (2026-09-19)


### Features

* add surface and container theme options to components and stories ([2af8ead](https://github.com/Zoramite/literally/commit/2af8ead0ae0b9b752c2069ad438d3fb578149700))

## [3.2.0](https://github.com/Zoramite/literally/compare/literally-v3.1.0...literally-v3.2.0) (2026-09-04)

### Features

- add design token aliases mapping --er-color variables to --md-sys-color tokens ([75c5bbf](https://github.com/Zoramite/literally/commit/75c5bbf2347db880b5034797bd73a1655ce4eee2))
- enable overwriting of existing routes in the router trie ([fd40767](https://github.com/Zoramite/literally/commit/fd4076765bf096ee13c1bbf21013252f7a29c633))
- enable support for arbitrary custom number formatters in localization configuration and templates ([7f5cd47](https://github.com/Zoramite/literally/commit/7f5cd47a50a1c6a78640e845ced11d24a918dae4))
- Grid overlay component ([cb36886](https://github.com/Zoramite/literally/commit/cb3688651c26ee324e0527ff3a44b66aad8c5717))
- implement escape sequence unescaping for quoted YAML strings ([8e84238](https://github.com/Zoramite/literally/commit/8e84238ef7f9b364e55d37bcd0246e1467f158d6))
- update er-card border fallback chain and add themeSurfaceContainerLow style variant ([ca31515](https://github.com/Zoramite/literally/commit/ca31515a5e1bc28f83f64345282f11a37a8262f9))

### Bug Fixes

- append 5-minute interval timestamp to locale fetch requests to bypass caching ([3fc57a6](https://github.com/Zoramite/literally/commit/3fc57a6d4955ce70e6a68c1d254e049f63b696a3))
- Header fonts were not being correctly applied ([f4f7391](https://github.com/Zoramite/literally/commit/f4f7391b5afd7257469d7defd798a8855eb6459a))

## [3.1.0](https://github.com/Zoramite/literally/compare/literally-v3.0.0...literally-v3.1.0) (2026-07-20)

### Features

- Ability to use the router using hash or paths ([60520f7](https://github.com/Zoramite/literally/commit/60520f7aa0af7b720bef41451b7b7647b78e4778))
- Loading placeholder ([3e28740](https://github.com/Zoramite/literally/commit/3e287409e57a8e14e2e73d3aa9647030a3b2d9af))

### Bug Fixes

- Missed classname changes in normalization ([1adac6d](https://github.com/Zoramite/literally/commit/1adac6d6c8e691397a50b451661b9f284c4d202a))

## [3.0.0](https://github.com/Zoramite/literally/compare/literally-v2.6.0...literally-v3.0.0) (2026-07-14)

### ⚠ BREAKING CHANGES

- Normalize CSS classes to camelCase and add class documentation

### Features

- Normalize CSS classes to camelCase and add class documentation ([27a0b61](https://github.com/Zoramite/literally/commit/27a0b615cce30c321866feeb1143eeb5518afbe4))

## [2.6.0](https://github.com/Zoramite/literally/compare/literally-v2.5.0...literally-v2.6.0) (2026-07-13)

### Features

- Debounce mixin ([f0ba271](https://github.com/Zoramite/literally/commit/f0ba271b7f888f482de0f59ecb6c33efdd86d954))
- Icon highlight color ([fcfac91](https://github.com/Zoramite/literally/commit/fcfac9171063a474baeea1d1bf2174501b55ea5f))
- Improved er-card options for themes ([e386999](https://github.com/Zoramite/literally/commit/e386999678960c3ff4f7a3ab98e02dc9ebfec281))
- Wrap option for chip ([183ac8c](https://github.com/Zoramite/literally/commit/183ac8c22b3ee98c0f9e854bdf3b37905de7c9d4))

### Bug Fixes

- Adjust type of timeout id for RAF ([22a2e79](https://github.com/Zoramite/literally/commit/22a2e79ce91a065c61f006372aa8a1969b9a37e3))
- Correct a bug with how pop state handles back navigation ([91e67ab](https://github.com/Zoramite/literally/commit/91e67ab79191069d4b10ee24db4a84370424cb14))
- Ignore query params during routing ([420cf98](https://github.com/Zoramite/literally/commit/420cf98708da8c73d6451535be4bafd724325ee3))
- Improve the highlight to fix border issues ([13975d2](https://github.com/Zoramite/literally/commit/13975d219365b0f7c68c1c8413e4e41c1e9aeebb))
- Remove conflicting function definitions for debounce ([ad43e7f](https://github.com/Zoramite/literally/commit/ad43e7f642615995526ca7d193cfae97bb1f6726))
- Update chip to allow full width and fix hover effect ([e0d73ac](https://github.com/Zoramite/literally/commit/e0d73acf93db8098a91703d9aee877f7753b67d1))
- Update theme for error card to follow conventions ([4a6a763](https://github.com/Zoramite/literally/commit/4a6a76311fb1a146b02dfd1df57ea2690b8d4525))
