import type { BbPluginApi } from "@get-bb/plugin-sdk";

// Message timestamps come directly from BB's timeline metadata slot
// (experimental_messageMetadata) in app.tsx, so the server registers zero
// RPC handlers, zero event listeners, and zero background tasks.
export default function plugin(_bb: BbPluginApi) {}
