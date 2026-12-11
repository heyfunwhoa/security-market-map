"use client";

import { useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FEEDBACK_EMAIL, type FeedbackKind, feedbackMailto, githubFallbackUrl, MESSAGE_MAX } from "@/lib/feedback";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent"; url?: string }
  | { state: "error"; message: string; fallbackUrl: string };

/**
 * "Something off?" form: no account needed. Files a public GitHub issue for review.
 * Pass record/claimId when the trigger sits next to a specific claim or vendor.
 */
export function SomethingOff({
  label = "Something off?",
  variant = "footer",
  defaultKind = "correction",
  record,
  claimId,
  quote,
}: {
  label?: string;
  variant?: "footer" | "inline" | "button";
  defaultKind?: FeedbackKind;
  record?: string;
  claimId?: string;
  /** The statement being reported, shown so the reader knows what they're commenting on. */
  quote?: string;
}) {
  const page = usePathname() || "/";
  const id = useId();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<FeedbackKind>(defaultKind);
  const [message, setMessage] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const openedAt = useRef(0);

  function onOpenChange(next: boolean) {
    setOpen(next);
    if (next) {
      openedAt.current = Date.now();
      if (status.state === "sent") {
        setMessage("");
        setSourceUrl("");
        setStatus({ state: "idle" });
      }
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ state: "sending" });
    const payload = {
      kind,
      message,
      sourceUrl: sourceUrl || undefined,
      page: page.split("#")[0],
      record,
      claimId,
      website,
      elapsedMs: Date.now() - openedAt.current,
    };
    const fallbackUrl = githubFallbackUrl({ kind, page, record, claimId });
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok: boolean; url?: string; error?: string; fallbackUrl?: string };
      if (result.ok) setStatus({ state: "sent", url: result.url });
      else setStatus({ state: "error", message: result.error ?? "It couldn't be sent.", fallbackUrl: result.fallbackUrl ?? fallbackUrl });
    } catch {
      setStatus({ state: "error", message: "It couldn't be sent. Check your connection.", fallbackUrl });
    }
  }

  const trigger =
    variant === "button" ? (
      <Button variant="outline" size="sm">{label}</Button>
    ) : (
      <button
        type="button"
        className={
          variant === "inline"
            ? "mt-2 inline-flex min-h-11 items-center text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
            : "inline-flex min-h-11 items-center underline underline-offset-4 hover:text-foreground"
        }
        data-print="hide"
      >
        {label}
      </button>
    );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Something off?</DialogTitle>
          <DialogDescription>
            Tell me what looks wrong or what&apos;s missing. Every report is reviewed before anything on the map changes.
          </DialogDescription>
        </DialogHeader>

        {status.state === "sent" ? (
          <div role="status" aria-live="polite" className="space-y-3 text-sm leading-6">
            <p className="font-medium">Thanks, it&apos;s in the review queue.</p>
            {status.url ? (
              <p>
                You can follow it here:{" "}
                <a href={status.url} className="underline underline-offset-4" target="_blank" rel="noreferrer">
                  the public issue
                </a>
                .
              </p>
            ) : null}
            <Button type="button" variant="outline" size="sm" onClick={() => setOpen(false)}>
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4 text-sm">
            {quote ? (
              <blockquote className="border-l-2 border-border pl-3 text-muted-foreground">{quote}</blockquote>
            ) : null}
            <fieldset className="space-y-2">
              <legend className="font-medium">What kind?</legend>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {([
                  ["correction", "Something's wrong or outdated"],
                  ["feedback", "Suggestion or comment"],
                ] as const).map(([value, text]) => (
                  <label key={value} className="inline-flex min-h-11 items-center gap-2">
                    <input
                      type="radio"
                      name={`${id}-kind`}
                      value={value}
                      checked={kind === value}
                      onChange={() => setKind(value)}
                      className="size-4 accent-current"
                    />
                    {text}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="space-y-2">
              <Label htmlFor={`${id}-message`}>{kind === "correction" ? "What should it say?" : "Your comment"}</Label>
              <Textarea
                id={`${id}-message`}
                required
                minLength={10}
                maxLength={MESSAGE_MAX}
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`${id}-source`}>Source link (optional)</Label>
              <Input
                id={`${id}-source`}
                type="url"
                inputMode="url"
                placeholder="https://"
                value={sourceUrl}
                onChange={(event) => setSourceUrl(event.target.value)}
              />
              <p className="text-xs text-muted-foreground">A public page that shows the right answer makes the fix much faster.</p>
            </div>
            {/* Honeypot: hidden from people and screen readers. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
              </label>
            </div>
            <p className="text-xs text-muted-foreground">
              This becomes a public GitHub issue, with the page you&apos;re on attached. Don&apos;t include names, emails or
              anything private; contact details are removed automatically.
            </p>
            <p className="text-xs text-muted-foreground">
              Prefer to keep it private?{" "}
              <a
                href={feedbackMailto({ kind, page, record, claimId, quote, pageTitle: typeof document === "undefined" ? undefined : document.title })}
                className="underline underline-offset-4 hover:text-foreground"
              >
                Email {FEEDBACK_EMAIL}
              </a>{" "}
              with this page filled in.
            </p>
            {status.state === "error" ? (
              <p role="alert" className="text-sm">
                {status.message}{" "}
                <a href={status.fallbackUrl} className="underline underline-offset-4" target="_blank" rel="noreferrer">
                  Report it on GitHub instead
                </a>
                .
              </p>
            ) : null}
            <div className="flex items-center gap-3">
              <Button type="submit" disabled={status.state === "sending"}>
                {status.state === "sending" ? "Sending…" : "Send"}
              </Button>
              <span aria-live="polite" className="sr-only">
                {status.state === "sending" ? "Sending" : ""}
              </span>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
