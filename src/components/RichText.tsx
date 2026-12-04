import { Fragment } from 'react';

interface RichTextProps {
  text: string;
}

export function RichText({ text }: RichTextProps) {
  if (!text.includes('`')) {
    return <>{text}</>;
  }

  const segments = text.split(/(`[^`]+`)/g);
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.length >= 2 && segment.startsWith('`') && segment.endsWith('`')) {
          return <code key={index}>{segment.slice(1, -1)}</code>;
        }
        return <Fragment key={index}>{segment}</Fragment>;
      })}
    </>
  );
}
