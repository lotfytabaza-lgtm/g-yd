
export enum UserRole {
  ADMIN = 'ADMIN',
  CASHIER = 'CASHIER'
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
  password?: string;
}

export interface Medicine {
  id: string;
  barcode: string;
  nameAr: string;
  nameEn: string;
  category: string;
  price: number; // سعر العلبة
  cost: number;
  stock: number; // المخزون بالعلبة
  unitsPerBox: number; // عدد الأشرطة/الوحدات في العلبة
  expiryDate: string;
  lowStockThreshold: number;
}

export interface CartItem extends Medicine {
  quantity: number;
  isUnit: boolean; // هل البيع بالوحدة (شريط/حبة) أم بالعلبة
}

export interface Sale {
  id: string;
  items: CartItem[];
  total: number;
  discount: number;
  timestamp: string;
  userId: string;
}

export interface Supplier {
  id: string;
  name: string;
  phone: string;
  address?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address?: string;
  notes?: string;
  createdAt: string;
}

export interface Purchase {
  id: string;
  supplierId: string;
  items: { medicineId: string; quantity: number; cost: number }[];
  total: number;
  timestamp: string;
}
