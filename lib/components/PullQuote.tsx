import React from 'react';

interface PullQuoteProps {
  text: string;
  attribution: string;
}

export default function PullQuote({ text, attribution }: PullQuoteProps) {
  return (
    <aside className="my-8 pl-6 border-l-4 border-amber-500 bg-amber-50/50 py-4 pr-4">
      <blockquote className="text-xl md:text-2xl font-serif italic text-gray-800 leading-relaxed">
        “{text}”
      </blockquote>
      <figcaption className="mt-2 text-sm text-gray-500 font-sans">
        — {attribution}
      </figcaption>
    </aside>
  );
}
