/*! File Manager · Next.js page · Motionmart · Chassis pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FileManager.tsx and file-manager.ts in components/chassis/.
// FileManager starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FileManager from '@/components/chassis/FileManager';

export default function Page() {
  return (
    <main>
      <FileManager />
    </main>
  );
}
