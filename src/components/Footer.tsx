import React from 'react';
import { Button } from "@/components/ui/button";
import { 
  Stethoscope, 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin,
  ArrowUp,
  Heart
} from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Doctors", href: "#doctors" },
    { label: "Contact", href: "#contact" }
  ];

  const services = [
    "Emergency Care",
    "Cardiology",
    "Neurology", 
    "Pediatrics",
    "Orthopedics",
    "Laboratory Services"
  ];

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" }
  ];

  return (
    <footer className="bg-gradient-to-r from-blue-600 via-teal-500 to-green-500 text-white">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Hospital Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-white/20 rounded-xl shadow-lg">
                <Stethoscope className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">MediCare</h3>
                <p className="text-sm text-white/80">Excellence in Healthcare</p>
              </div>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              Providing world-class healthcare services with compassion and expertise. 
              Your health is our priority, your comfort is our commitment.
            </p>
            
            {/* Emergency Contact */}
            <div className="p-4 bg-white/10 border border-white/20 rounded-lg mb-6">
              <div className="flex items-center space-x-2 mb-2">
                <Phone className="h-4 w-4 text-yellow-300" />
                <span className="font-semibold text-yellow-300">24/7 Emergency</span>
              </div>
              <p className="text-lg font-bold text-yellow-300">+1 (555) 911-HELP</p>
            </div>

            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 hover:scale-110"
                >
                  <social.icon className="h-5 w-5 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors duration-300 hover:underline"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector(link.href);
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-white/80 hover:text-white cursor-pointer transition-colors duration-300">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Visit Us</p>
                  <p className="text-white/80 text-sm">
                    123 Healthcare Avenue<br />
                    Medical District, City 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Call Us</p>
                  <p className="text-white/80 text-sm">
                    +1 (555) 123-4567<br />
                    Appointments: +1 (555) 234-5678
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Email Us</p>
                  <p className="text-white/80 text-sm">
                    info@medicare.com<br />
                    appointments@medicare.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/30">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-white/80">
              <p>© 2024 MediCare Hospital. All rights reserved.</p>
              <div className="flex items-center space-x-1">
                <span>Made with</span>
                <Heart className="h-4 w-4 text-red-500 fill-current" />
                <span>for better healthcare</span>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex space-x-4 text-sm text-white/80">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Sitemap</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <Button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 p-3 rounded-full shadow-lg bg-white/20 hover:bg-white/30 transition-all duration-300 z-40"
        size="icon"
      >
        <ArrowUp className="h-5 w-5 text-white" />
      </Button>
    </footer>
  );
};

export default Footer;