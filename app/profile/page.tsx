"use client";

import Link from 'next/link';

export default function ProfilePage() {
  return (
    <main className="mx-auto max-w-md p-4 space-y-4">
      <h1 className="text-xl font-semibold">Profile</h1>
      <div className="card p-4 space-y-2">
        <div className="font-medium">KYC Verification</div>
        <p className="text-sm text-gray-600">Verify your identity to list and message securely.</p>
        <Link href="/profile/kyc" className="btn bg-pahad-600 text-white px-4">Start</Link>
      </div>
    </main>
  );
}
