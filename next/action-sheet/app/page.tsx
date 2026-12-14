/*! Action Sheet · Next.js page · Motionmart · Chassis pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put ActionSheet.tsx and action-sheet.ts in components/chassis/.
// ActionSheet starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import ActionSheet from '@/components/chassis/ActionSheet';

export default function Page() {
  return (
    <main>
      <ActionSheet />
    </main>
  );
}
