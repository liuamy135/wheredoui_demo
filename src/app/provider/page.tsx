import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Provider() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      <div className="mx-auto max-w-md px-4 py-8 space-y-4">
        <Link href="/" className="text-sm text-neutral-600">
          ← Back
        </Link>

        <div>
          <h1 className="text-2xl font-semibold">Gloss NYC</h1>
          <p className="text-sm text-neutral-600">Gel Nails • SoHo</p>
          <Badge className="mt-2 rounded-full bg-rose-100 text-rose-700">
            $20 off with referral
          </Badge>
        </div>

        <Card className="rounded-2xl">
          <CardContent className="p-4 space-y-3">
            <p className="text-sm">
              Clean, lasts forever, ask for structured gel.
            </p>
            <Link href="/referral">
              <Button className="w-full rounded-xl bg-rose-600 hover:bg-rose-700">
                Book with referral
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
