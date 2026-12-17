# Movie proxy libraries

These files are unmodified builds from npm, made by [Mercury Workshop](https://github.com/MercuryWorkshop). They're licensed under the GNU AGPL v3, and their source code is linked below.

| File | Package | Version | Source |
| --- | --- | --- | --- |
| `scramjet.js`, `scramjet.wasm` | `@mercuryworkshop/scramjet` | 2.1.0 | [MercuryWorkshop/scramjet](https://github.com/MercuryWorkshop/scramjet) |
| `controller.api.js`, `controller.sw.js`, `controller.inject.js` | `@mercuryworkshop/scramjet-controller` | 0.1.0 | [scramjet/packages/controller](https://github.com/MercuryWorkshop/scramjet/tree/main/packages/controller) |
| `libcurl-transport.js` (the package's `dist/index.mjs`) | `@mercuryworkshop/libcurl-transport` | 2.0.6 | [MercuryWorkshop/libcurl-transport](https://github.com/MercuryWorkshop/libcurl-transport) |

To update them, download the newer packages from npm and copy the same files over. The controller only works with the Scramjet version it was built for, so update both together.
