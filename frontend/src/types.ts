export type VendorCategory =
  | "Staffing Agency"
  | "Freelance Platform"
  | "Consultant";

export interface Vendor {
  id: string;
  name: string;
  category: VendorCategory;
  contact_email: string;
  status: string;
}

export interface VendorCreatePayload {
  name: string;
  category: VendorCategory;
  contact_email: string;
}
