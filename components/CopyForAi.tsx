'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

/** A block of plain text with a button that copies it, to paste into an AI assistant and ask about it. */
export function CopyForAi({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers: select the text so it can be copied by hand.
      const el = document.getElementById('ai-summary');
      if (el) window.getSelection()?.selectAllChildren(el);
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };
  return (
    <div className="glass-strong overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-white/[0.08] px-5 py-4">
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-white">The whole platform, in one block</p>
          <p className="text-sm text-slate-400">Copy it into ChatGPT, Claude or any AI and ask it anything about how RepoSentry keeps you safe.</p>
        </div>
        <button type="button" onClick={() => void copy()} className="btn-primary !px-4 !py-2 text-sm">
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Copied' : 'Copy for AI'}
        </button>
      </div>
      <pre id="ai-summary" className="max-h-[420px] overflow-auto whitespace-pre-wrap px-5 py-4 font-mono text-[12.5px] leading-relaxed text-slate-300">
        {text}
      </pre>
    </div>
  );
}
