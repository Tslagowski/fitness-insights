# TypeScript 7 upgrade check

Checked 2026-12-08 (issue #47). Result: **blocked, `typescript` stays at 5.9.3** with `vue-tsc` 3.3.11.

Scratch copy of the repo with `typescript@7.0.2` (npm `latest`) and `vue-tsc@3.4.1` (newest), exact pins, then `npm run typecheck`:

- `npm ls` reports `typescript@7.0.2` invalid: `<7` required by `@volar/typescript@2.4.33` and `@volar/language-service@2.4.33`, even though vue-tsc declares `typescript >=5.0.0`.
- `vue-tsc --noEmit` crashes:
  `Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: Package subpath './lib/tsc' is not defined by "exports" in node_modules/typescript/package.json`
  (raised from `resolveTscPath` in `vue-tsc/index.js`; TS 7 no longer ships the JS `lib/tsc` entry point).
- Plain `tsc` is not an acceptable substitute: it cannot resolve `.vue` imports.

## Condition for retrying

Retry when a vue-tsc release (newer than 3.4.1) documents TypeScript 7 support and its `@volar/typescript` no longer caps `typescript` at `<7`. Then, in a scratch copy, install it with the latest stable `typescript`, run `npm run typecheck`, and only commit exact pins if that passes along with `npm test` and `npm run build`.
