
export type Language = 'en' | 'ru' | 'es';

export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
}

export interface Barber {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  imageUrl: string;
}

export interface StylistRecommendation {
  styleName: string;
  description: string;
  maintenanceLevel: string;
  idealFaceShape: string;
}
