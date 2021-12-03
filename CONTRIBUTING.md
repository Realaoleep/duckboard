# Contributing

Small project, few rules:

- `npm test` before every push - CI mirrors it.
- Zero dependencies in `lib/` is a hard rule. Node's built-ins only.
- One topic per PR; keep diffs focused.
- Commit style: `area: change` prefixes, present tense.
- Tests live in `test/test-*.js` with the plain runner - no frameworks.

Bug reports: include node version, the route patterns you use, and a
minimal repro script.
