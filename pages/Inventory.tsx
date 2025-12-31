
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';
import { Medicine } from '../types';
import { MEDICINE_CATEGORIES } from '../constants';
import { Search, Plus, Edit, Trash2, X, Save, AlertCircle } from 'lucide-react';

const Inventory: React.FC = () => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState<Medicine | null>(null);

  useEffect(() => {
    setMedicines(storage.getMedicines());
  }, []);

  const filtered = medicines.filter(m => 
    m.nameAr.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.barcode.includes(searchTerm)
  );

  const handleDelete = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الصنف؟')) {
      const updated = medicines.filter(m => m.id !== id);
      storage.setMedicines(updated);
      setMedicines(updated);
    }
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    // Added unitsPerBox to satisfy Medicine interface requirements
    const newMed: Medicine = {
      id: editingMed?.id || Date.now().toString(),
      barcode: formData.get('barcode') as string,
      nameAr: formData.get('nameAr') as string,
      nameEn: formData.get('nameEn') as string,
      category: formData.get('category') as string,
      price: Number(formData.get('price')),
      cost: Number(formData.get('cost')),
      stock: Number(formData.get('stock')),
      unitsPerBox: Number(formData.get('unitsPerBox') || 1),
      expiryDate: formData.get('expiryDate') as string,
      lowStockThreshold: Number(formData.get('lowStockThreshold'))
    };

    let updated;
    if (editingMed) {
      updated = medicines.map(m => m.id === editingMed.id ? newMed : m);
    } else {
      updated = [...medicines, newMed];
    }

    storage.setMedicines(updated);
    setMedicines(updated);
    setIsModalOpen(false);
    setEditingMed(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute right-3 top-2.5 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="بحث بالاسم أو الباركود..."
            className="w-full pr-10 pl-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={() => { setEditingMed(null); setIsModalOpen(true); }}
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Plus size={20} />
          <span>إضافة دواء جديد</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-right border-collapse">
          <thead className="bg-gray-50 text-gray-600 text-sm font-semibold uppercase">
            <tr>
              <th className="px-6 py-4">الباركود</th>
              <th className="px-6 py-4">الاسم (عربي/إنجليزي)</th>
              <th className="px-6 py-4">التصنيف</th>
              <th className="px-6 py-4">السعر</th>
              <th className="px-6 py-4">المخزون</th>
              <th className="px-6 py-4">تاريخ الانتهاء</th>
              <th className="px-6 py-4">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(med => (
              <tr key={med.id} className={`hover:bg-gray-50 transition-colors ${med.stock <= med.lowStockThreshold ? 'bg-red-50' : ''}`}>
                <td className="px-6 py-4 text-sm font-mono">{med.barcode}</td>
                <td className="px-6 py-4">
                  <div className="font-bold">{med.nameAr}</div>
                  <div className="text-xs text-gray-400">{med.nameEn}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs">
                    {med.category}
                  </span>
                </td>
                <td className="px-6 py-4 font-bold text-green-600">{med.price} ج.م</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className={`font-bold ${med.stock <= med.lowStockThreshold ? 'text-red-600' : 'text-gray-700'}`}>
                      {med.stock}
                    </span>
                    {med.stock <= med.lowStockThreshold && <AlertCircle size={14} className="text-red-500" />}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">{med.expiryDate}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => { setEditingMed(med); setIsModalOpen(true); }}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(med.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-20 text-center text-gray-400">
            لا توجد نتائج مطابقة لبحثك
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between">
              <h3 className="text-xl font-bold">{editingMed ? 'تعديل بيانات الدواء' : 'إضافة دواء جديد'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">الاسم بالعربية</label>
                  <input required name="nameAr" defaultValue={editingMed?.nameAr} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">الاسم بالإنجليزية</label>
                  <input required name="nameEn" defaultValue={editingMed?.nameEn} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">الباركود</label>
                  <input required name="barcode" defaultValue={editingMed?.barcode} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">التصنيف</label>
                  <select name="category" defaultValue={editingMed?.category || MEDICINE_CATEGORIES[0]} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500">
                    {MEDICINE_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">سعر البيع (ج.م)</label>
                  <input required type="number" step="0.01" name="price" defaultValue={editingMed?.price} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">سعر الشراء (ج.م)</label>
                  <input required type="number" step="0.01" name="cost" defaultValue={editingMed?.cost} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">المخزون الحالي (بالعلبة)</label>
                  <input required type="number" name="stock" defaultValue={editingMed?.stock} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">عدد الوحدات/الأشرطة في العلبة</label>
                  <input required type="number" name="unitsPerBox" defaultValue={editingMed?.unitsPerBox || 1} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">حد التنبيه (النواقص)</label>
                  <input required type="number" name="lowStockThreshold" defaultValue={editingMed?.lowStockThreshold || 5} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">تاريخ انتهاء الصلاحية</label>
                  <input required type="date" name="expiryDate" defaultValue={editingMed?.expiryDate} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div className="mt-8 flex gap-4">
                <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 flex items-center justify-center gap-2">
                  <Save size={20} />
                  <span>حفظ البيانات</span>
                </button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200">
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

export default Inventory;
