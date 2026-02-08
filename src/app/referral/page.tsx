"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export default function ReferralPage() {
  const [copied, setCopied] = useState(false);
  const [booked, setBooked] = useState(false);

  const referralLink = useMemo(() => "https://wheredoui.app/r/AMY123", []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ok for demo
    }
  }

  if (booked) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
        <div className="mx-auto max-w-md px-4 py-8 space-y-4">
          <h1 className="text-2xl font-semibold tracking-tight">Booked ✨</h1>
          <p className="text-sm text-neutral-600">
            Referral applied. You both get <span className="font-medium">$20 off</span>.
          </p>

          <Card className="rounded-2xl">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Gloss NYC</p>
                <Badge className="rounded-full bg-rose-100 text-rose-700 hover:bg-rose-100">
                  $20 off
                </Badge>
              </div>

              <p className="text-sm text-neutral-600">Gel Nails • Fri 6:30 PM</p>

              <div className="flex gap-2">
                <Button onClick={copyLink} variant="secondary" className="w-full rounded-xl">
                  {copied ? "Copied!" : "Share referral link"}
                </Button>

                <Link href="/" className="w-full">
                  <Button className="w-full rounded-xl bg-rose-600 hover:bg-rose-700">
                    Done
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      <div className="mx-auto max-w-md px-4 py-8 space-y-4">
        <Link href="/provider" className="text-sm text-neutral-600">
          ← Back
        </Link>

        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Book with referral</h1>
          <p className="text-sm text-neutral-600">
            You and Amy both get <span className="font-medium">$20 off</span>.
          </p>
        </div>

        <Card className="rounded-2xl">
          <CardContent className="p-4 space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Referral link</p>
              <div className="flex gap-2">
                <Input value={referralLink} readOnly className="rounded-xl" />
                <Button onClick={copyLink} variant="secondary" className="rounded-xl">
                  {copied ? "Copied!" : "Copy"}
                </Button>
              </div>
              <p className="text-xs text-neutral-500">(Demo link — not a real domain yet)</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Choose a time</p>
              <div className="flex flex-wrap gap-2">
                {["Fri 6:30", "Sat 1:00", "Sat 4:30", "Sun 12:00"].map((t) => (
                  <Badge key={t} variant="secondary" className="rounded-full cursor-pointer">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>

            <Button
              onClick={() => setBooked(true)}
              className="w-full rounded-xl bg-rose-600 hover:bg-rose-700"
            >
              Confirm booking (demo)
            </Button>

            <p className="text-xs text-neutral-500">
              Prototype only: no payments, no real booking.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
