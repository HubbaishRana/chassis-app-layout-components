/*! Scroll Progress · Next.js page · Motionmart · Chassis pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put ScrollProgress.tsx and scroll-progress.ts in components/chassis/.
// ScrollProgress starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import ScrollProgress from '@/components/chassis/ScrollProgress';

export default function Page() {
  return (
    <main>
      <ScrollProgress />
    </main>
  );
}
