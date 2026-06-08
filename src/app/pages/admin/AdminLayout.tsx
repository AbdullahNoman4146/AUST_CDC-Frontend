import { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router';
import { Calendar, Users, LogOut, Menu, X, LayoutDashboard } from 'lucide-react';
import { Button } from '../../components/ui/button';
import logoLight from 'figma:asset/1d26274429553a360341bc051ba4421303a308f3.png';

export function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('isAdminAuthenticated');
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Events', path: '/admin/events', icon: Calendar },
    { name: 'Team', path: '/admin/team', icon: Users },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-[#252460]/20 sticky top-0 z-50">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo & Menu Toggle */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 rounded-md text-[#252460] hover:bg-[#252460]/10"
              >
                {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <img src={logoLight} alt="AUST CDC" className="h-10 w-auto" />
              <div>
                <h1 className="text-lg font-bold text-[#252460]">AUST CDC</h1>
                <p className="text-xs text-[#252460]/70">Admin Portal</p>
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#252460] hover:underline"
              >
                View Website
              </a>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-[#252460] text-[#252460] hover:bg-[#252460]/10"
              >
                <LogOut size={16} className="mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        {isSidebarOpen && (
          <aside className="w-64 bg-white border-r border-[#252460]/20 min-h-[calc(100vh-4rem)] sticky top-16">
            <nav className="p-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive(item.path)
                        ? 'bg-[#252460] text-white'
                        : 'text-[#252460] hover:bg-[#252460]/10'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
