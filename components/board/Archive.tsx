"use client";

import { useState } from "react";
import { Search, FileText, Scale, AlignLeft, ArrowUpRight } from "lucide-react";
import { SEARCH_RESULTS } from "@/lib/mock-data";

type FilterChip = "All" | "Decisions" | "Documents" | "Discussions";

type Props = {
  onOpenMeeting: (id: string) => void;
};

const TYPE_ICONS: Record<string, React.ElementType> = {
  Resolution:    Scale,
  "Agenda Item": AlignLeft,
  Minutes:       FileText,
  Document:      FileText,
};

const TYPE_BG: Record<string, string> = {
  Resolution:    "var(--accent)",
  "Agenda Item": "#FEFCE8",
  Minutes:       "#F0FDF4",
  Document:      "#EFF6FF",
};

const TYPE_COLOR: Record<string, string> = {
  Resolution:    "var(--primary)",
  "Agenda Item": "#A16207",
  Minutes:       "#065F46",
  Document:      "#1D4ED8",
};

export default function Archive({ onOpenMeeting }: Props) {
  const [query, setQuery]       = useState("pivot");
  const [filter, setFilter]     = useState<FilterChip>("All");
  const [searched, setSearched] = useState(true);

  const chips: FilterChip[] = ["All", "Decisions", "Documents", "Discussions"];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
  };

  const displayed = searched
    ? SEARCH_RESULTS.filter((r) => {
        if (filter === "All")         return true;
        if (filter === "Decisions")   return r.type === "Resolution";
        if (filter === "Documents")   return r.type === "Document";
        if (filter === "Discussions") return r.type === "Agenda Item" || r.type === "Minutes";
        return true;
      })
    : [];

  return (
    <div className="px-10 py-10 max-w-4xl mx-auto">
      {/* Page header */}
      <div className="mb-10">
        <h1 className="text-[36px] font-bold text-foreground tracking-tight leading-tight">Archive</h1>
        <p className="text-base text-muted-foreground mt-1">Search past meetings, decisions, and documents</p>
      </div>

      {/* Large search bar */}
      <form onSubmit={handleSearch} className="relative mb-6">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setSearched(false); }}
          placeholder="Search past meetings, decisions, and documents…"
          className="w-full pl-14 pr-32 py-4 rounded-xl bg-card text-base text-foreground placeholder:text-muted-foreground focus:outline-none transition-all shadow-sm"
          style={{ border: "1px solid var(--border)" }}
        />
        <button
          type="submit"
          className="absolute right-3 top-1/2 -translate-y-1/2 px-5 py-2 rounded-lg text-sm font-semibold text-white transition-colors hover:opacity-90"
          style={{ backgroundColor: "var(--primary)" }}
        >
          Search
        </button>
      </form>

      {/* Filter chips */}
      <div className="flex items-center gap-2.5 mb-10">
        {chips.map((chip) => (
          <button
            key={chip}
            onClick={() => setFilter(chip)}
            className="px-4 py-2 rounded-full text-sm font-medium border transition-colors"
            style={
              filter === chip
                ? { backgroundColor: "var(--primary)", color: "#fff", borderColor: "var(--primary)" }
                : { backgroundColor: "var(--card)", color: "var(--muted-foreground)", borderColor: "var(--border)" }
            }
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Results */}
      {searched && query && (
        <div>
          <p className="text-xs font-semibold text-muted-foreground mb-5 uppercase tracking-widest">
            {displayed.length} result{displayed.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
          </p>
          <div className="flex flex-col gap-5">
            {displayed.length === 0 ? (
              <div
                className="bg-card rounded-xl shadow-sm px-8 py-16 text-center"
                style={{ border: "1px solid var(--border)" }}
              >
                <Search className="w-10 h-10 text-muted-foreground/40 mx-auto mb-4" />
                <p className="text-base font-semibold text-foreground">No results found</p>
                <p className="text-sm text-muted-foreground mt-2">Try adjusting your filter or search term.</p>
              </div>
            ) : (
              displayed.map((result) => {
                const Icon       = TYPE_ICONS[result.type] ?? FileText;
                const bg         = TYPE_BG[result.type] ?? "var(--secondary)";
                const color      = TYPE_COLOR[result.type] ?? "var(--muted-foreground)";
                return (
                  <div
                    key={result.id}
                    className="bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow"
                    style={{ border: "1px solid var(--border)" }}
                  >
                    <div className="px-7 py-6 flex items-start gap-5">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: bg }}
                      >
                        <Icon className="w-5 h-5" style={{ color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <span
                            className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                            style={{ backgroundColor: bg, color }}
                          >
                            {result.type}
                          </span>
                          <span className="text-xs text-muted-foreground">{result.date}</span>
                        </div>
                        <p className="text-base font-bold text-foreground mb-2">{result.title}</p>
                        <p
                          className="text-sm text-muted-foreground leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: result.snippet }}
                        />
                        <div
                          className="flex items-center justify-between mt-4 pt-4"
                          style={{ borderTop: "1px solid var(--border)" }}
                        >
                          <span className="text-sm text-muted-foreground">{result.meeting}</span>
                          <button
                            onClick={() => onOpenMeeting(result.meetingId)}
                            className="flex items-center gap-1.5 text-sm font-semibold transition-colors hover:opacity-70"
                            style={{ color: "var(--primary)" }}
                          >
                            Jump to meeting <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {!searched && !query && (
        <div
          className="bg-card rounded-xl shadow-sm px-8 py-16 text-center"
          style={{ border: "1px solid var(--border)" }}
        >
          <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-5" />
          <p className="text-base font-semibold text-foreground">Search across your board history</p>
          <p className="text-sm text-muted-foreground mt-2">
            Find resolutions, agenda items, documents, and meeting minutes instantly.
          </p>
        </div>
      )}
    </div>
  );
}
