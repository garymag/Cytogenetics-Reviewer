import { Fragment } from 'react';

interface RichTextProps {
  text: string;
  mode?: 'code' | 'highlighter';
  highlightTone?: 'yellow' | 'pink';
  searchQuery?: string;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function renderWithSearchHighlight(str: string, query?: string) {
  const trimmed = query?.trim();
  if (!trimmed || trimmed.length < 2) {
    return str;
  }

  const regex = new RegExp(`(${escapeRegExp(trimmed)})`, 'gi');
  const parts = str.split(regex);
  if (parts.length === 1) {
    return str;
  }

  const lowerTarget = trimmed.toLowerCase();
  return parts.map((part, idx) =>
    part.toLowerCase() === lowerTarget ? (
      <mark key={idx} className="hl-pen hl-pen-search">
        {part}
      </mark>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}

export function RichText({
  text,
  mode = 'code',
  highlightTone = 'yellow',
  searchQuery
}: RichTextProps) {
  const hasActiveSearch = Boolean(searchQuery && searchQuery.trim().length >= 2);

  if (!text.includes('`') && !text.includes('**')) {
    return <>{hasActiveSearch ? renderWithSearchHighlight(text, searchQuery) : text}</>;
  }

  const segments = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.length >= 2 && segment.startsWith('`') && segment.endsWith('`')) {
          const inner = segment.slice(1, -1);
          if (mode === 'highlighter') {
            return (
              <mark
                key={index}
                className={highlightTone === 'pink' ? 'hl-pen hl-pen-pink' : 'hl-pen hl-pen-yellow'}
              >
                {renderWithSearchHighlight(inner, searchQuery)}
              </mark>
            );
          }
          return <code key={index}>{inner}</code>;
        }
        if (segment.length >= 4 && segment.startsWith('**') && segment.endsWith('**')) {
          const inner = segment.slice(2, -2);
          return (
            <strong key={index} className="font-semibold text-[#121216] dark:text-[#FAF7F2]">
              <RichText
                text={inner}
                mode={mode}
                highlightTone={highlightTone}
                searchQuery={searchQuery}
              />
            </strong>
          );
        }
        return <Fragment key={index}>{renderWithSearchHighlight(segment, searchQuery)}</Fragment>;
      })}
    </>
  );
}
