import { Fragment } from 'react';

interface RichTextProps {
  text: string;
}

export function RichText({ text }: RichTextProps) {
  if (!text.includes('`') && !text.includes('**')) {
    return <>{text}</>;
  }

  const segments = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.length >= 2 && segment.startsWith('`') && segment.endsWith('`')) {
          return <code key={index}>{segment.slice(1, -1)}</code>;
        }
        if (segment.length >= 4 && segment.startsWith('**') && segment.endsWith('**')) {
          const inner = segment.slice(2, -2);
          return (
            <strong key={index} className="font-semibold text-[#121216] dark:text-[#FAF7F2]">
              <RichText text={inner} />
            </strong>
          );
        }
        return <Fragment key={index}>{segment}</Fragment>;
      })}
    </>
  );
}
