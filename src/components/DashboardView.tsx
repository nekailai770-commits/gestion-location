import { useFleet, useCustomers, useRentals } from '../hooks/useDb';
import { Car, Users, FileText, LayoutDashboard, MapPin, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

export default function DashboardView() {
  const { voitures } = useFleet();
  const { customers } = useCustomers();
  const { rentals } = useRentals();

  const activeRentals = rentals.filter(r => r.status === 'en_cours');
  const finishedRentals = rentals.filter(r => r.status === 'terminee');
  const totalRevenue = rentals.reduce((acc, r) => acc + r.prixTotal, 0);

  const getClientName = (id: string) => customers.find(c => c.id === id)?.nom || 'Inconnu';
  const getCarName = (id: string) => voitures.find(v => v.id === id)?.type || 'Inconnue';

  const stats = [
    { label: 'Revenus Totaux', value: `${totalRevenue.toLocaleString()} €`, change: `De ${rentals.length} rentals`, icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Véhicules Loués', value: activeRentals.length, change: `Sur ${voitures.length} véhicules`, icon: Car, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Base Clients', value: customers.length, change: 'Clients enregistrés', icon: Users, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Contrats Finis', value: finishedRentals.length, change: 'Locations fermées', icon: LayoutDashboard, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">Tableau de bord</h1>
          <p className="text-slate-500">Vue d'ensemble de votre activité Vroom.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
            <p className="text-xs text-slate-500">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
            <h3 className="font-bold font-display text-lg">Activités Récentes</h3>
            <MapPin className="w-5 h-5 text-slate-400" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50/50">
                <tr>
                  <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-tighter text-[10px]">Client</th>
                  <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-tighter text-[10px]">Véhicule</th>
                  <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-tighter text-[10px]">Durée</th>
                  <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-tighter text-[10px]">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rentals.slice(0, 5).map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium">{getClientName(row.clientId)}</td>
                    <td className="px-6 py-4 text-slate-600">{getCarName(row.voitureId)}</td>
                    <td className="px-6 py-4 text-slate-600">{row.nombreJours}j</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest",
                        row.status === 'en_cours' ? "bg-blue-100 text-blue-700" : "bg-emerald-100 text-emerald-700"
                      )}>
                        {row.status === 'en_cours' ? 'Active' : 'Close'}
                      </span>
                    </td>
                  </tr>
                ))}
                {rentals.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-slate-400 italic">Aucune location récente.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <h3 className="font-bold font-display text-lg mb-6">Disponibilité Flotte</h3>
          <div className="flex-1 flex flex-col items-center justify-center py-4">
             {/* Simple donut chart visualization */}
             <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="16" fill="transparent" className="text-slate-100" />
                  <circle 
                    cx="80" 
                    cy="80" 
                    r="70" 
                    stroke="currentColor" 
                    strokeWidth="16" 
                    fill="transparent" 
                    className="text-primary-600"
                    strokeDasharray={440}
                    strokeDashoffset={440 - (440 * (voitures.filter(v => v.status === 'disponible').length / (voitures.length || 1)))}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-display font-bold">
                    {voitures.length > 0 ? Math.round((voitures.filter(v => v.status === 'disponible').length / voitures.length) * 100) : 0}%
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Prêt</span>
                </div>
             </div>
          </div>
          <div className="space-y-3 pt-6 border-t border-slate-100 mt-6">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
              <span className="flex items-center gap-2 text-slate-400"><span className="w-2 h-2 rounded-full bg-primary-600"></span> Disponibles</span>
              <span className="text-slate-900">{voitures.filter(v => v.status === 'disponible').length}</span>
            </div>
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
              <span className="flex items-center gap-2 text-slate-400"><span className="w-2 h-2 rounded-full bg-slate-200"></span> Sous contrat</span>
              <span className="text-slate-900">{voitures.filter(v => v.status === 'louee').length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
