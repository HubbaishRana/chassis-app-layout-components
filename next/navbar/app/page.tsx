/*! Navbar · Next.js page · Motionmart · Chassis pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put Navbar.tsx and navbar.core.ts in components/chassis/.
// Navbar starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import Navbar from '@/components/chassis/Navbar';

export default function Page() {
  return (
    <main>
      <Navbar />
    </main>
  );
}
