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
    <div className="rs-ai">
      <div className="rs-ai__head">
        <div>
          <p className="rs-ai__title">The whole platform, in one block</p>
          <p className="rs-ai__sub">Copy it into ChatGPT, Claude or any AI and ask it anything about how RepoSentry keeps you safe.</p>
        </div>
        <button type="button" onClick={() => void copy()} className="btn btn--primary rs-ai__btn">
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy for AI'}
        </button>
      </div>
      <pre id="ai-summary" className="rs-ai__text">{text}</pre>
    </div>
  );
}
