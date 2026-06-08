import { Link } from 'react-router';
import { Facebook, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import logoLight from 'figma:asset/1d26274429553a360341bc051ba4421303a308f3.png';

export function Footer() {
  const partners = [
    { name: 'Google', logo: 'https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png' },
    { name: 'Microsoft', logo: 'https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE1Mu3b?ver=5c31' },
    { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
    { name: 'Facebook', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Facebook_Logo_%282019%29.svg' },
    { name: 'Apple', logo: 'https://www.apple.com/ac/globalnav/7/en_US/images/be15095f-5a20-57d0-ad14-cf4c638e223a/globalnav_apple_image__b5er5ngrzxqq_large.svg' },
    { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
  ];

  return (
    <footer className="relative glass-card border-t border-[#252460]/20 text-[#252460]/80">
      {/* Partner Companies Ribbon */}
      <div className="relative border-b border-[#252460]/10 bg-gradient-to-r from-[#252460]/5 via-[#252460]/8 to-[#252460]/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h3 className="text-center text-xs uppercase tracking-wider text-[#252460]/60 mb-4">
            Our Collaborators
          </h3>

          {/* Logo Carousel */}
          <div className="relative">
            <motion.div
              className="flex items-center justify-center gap-12 md:gap-16 flex-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              {partners.map((partner, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-4 md:h-6 w-auto object-contain"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Subtle gradient decoration */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#252460]/5 to-transparent pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={logoLight}
                alt="AUST CDC Logo"
                className="h-10 w-auto"
              />
              <div>
                <h1 className="text-lg font-bold text-[#252460]">AUST CDC</h1>
                <p className="text-xs text-[#252460]/70">Career Development Club</p>
              </div>
            </div>
            <p className="text-sm text-[#252460]/70">
              Empowering students to achieve their career goals through guidance, resources, and networking opportunities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#252460] font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-[#252460] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-[#252460] transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-[#252460] transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-[#252460] transition-colors">
                  Our Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-[#252460] font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-[#252460] transition-colors">
                  Resume Templates
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#252460] transition-colors">
                  Interview Tips
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#252460] transition-colors">
                  Career Guides
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#252460] transition-colors">
                  Job Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#252460] font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-[#252460]" />
                <span className="text-[#252460]/70">Ahsanullah University of Science and Technology, Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-[#252460]" />
                <a href="mailto:cdc@aust.edu" className="hover:text-[#252460] transition-colors">
                  cdc@aust.edu
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-[#252460]" />
                <span className="text-[#252460]/70">+880-1234-567890</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex space-x-3 mt-6">
              <a href="https://www.facebook.com/austcareerdevelopmentclub" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-[#252460]/10 rounded-full flex items-center justify-center hover:bg-[#252460] hover:text-white transition-all duration-300" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="https://www.instagram.com/austcdc/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-[#252460]/10 rounded-full flex items-center justify-center hover:bg-[#252460] hover:text-white transition-all duration-300" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="https://www.linkedin.com/company/austcdc/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-[#252460]/10 rounded-full flex items-center justify-center hover:bg-[#252460] hover:text-white transition-all duration-300" aria-label="LinkedIn">
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#252460]/20 mt-8 pt-8 text-sm text-center">
          <p className="text-[#252460]/70">&copy; {new Date().getFullYear()} AUST Career Development Club. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}