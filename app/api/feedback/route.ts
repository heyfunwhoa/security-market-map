import { checkBotId } from "botid/server";
import { buildFeedbackIssue, FEEDBACK_REPO, feedbackInputSchema, githubFallbackUrl, isLikelySpam } from "@/lib/feedback";

export const dynamic = "force-dynamic";

// Best-effort limit per server instance: a few reports per visitor per ten minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function rateLimited(key: string, now: number): boolean {
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const { isBot } = await checkBotId();
  if (isBot) return Response.json({ ok: false, error: "This looked automated, so it wasn't sent." }, { status: 403 });

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ ok: false, error: "The report couldn't be read." }, { status: 400 });
  }
  const parsed = feedbackInputSchema.safeParse(raw);
  if (!parsed.success) {
    return Response.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Check the form and try again." }, { status: 400 });
  }
  const input = parsed.data;
  const fallbackUrl = githubFallbackUrl(input);

  // Quietly accept obvious spam so bots get no signal, but file nothing.
  if (isLikelySpam(input)) return Response.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip, Date.now())) {
    return Response.json({ ok: false, error: "Too many reports in a short time. Try again in a few minutes.", fallbackUrl }, { status: 429 });
  }

  const token = process.env.FEEDBACK_GITHUB_TOKEN;
  if (!token) {
    return Response.json({ ok: false, error: "The form isn't connected yet.", fallbackUrl }, { status: 503 });
  }

  const issue = buildFeedbackIssue(input);
  const response = await fetch(`https://api.github.com/repos/${FEEDBACK_REPO}/issues`, {
    method: "POST",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      "User-Agent": "stack-atlas-feedback",
    },
    body: JSON.stringify(issue),
  });
  if (!response.ok) {
    // Never echo GitHub's response: it can mention token scopes.
    console.error("feedback: GitHub issue creation failed", response.status);
    return Response.json({ ok: false, error: "It couldn't be filed right now.", fallbackUrl }, { status: 502 });
  }
  const created = (await response.json()) as { number?: number; html_url?: string };
  return Response.json({ ok: true, number: created.number, url: created.html_url });
}
