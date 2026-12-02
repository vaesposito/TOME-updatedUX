"use client";

import { READER_NAME } from "@/components/tome/people";

/**
 * The signed-in reader, by name.
 *
 * The look, the streak, and the medal belong on the heartbeat site.
 */

export function ProfileView() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-6">
      <h1 className="text-xl font-semibold">{READER_NAME}</h1>
    </main>
  );
}
