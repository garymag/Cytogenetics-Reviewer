import { useEffect } from 'react';

interface KeyboardShortcutHandlers {
  enabled: boolean;
  onSelectMcq?: (index: 0 | 1 | 2 | 3) => void;
  onSelectTf?: (value: boolean) => void;
  onEnter?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

function isTextInputElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || target.isContentEditable;
}

export function useKeyboardShortcuts({
  enabled,
  onSelectMcq,
  onSelectTf,
  onEnter,
  onPrev,
  onNext,
}: KeyboardShortcutHandlers) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const inTextInput = isTextInputElement(event.target);

      if (event.key === 'Enter') {
        if (onEnter) {
          event.preventDefault();
          onEnter();
        }
        return;
      }

      // Do not hijack letter/number/arrow keys while user is typing in an input
      if (inTextInput) return;

      if (event.key >= '1' && event.key <= '4' && onSelectMcq) {
        const idx = (Number(event.key) - 1) as 0 | 1 | 2 | 3;
        event.preventDefault();
        onSelectMcq(idx);
        return;
      }

      const lower = event.key.toLowerCase();
      if (lower === 't' && onSelectTf) {
        event.preventDefault();
        onSelectTf(true);
        return;
      }
      if (lower === 'f' && onSelectTf) {
        event.preventDefault();
        onSelectTf(false);
        return;
      }

      if (event.key === 'ArrowLeft' && onPrev) {
        event.preventDefault();
        onPrev();
        return;
      }

      if (event.key === 'ArrowRight' && onNext) {
        event.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, onSelectMcq, onSelectTf, onEnter, onPrev, onNext]);
}
