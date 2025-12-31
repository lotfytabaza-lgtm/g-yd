
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import POS from './pages/POS';
import Reports from './pages/Reports';
import Login from './pages/Login';
import Suppliers from './pages/Suppliers';
import Customers from './pages/Customers';
import { storage } from './services/storage';

// Setting children as optional satisfies TypeScript when components are used with JSX children in Route elements
interface PrivateRouteProps {
  children?: React.ReactNode;
}

const PrivateRoute = ({ children }: PrivateRouteProps) => {
  const user = storage.getCurrentUser();
  return user ? <>{children}</> : <Navigate to="/login" />;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <PrivateRoute>
            <Layout><Dashboard /></Layout>
          </PrivateRoute>
        } />
        
        <Route path="/inventory" element={
          <PrivateRoute>
            <Layout><Inventory /></Layout>
          </PrivateRoute>
        } />

        <Route path="/pos" element={
          <PrivateRoute>
            <Layout><POS /></Layout>
          </PrivateRoute>
        } />

        <Route path="/reports" element={
          <PrivateRoute>
            <Layout><Reports /></Layout>
          </PrivateRoute>
        } />

        <Route path="/suppliers" element={
          <PrivateRoute>
            <Layout><Suppliers /></Layout>
          </PrivateRoute>
        } />

        <Route path="/customers" element={
          <PrivateRoute>
            <Layout><Customers /></Layout>
          </PrivateRoute>
        } />

        <Route path="/purchases" element={
          <PrivateRoute>
            <Layout>
              <div className="bg-white p-12 rounded-2xl text-center">
                <h2 className="text-2xl font-bold mb-4">إدارة المشتريات</h2>
                <p className="text-gray-500">هذه الميزة تسمح لك بإضافة فواتير الشراء من الموردين وتحديث المخزون تلقائياً.</p>
                <button className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-xl">إنشاء فاتورة شراء جديدة</button>
              </div>
            </Layout>
          </PrivateRoute>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
