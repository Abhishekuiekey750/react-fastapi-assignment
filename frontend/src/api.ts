import { Vendor, VendorCreatePayload } from "./types";

const BASE_URL = "http://127.0.0.1:8000";

const parseResponse = async (response: Response) => {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
};

export const getVendors = async (): Promise<Vendor[]> => {
  const res = await fetch(`${BASE_URL}/vendors`);
  return parseResponse(res);
};

export const addVendor = async (vendor: VendorCreatePayload): Promise<Vendor> => {
  const res = await fetch(`${BASE_URL}/vendors`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(vendor),
  });
  return parseResponse(res);
};

export const approveVendor = async (vendorId: string): Promise<Vendor> => {
  const res = await fetch(`${BASE_URL}/vendors/${vendorId}/approve`, {
    method: "PATCH",
  });
  return parseResponse(res);
};
