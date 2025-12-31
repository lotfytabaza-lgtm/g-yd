
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';
import { 
  TrendingUp, 
  AlertTriangle, 
  Package, 
  DollarSign,
  Calendar
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    totalSales: 0,
    salesCount: 0,
    lowStockCount: 0,
    expiringSoonCount: 0,
    totalProducts: 0
  });

  useEffect(() => {
    const meds = storage.getMedicines();
    const sales = storage.getSales();
    const today = new Date().toISOString().split('T')[0];
    const todaySales = sales.filter(s => s.timestamp.startsWith(today));
    
    const threeMonthsLater = new Date();
    threeMonthsLater.setMonth(threeMonthsLater.getMonth() + 3);

    setStats({
      totalSales: todaySales.reduce((acc, curr) => acc + curr.total, 0),
      salesCount: todaySales.length,
      lowStockCount: meds.filter(m => m.stock <= m.lowStockThreshold).length,
      expiringSoonCount: meds.filter(m => new Date(m.expiryDate) < threeMonthsLater).length,
      totalProducts: meds.length
    });
  }, []);

  const data = [
    { name: 'المبيعات', val: stats.totalSales, color: '#3B82F6' },
    { name: 'المنتجات', val: stats.totalProducts, color: '#10B981' },
    { name: 'نواقص', val: stats.lowStockCount, color: '#EF4444' },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
            <DollarSign size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">مبيعات اليوم</p>
            <p className="text-2xl font-bold">{stats.totalSales.toLocaleString()} ج.م</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-xl text-green-600">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">عدد الفواتير</p>
            <p className="text-2xl font-bold">{stats.salesCount}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
            <AlertTriangle size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">نواقص المخزون</p>
            <p className="text-2xl font-bold">{stats.lowStockCount}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="bg-red-100 p-3 rounded-xl text-red-600">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">قرب الانتهاء</p>
            <p className="text-2xl font-bold">{stats.expiringSoonCount}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <BarChart3 className="text-blue-500" />
            نظرة عامة
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="val" radius={[8, 8, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="text-xl font-bold mb-6 text-red-600 flex items-center gap-2">
            <AlertTriangle />
            تنبيهات المخزون المنخفض
          </h2>
          <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
            {storage.getMedicines()
              .filter(m => m.stock <= m.lowStockThreshold)
              .slice(0, 5)
              .map(med => (
                <div key={med.id} className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-100">
                  <div>
                    <p className="font-bold text-gray-800">{med.nameAr}</p>
                    <p className="text-xs text-gray-500">{med.nameEn}</p>
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-red-600">{med.stock} متبقي</p>
                    <p className="text-xs text-gray-400">الحد الأدنى: {med.lowStockThreshold}</p>
                  </div>
                </div>
              ))}
            {stats.lowStockCount === 0 && (
              <p className="text-center text-gray-400 py-8">لا يوجد نواقص حالياً</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const BarChart3 = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>
);

export default Dashboard;
