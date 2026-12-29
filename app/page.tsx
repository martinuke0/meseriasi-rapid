import { Wrench, Zap, Droplets, Sparkles } from "lucide-react";

const jobs = [
  { id: 1, title: "Instalator – scurgere", city: "București", price: "180 RON", time: "Azi" },
  { id: 2, title: "Electrician – priză nouă", city: "Cluj-Napoca", price: "150 RON", time: "Mâine" },
  { id: 3, title: "Curățenie generală", city: "Timișoara", price: "220 RON", time: "Weekend" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wrench className="text-blue-600" />
            <span className="font-semibold text-xl">Meseriași Rapid</span>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
            Sunt meseriaș
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12">
        <section className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Reparații și servicii când ai nevoie</h1>
          <p className="text-lg text-slate-600">
            În București, Cluj și Timișoara lipsesc meseriașii. Găsești rapid oameni verificați pentru instalații, electric, curățenie.
          </p>
        </section>

        <div className="grid md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white p-4 rounded-lg text-center"><Droplets className="mx-auto text-blue-500 mb-2" />Instalații</div>
          <div className="bg-white p-4 rounded-lg text-center"><Zap className="mx-auto text-yellow-500 mb-2" />Electric</div>
          <div className="bg-white p-4 rounded-lg text-center"><Sparkles className="mx-auto text-purple-500 mb-2" />Curățenie</div>
          <div className="bg-white p-4 rounded-lg text-center"><Wrench className="mx-auto text-slate-600 mb-2" />Mână de lucru</div>
        </div>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Cereri recente</h2>
          <div className="space-y-3">
            {jobs.map((j) => (
              <div key={j.id} className="bg-white p-4 rounded-lg flex justify-between">
                <div>
                  <p className="font-medium">{j.title}</p>
                  <p className="text-sm text-slate-500">{j.city} · {j.time}</p>
                </div>
                <p className="font-semibold">{j.price}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}