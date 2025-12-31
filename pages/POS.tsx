
import React, { useState, useEffect, useRef } from 'react';
import { storage } from '../services/storage';
import { Medicine, CartItem } from '../types';
import { Search, ShoppingCart, Trash2, Minus, Plus, Printer, CreditCard, Banknote, Layers, Box } from 'lucide-react';

const POS: React.FC = () => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [discount, setDiscount] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMedicines(storage.getMedicines());
  }, []);

  const addToCart = (med: Medicine, isUnit: boolean = false) => {
    if (med.stock <= 0) {
      alert('عذراً، هذا الصنف غير متوفر بالمخزون');
      return;
    }

    const cartKey = `${med.id}-${isUnit ? 'unit' : 'box'}`;
    const existing = cart.find(i => `${i.id}-${i.isUnit ? 'unit' : 'box'}` === cartKey);
    
    if (existing) {
      setCart(cart.map(i => `${i.id}-${i.isUnit ? 'unit' : 'box'}` === cartKey ? { ...i, quantity: i.quantity + 1 } : i));
    } else {
      setCart([...cart, { ...med, quantity: 1, isUnit }]);
    }
    setSearchTerm('');
    searchInputRef.current?.focus();
  };

  const updateQuantity = (medId: string, isUnit: boolean, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === medId && item.isUnit === isUnit) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (medId: string, isUnit: boolean) => {
    setCart(cart.filter(item => !(item.id === medId && item.isUnit === isUnit)));
  };

  const calculateItemTotal = (item: CartItem) => {
    const pricePerUnit = item.price / item.unitsPerBox;
    return item.isUnit ? pricePerUnit * item.quantity : item.price * item.quantity;
  };

  const subtotal = cart.reduce((acc, item) => acc + calculateItemTotal(item), 0);
  const total = subtotal - discount;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const sale = {
      id: `INV-${Date.now()}`,
      items: cart,
      total,
      discount,
      timestamp: new Date().toISOString(),
      userId: storage.getCurrentUser()?.id || 'guest'
    };
    storage.addSale(sale);
    setCart([]);
    setDiscount(0);
    alert('تم حفظ العملية وتحديث المخزون');
  };

  const printReceipt = () => {
    window.print();
  };

  const filtered = searchTerm.trim() === '' ? [] : medicines.filter(m => 
    m.nameAr.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.barcode.includes(searchTerm)
  );

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-140px)]">
      {/* Receipt View for Printing */}
      <div className="print-only p-4 text-sm font-mono text-right" dir="rtl">
        <h2 className="text-center font-bold text-xl mb-4">صيدليتي - فاتورة مبيعات</h2>
        <p>التاريخ: {new Date().toLocaleString('ar-EG')}</p>
        <hr className="my-2 border-black" />
        <table className="w-full">
          <thead>
            <tr>
              <th>الصنف</th>
              <th>الكمية</th>
              <th>السعر</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, idx) => (
              <tr key={idx}>
                <td>{item.nameAr} {item.isUnit ? '(وحدة)' : '(علبة)'}</td>
                <td className="text-center">{item.quantity}</td>
                <td className="text-left">{calculateItemTotal(item).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <hr className="my-2 border-black" />
        <p className="font-bold">الإجمالي: {total.toFixed(2)} ج.م</p>
        <p className="text-center mt-4">شكراً لزيارتكم!</p>
      </div>

      <div className="flex-1 flex flex-col gap-6 no-print">
        <div className="relative">
          <Search className="absolute right-4 top-4 text-gray-400" size={24} />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="ابحث بالاسم أو الباركود..."
            className="w-full pr-14 pl-6 py-4 border-2 border-blue-100 rounded-2xl focus:border-blue-500 outline-none text-xl shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {filtered.length > 0 && (
            <div className="absolute top-full right-0 left-0 bg-white shadow-2xl rounded-2xl mt-2 max-h-96 overflow-y-auto z-50 border border-gray-100">
              {filtered.map(med => (
                <div key={med.id} className="flex items-center justify-between p-4 border-b hover:bg-gray-50">
                  <div>
                    <p className="font-bold text-lg">{med.nameAr}</p>
                    <p className="text-xs text-gray-400">سعر العلبة: {med.price} ج.م | {med.unitsPerBox} وحدة</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => addToCart(med, false)} className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm flex items-center gap-1">
                      <Box size={14} /> علبة
                    </button>
                    {med.unitsPerBox > 1 && (
                      <button onClick={() => addToCart(med, true)} className="bg-orange-500 text-white px-3 py-2 rounded-lg text-sm flex items-center gap-1">
                        <Layers size={14} /> وحدة
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col shadow-sm">
          <div className="bg-gray-50 p-4 border-b flex justify-between items-center">
            <h3 className="font-bold text-gray-700">سلة المبيعات</h3>
            <span className="text-blue-600 font-bold bg-blue-50 px-3 py-1 rounded-full">{cart.length} أصناف</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 border rounded-xl hover:border-blue-200">
                <div className="flex-1">
                  <p className="font-bold text-gray-800">{item.nameAr}</p>
                  <p className="text-xs text-gray-400">{item.isUnit ? `وحدة (1/${item.unitsPerBox} علبة)` : 'علبة كاملة'}</p>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-lg">
                  <button onClick={() => updateQuantity(item.id, item.isUnit, -1)} className="p-1 hover:bg-white rounded"><Minus size={16} /></button>
                  <span className="w-8 text-center font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.isUnit, 1)} className="p-1 hover:bg-white rounded"><Plus size={16} /></button>
                </div>
                <div className="text-left min-w-[80px]">
                  <p className="font-bold text-blue-600">{calculateItemTotal(item).toFixed(2)}</p>
                </div>
                <button onClick={() => removeItem(item.id, item.isUnit)} className="text-red-400 hover:text-red-600"><Trash2 size={20} /></button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full lg:w-[400px] no-print">
        <div className="bg-white rounded-2xl border-2 border-blue-50 p-6 shadow-xl space-y-6">
          <h2 className="text-xl font-bold border-b pb-4 text-blue-800 flex items-center gap-2">
            <ShoppingCart /> ملخص الحساب
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between text-gray-500">
              <span>الإجمالي قبل الخصم</span>
              <span>{subtotal.toFixed(2)} ج.م</span>
            </div>
            <div className="flex justify-between items-center">
              <span>الخصم</span>
              <div className="flex items-center gap-2">
                <input 
                  type="number" 
                  className="w-20 border rounded p-1 text-left" 
                  value={discount} 
                  onChange={(e) => setDiscount(Number(e.target.value))} 
                />
                <span className="text-xs text-gray-400">ج.م</span>
              </div>
            </div>
            <div className="pt-4 border-t-2 border-dashed">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold">المطلوب دفعه</span>
                <span className="text-3xl font-black text-blue-600">{total.toFixed(2)} <small className="text-sm">ج.م</small></span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4">
            <button 
              onClick={handleCheckout} 
              disabled={cart.length === 0}
              className="bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-green-100 hover:bg-green-700 disabled:bg-gray-300"
            >
              <CreditCard className="mx-auto mb-1" /> إتمام البيع
            </button>
            <button 
              onClick={printReceipt}
              disabled={cart.length === 0}
              className="bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 disabled:bg-gray-300"
            >
              <Printer className="mx-auto mb-1" /> طباعة
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POS;
