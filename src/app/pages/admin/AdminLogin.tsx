import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { LogIn, Shield } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import logoLight from 'figma:asset/1d26274429553a360341bc051ba4421303a308f3.png';

export function AdminLogin() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // No authentication required - just set a simple flag and navigate
    localStorage.setItem('isAdminAuthenticated', 'true');
    navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <img
            src={logoLight}
            alt="AUST CDC Logo"
            className="h-16 w-auto mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold text-[#252460] mb-2">Admin Portal</h1>
          <p className="text-[#252460]/70">AUST Career Development Club</p>
        </div>

        {/* Login Card */}
        <Card className="p-8 glass-card border-2 border-[#252460]/20">
          <div className="flex items-center justify-center w-20 h-20 bg-[#252460] rounded-full mx-auto mb-6 shadow-lg">
            <Shield className="text-white" size={40} />
          </div>

          <h2 className="text-2xl font-semibold text-[#252460] text-center mb-2">
            Welcome Admin
          </h2>
          <p className="text-center text-[#252460]/70 mb-8">
            Manage events, team members, and website content
          </p>

          {/* Login Button */}
          <Button
            onClick={handleLogin}
            className="w-full bg-[#252460] hover:bg-[#252460]/90 text-white py-6 text-lg"
            size="lg"
          >
            <LogIn className="mr-2" size={24} />
            Enter Admin Panel
          </Button>
        </Card>

        {/* Back to Website */}
        <div className="text-center mt-6">
          <a href="/" className="text-sm text-[#252460] hover:underline">
            ← Back to Website
          </a>
        </div>
      </motion.div>
    </div>
  );
}
