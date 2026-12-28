/*! Action Sheet · Motionmart · Chassis pack · © 2026 Motionmart. MIT License. */
'use client';

import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createActionSheet, type ActionSheet as Api, type ActionSheetOptions } from './action-sheet';

export type ActionSheetProps = Partial<ActionSheetOptions> & {
  className?: string;
  /** Component color (hex). Default #347231; ink color is picked automatically. */
  accent?: string;
};

/**
 * Action Sheet. Pass the same options as createActionSheet(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const ActionSheet = forwardRef<Api | null, ActionSheetProps>(function ActionSheet({ className, accent, ...options }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const latest = useRef(options);
  latest.current = options;
  const key = JSON.stringify(options, (_k, v) => (typeof v === 'function' ? undefined : v));
  useLayoutEffect(() => {
    // callbacks forward to the latest props without re-creating the component
    const opts: Record<string, unknown> = { ...latest.current };
    for (const [k, v] of Object.entries(opts)) {
      if (typeof v === 'function') opts[k] = (...a: unknown[]) => (latest.current as Record<string, (...x: unknown[]) => unknown>)[k]?.(...a);
    }
    api.current = createActionSheet(host.current!, opts as unknown as ActionSheetOptions);
    return () => api.current?.destroy();
  }, [key]);
  useImperativeHandle(ref, () => api.current as Api, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default ActionSheet;
