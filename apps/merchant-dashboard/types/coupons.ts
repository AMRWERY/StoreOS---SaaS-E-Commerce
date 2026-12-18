export interface Stat {
  label: string;
  labelKey?: string;
  value: string | number;
  isMoney?: boolean;
  trend?: string | null;
}

export interface Coupon {
  code: string;
  type: string;
  /** Percentage ("15%"), "Free", or a fixed amount in EGP. */
  value: string | number;
  minOrder: number | null;
  usage: number;
  color: string;
}
