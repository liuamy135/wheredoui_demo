import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const spots = [
  { name: "Gloss NYC", service: "Gel Nails", area: "SoHo", tag: "Trending" },
  { name: "Lash Loft", service: "Lash Lift", area: "Williamsburg", tag: "Top Rated" },
  { name: "Skin Studio", service: "Laser Facial", area: "Flatiron", tag: "New" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      <div className="mx-auto max-w-md px-4 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Where do u go?</h1>
          <p className="text-sm text-neutral-600">
            Beauty spots people actually recommend.
          </p>
        </div>

        <Input
          placeholder='Try "nails", "botox", "lashes"...'
          className="rounded-xl"
        />

        <div className="flex gap-2">
          <Badge variant="secondary" className="rounded-full">Nails</Badge>
          <Badge variant="secondary" className="rounded-full">Lashes</Badge>
          <Badge variant="secondary" className="rounded-full">Botox</Badge>
        </div>

        <div className="space-y-3">
          {spots.map((s) => (
            <Link key={s.name} href="/provider">
              <Card className="rounded-2xl hover:shadow-md transition">
                <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium">{s.name}</p>
                    <p className="text-sm text-neutral-600">
                      {s.service} • {s.area}
                    </p>
                  </div>
                  <Button variant="secondary" className="rounded-xl">
                    View
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
