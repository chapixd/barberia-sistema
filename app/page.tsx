import { supabase } from '@/lib/supabase'

export default async function Page() {
  // Traemos los datos directamente de la tabla "Servicio"
  const { data: servicios, error } = await supabase
    .from('Servicio')
    .select('*')

  if (error) {
    return <div className="p-10 text-red-500">Error: {error.message}</div>
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans">
      <div className="max-w-md mx-auto">
        <header className="mb-8 border-b border-slate-800 pb-4">
          <h1 className="text-3xl font-bold text-amber-500">Barbería Máximo</h1>
          <p className="text-slate-400">Panel de registros rápidos</p>
        </header>

        <div className="grid gap-4">
          {servicios?.map((s) => (
            <button 
              key={s.id}
              className="w-full bg-slate-900 border border-slate-800 p-5 rounded-2xl flex justify-between items-center active:scale-95 transition-transform hover:border-amber-500"
            >
              <div className="text-left">
                <span className="block font-semibold text-lg">{s.nombre}</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest">Servicio</span>
              </div>
              <span className="text-2xl font-black text-amber-500">
                ${s.precioBase}
              </span>
            </button>
          ))}
        </div>
        
        <p className="text-center mt-10 text-slate-600 text-xs uppercase">
          STI Informática - Gestión Barber
        </p>
      </div>
    </main>
  )
}