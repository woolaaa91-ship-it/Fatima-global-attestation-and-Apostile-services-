import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface ComparisonColumn {
  header: string;
  headerClassName?: string;
}

export interface ComparisonRow {
  id: string;
  title: string;
  /** Optional short right-side summary shown on mobile collapsed header */
  mobileSummary?: string;
  /** Values corresponding to columns[1..N] (since columns[0] is the row title) */
  cells: Array<{
    content: React.ReactNode;
    className?: string;
  }>;
}

interface ResponsiveComparisonTableProps {
  columns: ComparisonColumn[];
  rows: ComparisonRow[];
  caption?: string;
  /** Default row index expanded on mobile (default: 0) */
  defaultMobileOpenIndex?: number;
  className?: string;
}

/**
 * Zero-Slide, Low-Scroll Responsive Comparison Table
 * - Desktop (md+): Clean semantic multi-column <table>
 * - Mobile (<md): Compact expandable accordion list (Row 1 open by default + 1-tap Expand All)
 *   Eliminates horizontal swiping, empty tall white table cells, and excessive thumb scrolling
 *   while preserving 100% of every row's content.
 */
export const ResponsiveComparisonTable: React.FC<ResponsiveComparisonTableProps> = ({
  columns,
  rows,
  caption,
  defaultMobileOpenIndex = 0,
  className = "",
}) => {
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    rows[defaultMobileOpenIndex] ? [rows[defaultMobileOpenIndex].id] : []
  );

  const allExpanded = rows.length > 0 && expandedIds.length === rows.length;

  const toggleRow = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setExpandedIds(allExpanded ? (rows[0] ? [rows[0].id] : []) : rows.map((r) => r.id));
  };

  const detailColumns = columns.slice(1);

  return (
    <div className={className}>
      {/* Mobile Compact Accordion View (< md) — Zero Horizontal Slide, Minimal Vertical Scroll */}
      <div className="md:hidden space-y-2">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <span className="text-[11px] font-medium text-slate-500">
            Tap any row to compare details
          </span>
          <button
            type="button"
            onClick={toggleAll}
            className="text-[11px] font-semibold text-[#0F766E] hover:text-[#0A192F] cursor-pointer transition-colors"
          >
            {allExpanded ? "Collapse all" : "Expand all"}
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-200 overflow-hidden">
          {rows.map((row) => {
            const isOpen = expandedIds.includes(row.id);
            return (
              <div key={row.id} className="bg-white">
                <button
                  type="button"
                  onClick={() => toggleRow(row.id)}
                  aria-expanded={isOpen}
                  className="w-full px-3.5 py-3 flex items-center justify-between gap-2.5 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold text-[#0A192F] leading-snug block">
                      {row.title}
                    </span>
                    {!isOpen && row.mobileSummary && (
                      <span className="text-[11px] text-slate-500 block truncate mt-0.5">
                        {row.mobileSummary}
                      </span>
                    )}
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? "rotate-180 text-[#0F766E]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <dl className="px-3.5 pb-3.5 pt-1 bg-slate-50/70 border-t border-slate-100 space-y-2.5 text-xs">
                    {row.cells.map((cell, cellIdx) => {
                      const col = detailColumns[cellIdx];
                      return (
                        <div key={cellIdx} className="space-y-0.5">
                          {col && (
                            <dt className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                              {col.header}
                            </dt>
                          )}
                          <dd
                            className={`text-slate-700 leading-relaxed ${
                              cell.className ? cell.className.replace(/bg-[^\s]+/g, "") : ""
                            }`}
                          >
                            {cell.content}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop Semantic Multi-Column Table (md and up) */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="bg-[#0A192F] text-white">
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className={`py-3 px-3.5 font-bold align-top ${col.headerClassName || ""}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {rows.map((row, rowIdx) => (
              <tr
                key={row.id}
                className={rowIdx % 2 === 1 ? "bg-slate-50/60" : "bg-white"}
              >
                <td className="py-3 px-3.5 font-bold text-[#0A192F] bg-slate-50/70 align-top">
                  {row.title}
                </td>
                {row.cells.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className={`py-3 px-3.5 text-slate-700 leading-relaxed align-top ${
                      cell.className || ""
                    }`}
                  >
                    {cell.content}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResponsiveComparisonTable;
