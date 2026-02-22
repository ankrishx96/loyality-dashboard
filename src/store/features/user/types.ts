export interface LoginOutlet {
  outletId: number;
  companyId: number;
  companyName: string | null;
  companyLogo: string | null;
  phoneNumber: string;
  email: string | null;
  shopName: string;
  shopOwnerName: string | null;
  enrollmentDate: string | null;
  enrollmentStatus: string | number;
  address: string;
  city: string;
  state: string;
  pinCode: string | null;
}

export interface FaUser {
  name: string;
  phoneNumber: string;
  email: string;
  totalOutlets: number;
  outlets: LoginOutlet[] | null;
  companyId: number;
  companyName: string;
  shopName: string;
  companyLogo: string;
}
