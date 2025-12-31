
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';
import { Customer } from '../types';
import { UserCircle, Plus, Search, Phone, MapPin, Trash2, X, Save } from 'lucide-react';

const Customers: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setCustomers(storage.getCustomers());
  }, []);

  const handleAddCustomer = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newCustomer: Customer = {
      id: Date.now().toString(),
      name: formData.get('name') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      notes: formData.get('notes') as string,
      createdAt: new Date().toISOString()
    };

    storage.addCustomer(newCustomer);
    setCustomers([newCustomer, ...customers]);
    setIsModalOpen(false);
  };

  const deleteCustomer = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا العميل؟')) {
      storage.deleteCustomer(id);
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
          <input 
            placeholder="بحث بالاسم أو رقم الهاتف..." 
            className="w-full pr-10 pl-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="w-full md:w-auto bg-blue-600 text-white px-6 py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Plus size={20} /> إضافة عميل جديد
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(c => (
          <div key={c.id} className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all group relative">
            <button 
              onClick={() => deleteCustomer(c.id)}
              className="absolute top-4 left-4 text-red-300 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
            >
              <Trash2 size={18} />
            </button>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                <UserCircle size={28} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-800">{c.name}</h3>
                <p className="text-xs text-gray-400">منذ: {new Date(c.createdAt).toLocaleDateString('ar-EG')}</p>
              </div>
            </div>
            <div className="space-y-3 text-gray-600 text-sm">
              <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg font-mono">
                <Phone size={14} className="text-blue-500"/> {c.phone}
              </div>
              {c.address && (
                <div className="flex items-start gap-2 p-2">
                  <MapPin size={14} className="text-red-400 mt-0.5 shrink-0"/> 
                  <span>{c.address}</span>
                </div>
              )}
              {c.notes && (
                <div className="border-t pt-3 mt-3 italic text-gray-400 text-xs">
                  {c.notes}
                </div>
              )}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-20 text-center text-gray-400 flex flex-col items-center gap-2">
            <UserCircle size={48} className="opacity-20" />
            <p>لا يوجد عملاء يطابقون بحثك</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between bg-blue-600 text-white">
              <h3 className="text-xl font-bold">بيانات العميل الجديد</h3>
              <button onClick={() => setIsModalOpen(false)} className="hover:rotate-90 transition-transform">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleAddCustomer} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1 mr-1">اسم العميل *</label>
                <input required name="name" className="w-full p-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1 mr-1">رقم الهاتف *</label>
                <input required name="phone" className="w-full p-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 font-mono" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1 mr-1">العنوان</label>
                <input name="address" className="w-full p-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1 mr-1">ملاحظات (الأمراض المزمنة، حساسية..)</label>
                <textarea name="notes" className="w-full p-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50" rows={3}></textarea>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700">
                  <Save size={18} /> حفظ البيانات
                </button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-gray-500 font-bold hover:bg-gray-100 rounded-xl">
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;
