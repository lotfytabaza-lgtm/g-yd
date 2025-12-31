
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';
import { Sale } from '../types';
import { BarChart3, Download, Filter, Calendar } from 'lucide-react';

const Reports: React.FC = () => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [dateRange, setDateRange] = useState({
    from: new Date().toISOString().split('T')[0],
    to: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    setSales(storage.getSales());
  }, []);

  const filteredSales = sales.filter(s => {
    const saleDate = s.timestamp.split('T')[0];
    return saleDate >= dateRange.from && saleDate <= dateRange.to;
  });

  const totalRevenue = filteredSales.reduce((acc, curr) => acc + curr.total, 0);
  const totalSalesCount = filteredSales.length;

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-bold text-gray-500">من:</label>
            <input 
              type="date" 
              className="border p-2 rounded-lg" 
              value={dateRange.from}
              onChange={(e) => setDateRange({...dateRange, from: e.target.value})}
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-bold text-gray-500">إلى:</label>
            <input 
              type="date" 
              className="border p-2 rounded-lg"
              value={dateRange.to}
              onChange={(e) => setDateRange({...dateRange, to: e.target.value})}
            />
          </div>
        </div>
        <button className="flex items-center gap-2 bg-gray-800 text-white px-6 py-2 rounded-xl hover:bg-black transition-colors">
          <Download size={18} />
          <span>تصدير PDF</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-2xl text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <p className="text-blue-100 font-semibold">إجمالي الإيرادات</p>
            <BarChart3 size={24} className="opacity-50" />
          </div>
          <p className="text-4xl font-black">{totalRevenue.toLocaleString()} ج.م</p>
          <p className="text-sm mt-4 text-blue-200">لفترة مختارة من {dateRange.from} إلى {dateRange.to}</p>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-8 rounded-2xl text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <p className="text-indigo-100 font-semibold">عدد الفواتير المنفذة</p>
            <Filter size={24} className="opacity-50" />
          </div>
          <p className="text-4xl font-black">{totalSalesCount} فاتورة</p>
          <p className="text-sm mt-4 text-indigo-200">متوسط قيمة الفاتورة: {totalSalesCount > 0 ? (totalRevenue / totalSalesCount).toFixed(2) : 0} ج.م</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b bg-gray-50">
          <h3 className="font-bold flex items-center gap-2">
            <Calendar size={20} className="text-blue-500" />
            سجل المبيعات بالتفصيل
          </h3>
        </div>
        <table className="w-full text-right">
          <thead className="text-sm text-gray-500 bg-gray-50">
            <tr>
              <th className="px-6 py-4">رقم الفاتورة</th>
              <th className="px-6 py-4">التاريخ والوقت</th>
              <th className="px-6 py-4">الأصناف</th>
              <th className="px-6 py-4">الإجمالي</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredSales.map(sale => (
              <tr key={sale.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-mono font-bold text-blue-600">{sale.id}</td>
                <td className="px-6 py-4 text-sm">{new Date(sale.timestamp).toLocaleString('ar-EG')}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {sale.items.map(item => (
                      <span key={item.id} className="text-[10px] bg-gray-100 px-2 py-0.5 rounded border">
                        {item.nameAr} ({item.quantity})
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 font-bold text-gray-800">{sale.total.toFixed(2)} ج.م</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredSales.length === 0 && (
          <div className="py-20 text-center text-gray-400">
            لا توجد مبيعات في هذه الفترة
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
