export interface LoginOutlet {
  outletId: number;
  companyId: number;
  companyName: string | null;
  phoneNumber: string;
  email: string | null;
  shopName: string;
  shopOwnerName: string;
  enrollmentDate: string | null;
  enrollmentStatus: number;
  address: string;
  city: string;
  state: string;
  pinCode: string;
}

export interface FaUser {
  name: string;
  phoneNumber: string;
  email: string;
  totalOutlets: number;
  outlets: LoginOutlet[] | null;
  companyId: number;
}
