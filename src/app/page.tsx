'use client';
import ProductManagement from '@/app/components/ProductManagement';
import Navbar from './components/Navbar';
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar></Navbar>
      <ProductManagement />
    </div>
  );
}
