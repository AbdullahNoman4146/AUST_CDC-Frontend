import { Outlet } from 'react-router';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FuturisticBackground } from './FuturisticBackground';

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-white transition-colors duration-300">
      <FuturisticBackground />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}