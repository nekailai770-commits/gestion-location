export type VoitureStatus = 'disponible' | 'louee' | 'maintenance';
export type LocationStatus = 'en_cours' | 'terminee' | 'annulee';

export interface Client {
  id: string; // CN
  nom: string;
  prenom: string;
  adresse: string;
  ville: string;
  codePostal: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Categorie {
  id: string;
  type: string;
}

export interface Voiture {
  id: string; // Matricule
  type: string;
  couleur: string;
  moteur: string;
  age: number;
  prixParJour: number;
  categorieId: string;
  status: VoitureStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface Location {
  id: string;
  voitureId: string;
  clientId: string;
  nombreJours: number;
  prixTotal: number;
  dateDebut: string;
  status: LocationStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface Contrat {
  id: string;
  clientId: string;
  locationId: string;
  dateSignature: string;
  createdAt?: string;
}
