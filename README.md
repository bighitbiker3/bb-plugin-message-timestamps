# Message Timestamps for BB

Shows the time you sent each message right above your bubbles in BB chat windows.

- Today: `12:43 PM`
- Yesterday: `Yesterday 12:43 PM`
- Older: `Aug 12, 12:43 PM` (includes year for prior years)

Hover the time for the full date. Uses BB's `experimental_messageMetadata` slot
(`placement: "above"`) so timestamps come directly from the mounted timeline —
zero RPC calls, zero polling, zero server event handlers, and zero runtime
dependencies.

## Requirements

- BB `>= 0.52` (`@get-bb/plugin-sdk >= 0.6.255`)

## Local development

```sh
npm install
npm run typecheck
npm test
bb plugin build .
bb plugin install .
```
