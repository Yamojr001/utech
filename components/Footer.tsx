import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, MapPin, Lock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-bold mb-4">UTech Hub</div>
            <p className="text-gray-400 text-sm mb-4">
              Empowering the next generation for a future that has already begun. Unlocking hidden talents in children across Nigeria.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/programs" className="hover:text-white">Our Programs</Link></li>
              <li><Link to="/progress" className="hover:text-white">Impact Reports</Link></li>
              <li><Link to="/blog" className="hover:text-white">Latest News</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>Jigawa State, Nigeria</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} />
                <span>info@utechhub.org</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="font-bold">WEB:</span>
                <span>www.utechhub.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Legal */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Support</h3>
            <p className="text-gray-400 text-sm mb-4">
              Join us in building a world where every child has the skills to thrive.
            </p>
            <Link to="/donate" className="inline-block bg-blue-700 hover:bg-blue-600 px-6 py-2 rounded text-sm font-bold transition-colors">
              Donate Today
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} UTech Skills Concept Hub. All rights reserved.</p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <Link to="/admin" className="flex items-center gap-1 hover:text-gray-300">
              <Lock size={12} /> Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
