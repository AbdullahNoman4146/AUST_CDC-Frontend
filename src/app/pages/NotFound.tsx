import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Home, ArrowLeft, SearchX } from 'lucide-react';
import { Button } from '../components/ui/button';

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl"
      >
        {/* 404 Icon */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center w-32 h-32 bg-[#252460] rounded-full mb-6">
            <SearchX className="text-white" size={64} />
          </div>
        </motion.div>

        {/* 404 Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="text-9xl font-bold text-[#252460] mb-4">
            404
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h1 className="text-4xl lg:text-5xl mb-4 text-[#252460]">Page Not Found</h1>
          <p className="text-xl text-[#252460]/80 mb-8">
            Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/">
            <Button size="lg" className="bg-[#252460] hover:bg-[#252460]/90 text-white">
              <Home className="mr-2" size={20} />
              Go to Homepage
            </Button>
          </Link>
          <Button
            size="lg"
            variant="outline"
            onClick={() => window.history.back()}
            className="border-[#252460] text-[#252460] hover:bg-[#252460]/10"
          >
            <ArrowLeft className="mr-2" size={20} />
            Go Back
          </Button>
        </motion.div>

        {/* Decorative Element */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 glass-card p-6 rounded-lg border border-[#252460]/20"
        >
          <p className="text-[#252460]">
            Looking for something specific? Try visiting our{' '}
            <Link to="/" className="text-[#252460] hover:underline">
              homepage
            </Link>
            {' '}or{' '}
            <Link to="/contact" className="text-[#252460] hover:underline">
              contact us
            </Link>
            {' '}for assistance.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}