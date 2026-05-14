import { useState } from 'react';
import { useRentals, useFleet, useCustomers } from '../hooks/useDb';
import { Plus, Search, Calendar, Car, User, Clock, CheckCircle2, XCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Location } from '../types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function RentalsView() {
  const { rentals, loading, addRental } = useRentals();
  const { voitures } = useFleet();
  const { customers } = useCustomers();
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Helper to get names
  const getClientName = (id: string) => customers.find(c => c.id === id)?.nom || 'Inconnu';
  const getCarName = (id: string) => voitures.find(v => v.id === id)?.type || 'Inconnue';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Historique des Locations</h1>
          <p className="text-slate-500">Suivez les transactions et l'utilisation de la flotte.</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center justify-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl shrink-0"
        >
          <Plus className="w-5 h-5" /> Enregistrer une location
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Rechercher une location..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-600"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center">
             <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full mx-auto mb-4" />
             <p className="text-slate-500">Chargement des transactions...</p>
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Réf.</th>
                <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Client</th>
                <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Véhicule</th>
                <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Date Début</th>
                <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Durée</th>
                <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Total</th>
                <th className="px-6 py-4 font-bold text-slate-400 uppercase tracking-widest text-[10px]">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rentals.map((rental) => (
                <tr key={rental.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-bold text-slate-400">{rental.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                        <User className="w-4 h-4" />
                      </div>
                      <span className="font-semibold">{getClientName(rental.clientId)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Car className="w-4 h-4 text-slate-400" />
                      <span>{getCarName(rental.voitureId)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 italic">
                    {format(new Date(rental.dateDebut), 'PP', { locale: fr })}
                  </td>
                  <td className="px-6 py-4 font-medium">{rental.nombreJours} jours</td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-slate-900">{rental.prixTotal} €</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      rental.status === 'en_cours' ? "bg-blue-100 text-blue-700" : 
                      rental.status === 'terminee' ? "bg-emerald-100 text-emerald-700" : 
                      "bg-red-100 text-red-700"
                    )}>
                      {rental.status === 'en_cours' ? 'Active' : rental.status === 'terminee' ? 'Terminée' : 'Annulée'}
                    </span>
                  </td>
                </tr>
              ))}
              {rentals.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400 italic">
                    Aucune location enregistrée.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddForm(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-xl rounded-3xl shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h2 className="text-2xl font-bold font-display">Nouvelle Location</h2>
                <button onClick={() => setShowAddForm(false)} className="p-2 hover:bg-white rounded-xl text-slate-400 ring-1 ring-slate-200">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form 
                className="p-8 space-y-6"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const days = Number(formData.get('nombreJours'));
                  const voitureId = formData.get('voitureId') as string;
                  const car = voitures.find(v => v.id === voitureId);
                  const totalPrice = car ? car.prixParJour * days : 0;

                  const newRental: Location = {
                    id: Math.random().toString(36).substring(2, 9).toUpperCase(),
                    clientId: formData.get('clientId') as string,
                    voitureId: voitureId,
                    nombreJours: days,
                    prixTotal: totalPrice,
                    dateDebut: new Date().toISOString(),
                    status: 'en_cours',
                  };
                  await addRental(newRental);
                  setShowAddForm(false);
                }}
              >
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Choisir un Client</label>
                    <select name="clientId" required className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-600">
                      <option value="">Sélectionner...</option>
                      {customers.map(c => <option key={c.id} value={c.id}>{c.nom} {c.prenom} ({c.id})</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Véhicule Disponible</label>
                    <select name="voitureId" required className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-600">
                      <option value="">Sélectionner...</option>
                      {voitures.filter(v => v.status === 'disponible').map(v => <option key={v.id} value={v.id}>{v.type} - {v.id}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Nombre de jours</label>
                    <input name="nombreJours" type="number" min="1" required className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-600" placeholder="Ex: 5" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Date de début</label>
                    <input type="text" disabled className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-400 rounded-xl text-sm" value={format(new Date(), 'PP', { locale: fr })} />
                  </div>
                </div>
                <div className="pt-4">
                   <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl transition-all shadow-xl flex items-center justify-center gap-3">
                      Confirmer la location
                   </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
