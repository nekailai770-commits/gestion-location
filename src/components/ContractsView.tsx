import { useState } from 'react';
import { useRentals, useFleet, useCustomers } from '../hooks/useDb';
import { FileText, Printer, Download, Eye, Paperclip, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function ContractsView() {
  const { rentals, loading } = useRentals();
  const { voitures } = useFleet();
  const { customers } = useCustomers();

  const getClient = (id: string) => customers.find(c => c.id === id);
  const getCar = (id: string) => voitures.find(v => v.id === id);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Gestion des Contrats</h1>
          <p className="text-slate-500">Documents types et contrats de location signés.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center">
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full mx-auto" />
          </div>
        ) : (
          rentals.map((rental, i) => {
            const client = getClient(rental.clientId);
            const car = getCar(rental.voitureId);
            
            return (
              <motion.div
                key={rental.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white border border-slate-200 rounded-3xl p-6 hover:shadow-lg transition-all group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 py-1 bg-slate-100 rounded-full">
                    N° {rental.id.slice(0, 4)}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-display mb-2">Contrat de Location</h3>
                <p className="text-sm text-slate-500 mb-6">Signé le {format(new Date(rental.dateDebut), 'PP', { locale: fr })}</p>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-400">
                        <Paperclip className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold">{client?.nom} {client?.prenom}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-400">
                        <Paperclip className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold">{car?.type}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors">
                    <Eye className="w-4 h-4" /> Voir
                  </button>
                  <button className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors">
                    <Printer className="w-4 h-4" />
                  </button>
                  <button className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )
          })
        )}
        
        {rentals.length === 0 && !loading && (
          <div className="col-span-full py-20 text-center text-slate-400 italic">
            Aucun contrat généré. Enregistrez une location pour créer un contrat.
          </div>
        )}
      </div>
    </div>
  );
}
