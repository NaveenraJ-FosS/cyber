import { Link } from 'wouter';
import { Shield, Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebook, FaTwitter, FaLinkedin, FaYoutube, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">CyberNetworkGate</span>
            </div>
            <p className="text-background/70 text-sm">
              Master IT, Security & Cloud Technologies with expert-led courses.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="footer-about">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="footer-privacy">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-background transition-colors" data-testid="footer-terms">
                  Terms of Service
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-background/70 hover:text-background transition-colors" data-testid="footer-contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Courses</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/course/ccna" className="text-background/70 hover:text-background transition-colors" data-testid="footer-ccna">
                  Cisco CCNA
                </Link>
              </li>
              <li>
                <Link href="/course/palo-alto" className="text-background/70 hover:text-background transition-colors" data-testid="footer-palo-alto">
                  Palo Alto Networks
                </Link>
              </li>
              <li>
                <Link href="/course/fortinet-nse" className="text-background/70 hover:text-background transition-colors" data-testid="footer-fortinet">
                  Fortinet NSE
                </Link>
              </li>
              <li>
                <Link href="/virtual-lab" className="text-background/70 hover:text-background transition-colors" data-testid="footer-virtual-lab">
                  Virtual Lab
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center text-background/70">
                <Mail className="h-4 w-4 mr-2" />
                support@cybernetworkgate.com
              </li>
              <li className="flex items-center text-background/70">
                <Phone className="h-4 w-4 mr-2" />
                +91 98765 43210
              </li>
              <li className="flex items-center text-background/70">
                <MapPin className="h-4 w-4 mr-2" />
                Chennai, Tamil Nadu
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-background/70 text-sm mb-4 md:mb-0">
            © 2024 CyberNetworkGate. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
              data-testid="social-facebook"
            >
              <FaFacebook className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
              data-testid="social-twitter"
            >
              <FaTwitter className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
              data-testid="social-linkedin"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
              data-testid="social-youtube"
            >
              <FaYoutube className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
              data-testid="social-instagram"
            >
              <FaInstagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
