import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10">
        <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-400">
              Contra Brief Architect
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">
              Ship Contra-ready briefs in minutes.
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-300">
              A focused scoping console for turning vague project ideas into
              structured briefs your independents can actually execute on.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="primary">Start a new brief</Button>
            <Button variant="outline" className="bg-slate-900/60 text-slate-50">
              View sample
            </Button>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <Card className="md:col-span-1 bg-slate-900/70 border-slate-800">
            <CardHeader>
              <CardTitle>Project inputs</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-slate-300">
              Wizard placeholder – Fusion will help us turn this into a
              multi-step flow.
            </CardContent>
          </Card>

          <Card className="md:col-span-1 bg-slate-900/70 border-slate-800">
            <CardHeader>
              <CardTitle>Brief preview</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-slate-300">
              Live preview placeholder – Fusion will generate the structure for
              the final brief layout.
            </CardContent>
          </Card>

          <Card className="md:col-span-1 bg-slate-900/70 border-slate-800">
            <CardHeader>
              <CardTitle>Quality & Contra fit</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-slate-300">
              Brief quality score + 'Optimize for Contra' panel will live here.
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
