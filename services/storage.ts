
import { Medicine, Sale, Purchase, User, Supplier, Customer, UserRole } from '../types';
import { INITIAL_MEDICINES } from '../constants';

const KEYS = {
  MEDICINES: 'pharma_medicines',
  SALES: 'pharma_sales',
  PURCHASES: 'pharma_purchases',
  USERS: 'pharma_users',
  SUPPLIERS: 'pharma_suppliers',
  CUSTOMERS: 'pharma_customers',
  CURRENT_USER: 'pharma_current_user',
  DATA_VERSION: 'pharma_data_version'
};

const CURRENT_VERSION = '1.2'; // Updated to 1.2 to force refresh data from constants

const get = <T,>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

const set = <T,>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const storage = {
  getMedicines: (): Medicine[] => {
    const version = localStorage.getItem(KEYS.DATA_VERSION);
    const meds = get<Medicine[]>(KEYS.MEDICINES, []);
    
    if (meds.length === 0 || version !== CURRENT_VERSION) {
      set(KEYS.MEDICINES, INITIAL_MEDICINES);
      localStorage.setItem(KEYS.DATA_VERSION, CURRENT_VERSION);
      return INITIAL_MEDICINES;
    }
    return meds;
  },
  setMedicines: (meds: Medicine[]) => set(KEYS.MEDICINES, meds),
  
  getSales: (): Sale[] => get<Sale[]>(KEYS.SALES, []),
  addSale: (sale: Sale) => {
    const sales = storage.getSales();
    set(KEYS.SALES, [sale, ...sales]);
    const meds = storage.getMedicines();
    const updatedMeds = meds.map(med => {
      const soldItem = sale.items.find(item => item.id === med.id);
      if (soldItem) {
        const boxQuantity = soldItem.isUnit ? soldItem.quantity / soldItem.unitsPerBox : soldItem.quantity;
        return { ...med, stock: Math.max(0, med.stock - boxQuantity) };
      }
      return med;
    });
    storage.setMedicines(updatedMeds);
  },

  getUsers: (): User[] => {
    const users = get<User[]>(KEYS.USERS, []);
    if (users.length === 0) {
      const defaultUsers = [{ id: 'admin', username: 'admin', role: UserRole.ADMIN, password: '123' }];
      set(KEYS.USERS, defaultUsers);
      return defaultUsers;
    }
    return users;
  },
  
  getCurrentUser: (): User | null => get<User | null>(KEYS.CURRENT_USER, null),
  setCurrentUser: (user: User | null) => set(KEYS.CURRENT_USER, user),
  
  getSuppliers: (): Supplier[] => get<Supplier[]>(KEYS.SUPPLIERS, []),
  addSupplier: (supplier: Supplier) => {
    const current = storage.getSuppliers();
    set(KEYS.SUPPLIERS, [...current, supplier]);
  },

  getCustomers: (): Customer[] => get<Customer[]>(KEYS.CUSTOMERS, []),
  addCustomer: (customer: Customer) => {
    const current = storage.getCustomers();
    set(KEYS.CUSTOMERS, [customer, ...current]);
  },
  deleteCustomer: (id: string) => {
    const current = storage.getCustomers();
    set(KEYS.CUSTOMERS, current.filter(c => c.id !== id));
  }
};
