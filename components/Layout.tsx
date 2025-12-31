
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  BarChart3, 
  LogOut,
  Settings,
  PlusSquare,
  Truck,
  UserCircle
} from 'lucide-react';
import { storage } from '../services/storage';

// Making children optional fixes TypeScript errors where nested components are not correctly recognized as props
interface LayoutProps {
  children?: React.ReactNode;
}

// Fixed: Using a standard function declaration instead of React.FC to handle children props more reliably
export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = storage.getCurrentUser();

  const handleLogout = () => {
    storage.setCurrentUser(null);
    navigate('/login');
  };

  const menuItems = [
    { name: 'الرئيسية', path: '/', icon: LayoutDashboard, roles: ['ADMIN', 'CASHIER'] },
    { name: 'نقطة البيع', path: '/pos', icon: ShoppingCart, roles: ['ADMIN', 'CASHIER'] },
    { name: 'المخزون', path: '/inventory', icon: Package, roles: ['ADMIN', 'CASHIER'] },
    { name: 'العملاء', path: '/customers', icon: UserCircle, roles: ['ADMIN', 'CASHIER'] },
    { name: 'المشتريات', path: '/purchases', icon: PlusSquare, roles: ['ADMIN'] },
    { name: 'الموردين', path: '/suppliers', icon: Truck, roles: ['ADMIN'] },
    { name: 'التقارير', path: '/reports', icon: BarChart3, roles: ['ADMIN'] },
    { name: 'المستخدمين', path: '/users', icon: Users, roles: ['ADMIN'] },
  ];

  if (!currentUser) return <>{children}</>;

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-800">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-l shadow-sm fixed h-full z-10 no-print">
        <div className="p-6 border-b flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <Package size={24} />
          </div>
          <span className="text-xl font-bold text-blue-800">صيدليتي</span>
        </div>
        
        <nav className="p-4 space-y-2">
          {menuItems.filter(item => item.roles.includes(currentUser.role)).map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600 font-semibold' 
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t bg-gray-50">
          <div className="flex items-center justify-between mb-4 px-2">
            <div>
              <p className="text-sm font-bold text-gray-700">{currentUser.username}</p>
              <p className="text-xs text-gray-500">{currentUser.role === 'ADMIN' ? 'مدير' : 'كاشير'}</p>
            </div>
            <Settings size={18} className="text-gray-400 cursor-pointer hover:text-blue-500" />
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-100"
          >
            <LogOut size={18} />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 mr-64">
        <header className="h-16 bg-white border-b sticky top-0 z-20 px-8 flex items-center justify-between no-print">
          <h1 className="text-lg font-bold text-gray-700">
            {menuItems.find(i => i.path === location.pathname)?.name || 'النظام'}
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
