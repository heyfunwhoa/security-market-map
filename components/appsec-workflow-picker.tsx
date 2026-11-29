"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";

type Workflow = { id: string; title: string; exampleIds: string[]; panel: ReactNode };

export function AppsecWorkflowPicker({ workflows }: { workflows: Workflow[] }) {
  // Before hydration each direct link leads to ordinary, fully visible page content.
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    let frame = 0;
    function followFragment() {
      window.cancelAnimationFrame(frame);
      const id = window.location.hash.slice(1);
      const match = workflows.find((item) => item.id === id || item.exampleIds.includes(id));
      setActive((previous) => match?.id ?? (id && previous ? previous : workflows[0].id));
      if (!id) return;
      frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target instanceof HTMLDetailsElement) target.open = true;
        if (match?.exampleIds.includes(id)) {
          const details = target?.querySelector("details");
          if (details) details.open = true;
        }
        target?.scrollIntoView({ block: "start", behavior: "instant" });
      });
    }
    followFragment();
    window.addEventListener("hashchange", followFragment);
    window.addEventListener("popstate", followFragment);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", followFragment);
      window.removeEventListener("popstate", followFragment);
    };
  }, [workflows]);

  function choose(id: string) {
    if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
    setActive(id);
  }

  return <div className="workflow-picker" data-enhanced={active !== null}>
    <nav aria-label="Application security workflows" className="workflow-index">
      {workflows.map((item) => <a key={item.id} href={`#${item.id}`} aria-controls={item.id}
        aria-current={active === item.id ? "location" : undefined} onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
          event.preventDefault();
          choose(item.id);
          if (event.detail === 0) window.requestAnimationFrame(() => {
            document.getElementById(item.id)?.focus({ preventScroll: true });
          });
        }}>
        <span>{item.title}</span><ChevronRight aria-hidden="true" size={16} />
      </a>)}
    </nav>
    {active && <label className="workflow-select">
      <span className="text-sm font-semibold">Choose a workflow</span>
      <select value={active} onChange={(event) => choose(event.target.value)} className="mt-1 block min-h-11 w-full rounded-lg border border-input bg-background px-3 text-base">{workflows.map((item) =>
        <option value={item.id} key={item.id}>{item.title}</option>,
      )}</select>
    </label>}
    <div className="min-w-0">
      {workflows.map((item) => <section id={item.id} key={item.id} aria-label={item.title} tabIndex={-1}
        hidden={active !== null && active !== item.id} className="workflow-panel scroll-mt-20">
        {item.panel}
      </section>)}
    </div>
  </div>;
}
