"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeHighlighterProps {
  code: string;
  language: string;
  filename: string;
}

function highlightLine(line: string) {
  // Lightweight token styling for CSS/JS/TS snippets without external runtime weight
  if (line.trim().startsWith("/*") || line.trim().startsWith("//")) {
    return <span className="text-[#8995A7] italic">{line}</span>;
  }

  const colonIdx = line.indexOf(":");
  if (colonIdx > 0 && !line.includes("{") && !line.includes("http")) {
    const prop = line.slice(0, colonIdx);
    const val = line.slice(colonIdx);
    return (
      <>
        <span className="text-[#54D9E8]">{prop}</span>
        <span className="text-[#F5F7FA]">{val}</span>
      </>
    );
  }

  if (line.includes("{") || line.includes("}")) {
    return <span className="text-[#4285FF]">{line}</span>;
  }

  return <span className="text-[#F5F7FA]">{line}</span>;
}

export function CodeHighlighter({ code, language, filename }: CodeHighlighterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const lines = code.split("\n");

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#263244] bg-[#080B12]">
      <div className="flex items-center justify-between border-b border-[#263244] bg-[#0B1220] px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-[11px] text-[#54D9E8]">{filename}</span>
          <span className="font-mono-tech rounded border border-[#263244] px-1.5 py-0.5 text-[10px] text-[#8995A7] uppercase">
            {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="font-mono-tech inline-flex items-center gap-1 text-[11px] text-[#8995A7] transition-colors hover:text-[#F5F7FA]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#54D9E8]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono-tech text-xs leading-6 sm:text-[13px]">
        <code>
          {lines.map((line, i) => (
            <div key={i} className="flex gap-4">
              <span className="w-5 shrink-0 select-none text-right text-[#263244]">
                {i + 1}
              </span>
              <span>{highlightLine(line)}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
