import { useState } from 'react';
import { useFleet } from '../hooks/useDb';
import { Plus, Search, Filter, MoreVertical, Edit2, Trash2, CheckCircle2, AlertCircle, Clock, Car, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Voiture } from '../types';

export default function FleetView() {
  const { voitures, categories, loading, addVoiture, deleteVoiture } = useFleet();
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredVoitues = voitures.filter(v => 
    v.type.toLowerCase().includes(searchTerm.toLowerCase()) || 
    v.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Gestion des Véhicules</h1>
          <p className="text-slate-500">Gérez votre parc automobile ({voitures.length} véhicules).</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center justify-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl shrink-0"
        >
          <Plus className="w-5 h-5" /> Ajouter un véhicule
        </button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Disponible', count: voitures.filter(v => v.status === 'disponible').length, color: 'text-emerald-600', icon: CheckCircle2, bg: 'bg-emerald-50' },
          { label: 'En location', count: voitures.filter(v => v.status === 'louee').length, color: 'text-blue-600', icon: Clock, bg: 'bg-blue-50' },
          { label: 'Maintenance', count: voitures.filter(v => v.status === 'maintenance').length, color: 'text-red-500', icon: AlertCircle, bg: 'bg-red-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-slate-200 p-4 rounded-2xl flex items-center gap-4 transition-all hover:shadow-md">
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.bg)}>
              <stat.icon className={cn("w-6 h-6", stat.color)} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</p>
              <p className="text-xl font-bold">{stat.count}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="bg-white border border-slate-200 p-2 rounded-2xl flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Rechercher par matricule ou modèle..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border-none rounded-xl text-sm outline-none bg-transparent"
          />
        </div>
        <div className="h-6 w-px bg-slate-100 mx-1"></div>
        <button className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-xl text-sm font-medium">
          <Filter className="w-4 h-4" /> Filtrer
        </button>
      </div>

      {/* Fleet Table/Grid */}
      {loading ? (
        <div className="py-20 text-center space-y-4">
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full mx-auto" />
          <p className="text-slate-500 font-medium tracking-tight">Chargement de la flotte...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredVoitues.map((voiture, index) => (
              <motion.div
                key={voiture.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white border border-slate-200 rounded-3xl overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-40 bg-slate-100 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-4 right-4 z-10">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ring-4 ring-white",
                      voiture.status === 'disponible' ? "bg-emerald-100 text-emerald-700" : 
                      voiture.status === 'louee' ? "bg-blue-100 text-blue-700" : 
                      "bg-red-100 text-red-700"
                    )}>
                      {voiture.status}
                    </span>
                  </div>
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: -2 }}
                    className="flex flex-col items-center"
                  >
                     <Car className="w-20 h-20 text-slate-300" />
                  </motion.div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold font-display">{voiture.type}</h3>
                      <p className="text-sm font-mono text-slate-400">{voiture.id}</p>
                    </div>
                    <button className="p-2 hover:bg-slate-100 rounded-xl text-slate-400">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-slate-50 p-2 rounded-xl">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Moteur</p>
                      <p className="text-xs font-medium truncate">{voiture.moteur || 'N/A'}</p>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-xl">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Couleur</p>
                      <p className="text-xs font-medium truncate">{voiture.couleur || 'N/A'}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div>
                      <span className="text-2xl font-bold text-slate-900">{voiture.prixParJour}€</span>
                      <span className="text-xs text-slate-400 font-medium"> / jour</span>
                    </div>
                    <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors">
                      Détails
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredVoitues.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <Car className="w-12 h-12 text-slate-200 mx-auto mb-4" />
              <p className="text-slate-400 font-medium">Aucun véhicule trouvé.</p>
            </div>
          )}
        </div>
      )}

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
              className="bg-white w-full max-w-lg rounded-3xl shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h2 className="text-2xl font-bold font-display">Ajouter un véhicule</h2>
                <button onClick={() => setShowAddForm(false)} className="p-2 hover:bg-white rounded-xl text-slate-400 ring-1 ring-slate-200">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form 
                className="p-8 space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const newCar = {
                    id: formData.get('id') as string,
                    type: formData.get('type') as string,
                    couleur: formData.get('couleur') as string,
                    moteur: formData.get('moteur') as string,
                    age: Number(formData.get('age')),
                    prixParJour: Number(formData.get('prixParJour')),
                    categorieId: formData.get('categorieId') as string,
                    status: 'disponible' as any,
                  };
                  await addVoiture(newCar);
                  setShowAddForm(false);
                }}
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Matricule</label>
                    <input name="id" required className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-600" placeholder="Ex: 1234 A 7" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Modèle</label>
                    <input name="type" required className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-600" placeholder="Ex: Mercedes Class C" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Catégorie</label>
                    <select name="categorieId" required className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-600">
                      <option value="luxury">Luxe</option>
                      <option value="economy">Économique</option>
                      <option value="suv">SUV</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Prix / jour (€)</label>
                    <input name="prixParJour" type="number" required className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-600" placeholder="00.00" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Moteur</label>
                    <input name="moteur" className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-600" placeholder="Diesel / Essence" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Couleur</label>
                    <input name="couleur" className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-600" placeholder="Noir / Gris" />
                  </div>
                </div>
                <div className="pt-4">
                   <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl transition-all shadow-xl">
                      Ajouter au catalogue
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
