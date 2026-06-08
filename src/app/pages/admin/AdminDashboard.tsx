import { motion } from 'motion/react';
import { Calendar, Users, TrendingUp, Eye } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Link } from 'react-router';
import { Button } from '../../components/ui/button';

export function AdminDashboard() {
  const stats = [
    {
      title: 'Total Events',
      value: '24',
      icon: Calendar,
      color: '#252460',
      change: '+3 this month',
    },
    {
      title: 'Team Members',
      value: '48',
      icon: Users,
      color: '#252460',
      change: '+5 new members',
    },
    {
      title: 'Upcoming Events',
      value: '6',
      icon: TrendingUp,
      color: '#252460',
      change: 'Next 30 days',
    },
    {
      title: 'Website Views',
      value: '12.5K',
      icon: Eye,
      color: '#252460',
      change: '+12% this week',
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#252460] mb-2">Dashboard</h1>
        <p className="text-[#252460]/70">Welcome back! Here's what's happening with AUST CDC.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 border-2 border-[#252460]/20 hover:border-[#252460]/50 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-[#252460] rounded-lg flex items-center justify-center">
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#252460] mb-1">{stat.value}</h3>
                <p className="text-sm text-[#252460]/70 mb-2">{stat.title}</p>
                <p className="text-xs text-[#252460]/60">{stat.change}</p>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="max-w-3xl">
        <Card className="p-8 border-2 border-[#252460]/20 shadow-lg">
          <h2 className="text-2xl font-semibold text-[#252460] mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link to="/admin/events">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="h-full"
              >
                <Card className="p-6 border-2 border-[#252460] bg-[#252460] hover:bg-[#252460]/90 transition-all cursor-pointer h-full">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
                      <Calendar size={28} className="text-white" />
                    </div>
                    <h3 className="font-semibold text-white text-lg">Add New Event</h3>
                    <p className="text-white/80 text-sm">Create upcoming events</p>
                  </div>
                </Card>
              </motion.div>
            </Link>

            <Link to="/admin/team">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="h-full"
              >
                <Card className="p-6 border-2 border-[#252460] bg-[#252460] hover:bg-[#252460]/90 transition-all cursor-pointer h-full">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
                      <Users size={28} className="text-white" />
                    </div>
                    <h3 className="font-semibold text-white text-lg">Add Team Member</h3>
                    <p className="text-white/80 text-sm">Manage your team</p>
                  </div>
                </Card>
              </motion.div>
            </Link>

            <a href="/" target="_blank" rel="noopener noreferrer">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="h-full"
              >
                <Card className="p-6 border-2 border-[#252460] bg-white hover:bg-[#252460]/5 transition-all cursor-pointer h-full">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="w-14 h-14 bg-[#252460]/10 rounded-full flex items-center justify-center">
                      <Eye size={28} className="text-[#252460]" />
                    </div>
                    <h3 className="font-semibold text-[#252460] text-lg">View Website</h3>
                    <p className="text-[#252460]/70 text-sm">Preview public site</p>
                  </div>
                </Card>
              </motion.div>
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
}
