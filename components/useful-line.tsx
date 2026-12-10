"use client";

import { useState } from "react";
import { track } from "@vercel/analytics";
import { SomethingOff } from "@/components/something-off";

/** One quiet "Useful?" line. Yes just says thanks; "Not really" opens the Something off? form. */
export function UsefulLine({ record }: { record: string }) {
  const [answered, setAnswered] = useState(false);
  return (
    <p className="mt-6 flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground" data-print="hide">
      {answered ? (
        <span role="status">Thanks.</span>
      ) : (
        <>
          <span>Useful?</span>
          <button
            type="button"
            className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-foreground"
            onClick={() => {
              setAnswered(true);
              track("Prep useful", { record, answer: "yes" });
            }}
          >
            Yes
          </button>
          <span aria-hidden="true">·</span>
          <SomethingOff label="Not really" defaultKind="feedback" record={record} />
        </>
      )}
    </p>
  );
}
