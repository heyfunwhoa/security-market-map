import { initBotId } from "botid/client/core";

// Invisible bot check on the reader feedback form only (see app/api/feedback/route.ts).
initBotId({
  protect: [{ path: "/api/feedback", method: "POST" }],
});
