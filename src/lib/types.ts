
export interface User {
  firstName: string
  lastName: string
}

export interface ToggleButton {
  id: number;
  title: string;
}

export interface ToggleInterface {
  id: number;
  title: string;
  name: string;
  buttons: ToggleButton[];
}

export interface LegalState {
  // data: {
  //   [key: string]: string | FileList | null;
  // };
  propertyType: string
  occupancyStatus: string
  ownershipStatus: string
  currentStatus: string
  reratile: string
  buildingPermittile: string
  reraApproval: {
    title: string
    reraApproval: File;
  }
  buildingPermit: {
    title: string
    reraApproval: File;
  }
}

export interface DevelopmentState {
  name: string
  description: string
  totalFloors: string
}

export interface LocationState {
  emirate: string;
  community: string;
  plotNumber: string;
  makaniNumber: string;
  buildingName: string;
  streetName: string;
  lat?: number;
  lng?: number;
  mapLocation?: {
    lat?: number;
    lng?: number;
  }
}

export interface FeaturesState {
  amenities: Record<string, string[]>;
}

export interface GalleryState {
  [key: string]: FileList | null;
}

export interface PropertyFormData {
  legal: LegalState;
  property: DevelopmentState;
  location: LocationState;
  amenities: FeaturesState;
  gallery: GalleryState;
}

