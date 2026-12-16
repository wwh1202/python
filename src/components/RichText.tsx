import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

function renderInline(line: string, keyPrefix: string): React.ReactNode[] {
  // Split on inline `code` and **bold** safely without dangerouslySetInnerHTML
  const tokens = line.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return tokens.map((tok, i) => {
    if (!tok) return null;
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length >= 2) {
      return (
        <code
          key={`${keyPrefix}-c-${i}`}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200 font-mono text-[0.88em]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length >= 4) {
      return (
        <strong key={`${keyPrefix}-b-${i}`} className="font-semibold text-slate-900">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${i}`}>{tok}</React.Fragment>;
  });
}

export const RichText: React.FC<RichTextProps> = ({ text, className = '' }) => {
  if (!text) return null;

  // Split by fenced code blocks ```lang ... ```
  const blocks = text.split(/(```[a-zA-Z0-9_-]*\n[\s\S]*?```)/g);

  return (
    <div className={`space-y-2.5 leading-relaxed ${className}`}>
      {blocks.map((block, bIdx) => {
        if (!block) return null;
        if (block.startsWith('```') && block.endsWith('```')) {
          const firstNewline = block.indexOf('\n');
          const lang = firstNewline > 3 ? block.slice(3, firstNewline).trim() : '';
          const codeBody =
            firstNewline !== -1 ? block.slice(firstNewline + 1, -3).replace(/\n$/, '') : block.slice(3, -3);
          return (
            <div
              key={`blk-${bIdx}`}
              className="rounded-lg border border-slate-200 bg-slate-900 text-slate-100 overflow-x-auto"
            >
              {lang && (
                <div className="px-3 py-1.5 text-xs font-mono text-slate-400 border-b border-slate-800 bg-slate-950/60">
                  {lang}
                </div>
              )}
              <pre className="p-3.5 text-[13px] leading-6 font-mono overflow-x-auto">
                <code>{codeBody}</code>
              </pre>
            </div>
          );
        }

        const lines = block.split('\n');
        return (
          <div key={`txt-${bIdx}`} className="space-y-1.5">
            {lines.map((line, lIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return <div key={`sp-${lIdx}`} className="h-1" />;
              return (
                <p key={`ln-${lIdx}`} className="text-slate-700 break-words">
                  {renderInline(line, `${bIdx}-${lIdx}`)}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
