export interface ShippingZone {
  name: string;
  regions: string[];
  extraCount?: number;
  flatPrice: number;
  /** Free-shipping threshold in EGP; null when not available. */
  freeAbove: number | null;
}
