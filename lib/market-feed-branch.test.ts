import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { expect, it } from "vitest";

it("refreshes from saved decisions and rejects a simultaneous review edit", () => {
  const directory = mkdtempSync(join(tmpdir(), "feed-review-"));
  const work = join(directory, "work");
  const remote = join(directory, "remote.git");
  const queue = "data/market-feeds/candidates/vendor.json";
  const branch = "bot/market-feed-candidates";
  const script = resolve("scripts/market-feed-branch.sh");
  mkdirSync(work);
  const options = { cwd: work, encoding: "utf8" as const, stdio: "pipe" as const,
    env: { ...process.env, RUNNER_TEMP: directory, RETIRED_REVIEW_HEAD: "" } };
  const git = (...args: string[]) => execFileSync("git", args, options).trim();
  const refresh = (step: string) => execFileSync("bash", [script, step], options);
  const commit = (message: string) => { git("add", "."); git("commit", "-qm", message); };
  try {
    git("init", "--bare", remote);
    git("init", "-b", "main");
    git("config", "user.name", "Test reviewer");
    git("config", "user.email", "review@example.test");
    git("remote", "add", "origin", remote);
    mkdirSync(join(work, "data/market-feeds/candidates"), { recursive: true });
    writeFileSync(join(work, queue), '["new"]\n');
    commit("Starting profile");
    refresh("prepare");
    writeFileSync(join(work, queue), '["new","next"]\n');
    refresh("publish");
    git("restore", queue);
    git("switch", "-C", branch, "origin/" + branch);
    writeFileSync(join(work, queue), '["dismissed","next"]\n');
    writeFileSync(join(work, "editorial.md"), "Proposed wording");
    commit("Triage and propose a change");
    git("push", "origin", branch);
    git("switch", "main");
    writeFileSync(join(work, "baseline.md"), "New catalog baseline");
    commit("Main advances");
    refresh("prepare");
    expect(readFileSync(join(work, queue), "utf8")).toContain("dismissed");
    expect(() => readFileSync(join(work, "editorial.md"))).toThrow();
    writeFileSync(join(work, queue), '["dismissed","next","third"]\n');
    refresh("publish");
    const pushed = "origin/" + branch;
    expect(git("show", pushed + ":editorial.md")).toBe("Proposed wording");
    expect(git("show", pushed + ":baseline.md")).toBe("New catalog baseline");
    expect(git("show", pushed + ":" + queue)).toContain("dismissed");
    refresh("prepare");
    git("restore", queue);
    git("switch", "-C", branch, pushed);
    writeFileSync(join(work, "editorial.md"), "Concurrent decision");
    commit("Second reviewer");
    git("push", "origin", branch);
    git("switch", "main");
    expect(() => refresh("publish")).toThrow();
    expect(git("show", pushed + ":editorial.md")).toBe("Concurrent decision");
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
