export interface Driver {
  id: number;
  name: string;
  car: string;
  eta: number;
  location: {
    lat: number;
    lng: number;
  };

  // New optional driver profile fields
  photo?: string;      // URL or local asset
  rating?: number;     // 1 - 5 stars
  ridesCompleted?: number;
  phone?: string;      // for call / message
  bio?: string;        // short about section
}
