
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';
import { Supplier } from '../types';
import { Truck, Plus, Search, Phone, MapPin, Trash2 } from 'lucide-react';

const Suppliers: React.FC = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setSuppliers(storage.getSuppliers());
  }, []);

  const addSupplier = () => {
    const name = prompt('اسم المورد:');
    const phone = prompt('رقم الهاتف:');
    if (name && phone) {
      const newSupplier = { id: Date.now().toString(), name, phone };
      storage.addSupplier(newSupplier);
      setSuppliers([...suppliers, newSupplier]);
    }
  };

  const filtered = suppliers.filter(s => s.name.includes(searchTerm));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-96">
          <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
          <input 
            placeholder="بحث عن مورد..." 
            className="w-full pr-10 pl-4 py-2 border rounded-xl"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button onClick={addSupplier} className="bg-blue-600 text-white px-6 py-2 rounded-xl flex items-center gap-2">
          <Plus size={20} /> إضافة مورد
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(s => (
          <div key={s.id} className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-blue-100 p-3 rounded-xl text-blue-600"><Truck /></div>
              <h3 className="font-bold text-lg">{s.name}</h3>
            </div>
            <div className="space-y-2 text-gray-500 text-sm">
              <div className="flex items-center gap-2"><Phone size={14}/> {s.phone}</div>
              {s.address && <div className="flex items-center gap-2"><MapPin size={14}/> {s.address}</div>}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-20 text-center text-gray-400">لا يوجد موردين مسجلين حالياً</div>
        )}
      </div>
    </div>
  );
};

export default Suppliers;
