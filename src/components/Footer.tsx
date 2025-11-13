import React from 'react';
import { Compass, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Compass className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">Career Compass</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Your trusted partner in navigating the journey from education to career success. 
              We provide personalized guidance to help you make informed decisions about your future.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-gray-300">
                <Mail className="h-4 w-4" />
                <span>info@careercompass.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/assessment" className="text-gray-300 hover:text-white">Take Assessment</a></li>
              <li><a href="/colleges" className="text-gray-300 hover:text-white">Find Colleges</a></li>
              <li><a href="/careers" className="text-gray-300 hover:text-white">Career Guidance</a></li>
              <li><a href="/resources" className="text-gray-300 hover:text-white">Learning Resources</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white">Help Center</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Contact Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2025 Career Compass. All rights reserved. Built with ❤️ for students and professionals.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;