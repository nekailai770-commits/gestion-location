import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { 
  collection, 
  query, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp,
  orderBy,
  setDoc
} from 'firebase/firestore';
import { Voiture, Client, Location, Categorie } from '../types';

export function useFleet() {
  const [voitures, setVoitures] = useState<Voiture[]>([]);
  const [categories, setCategories] = useState<Categorie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'voitures'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Voiture));
      setVoitures(data);
      setLoading(false);
    });

    const cQ = query(collection(db, 'categories'));
    const cUnsub = onSnapshot(cQ, (snapshot) => {
      setCategories(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Categorie)));
    });

    return () => { unsub(); cUnsub(); };
  }, []);

  const addVoiture = async (voiture: Omit<Voiture, 'createdAt' | 'updatedAt'>) => {
    const voitureRef = doc(db, 'voitures', voiture.id);
    await setDoc(voitureRef, {
      ...voiture,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  };

  const updateVoiture = async (id: string, data: Partial<Voiture>) => {
    const voitureRef = doc(db, 'voitures', id);
    await updateDoc(voitureRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
  };

  const deleteVoiture = async (id: string) => {
    await deleteDoc(doc(db, 'voitures', id));
  };

  return { voitures, categories, loading, addVoiture, updateVoiture, deleteVoiture };
}

export function useCustomers() {
  const [customers, setCustomers] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'clients'), orderBy('nom', 'asc'));
    const unsub = onSnapshot(q, (snapshot) => {
      setCustomers(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Client)));
      setLoading(false);
    });
    return unsub;
  }, []);

  const addCustomer = async (customer: Omit<Client, 'createdAt' | 'updatedAt'>) => {
    await setDoc(doc(db, 'clients', customer.id), {
      ...customer,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  };

  return { customers, loading, addCustomer };
}

export function useRentals() {
  const [rentals, setRentals] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'locations'), orderBy('dateDebut', 'desc'));
    const unsub = onSnapshot(q, (snapshot) => {
      setRentals(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Location)));
      setLoading(false);
    });
    return unsub;
  }, []);

  const addRental = async (rental: Omit<Location, 'createdAt' | 'updatedAt'>) => {
    await setDoc(doc(db, 'locations', rental.id), {
      ...rental,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    
    // Update car status
    const voitureRef = doc(db, 'voitures', rental.voitureId);
    await updateDoc(voitureRef, { status: 'louee' });
  };

  return { rentals, loading, addRental };
}
