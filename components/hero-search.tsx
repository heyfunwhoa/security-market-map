"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { openSearch } from "@/components/search-panel";

/**
 * The home page's main search box. Typing hands off to the site search dialog (the same
 * grouped search as the header), so there is one search everywhere. Without JavaScript the
 * form still submits to the product catalog.
 */
export function HeroSearch() {
  const [value, setValue] = useState("");

  // Send the whole text typed so far: keys pressed while the dialog is still opening
  // land here, and the dialog should not lose them.
  function handOff(text: string) {
    openSearch(text);
  }

  return (
    <form
      action="/landscape"
      role="search"
      aria-label="Search the map"
      className="mt-6 max-w-3xl"
      onSubmit={(event) => {
        event.preventDefault();
        handOff(value);
      }}
    >
      <label htmlFor="home-search" className="sr-only">
        Search vendors, products, use cases, categories, buyer seats and terms
      </label>
      <div className="flex min-h-14 items-center gap-2 rounded-xl border border-input bg-card pr-2 pl-4 focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30">
        <Search aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
        <input
          id="home-search"
          name="q"
          type="search"
          value={value}
          autoComplete="off"
          placeholder="Try Entro, NHI or leaked key"
          className="min-h-12 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground"
          onChange={(event) => {
            const text = event.target.value;
            setValue(text);
            if (text.trim()) handOff(text);
          }}
          onFocus={() => setValue("")}
        />
        <button
          type="submit"
          className="min-h-11 shrink-0 rounded-lg bg-primary px-5 font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Search
        </button>
      </div>
    </form>
  );
}
