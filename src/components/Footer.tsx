import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import { FaTiktok } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-luxury-black border-t border-gold/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-bold gold-text-gradient mb-4">
              Gull Patiyala 
            </h3>
            <p className="text-cream/70 text-sm leading-relaxed mb-6">
              Crafting timeless elegance since 1985. We bring you the finest collection of gold, diamond, and silver jewellery, handcrafted with love and precision.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/g.p.jeweller?igsh=MW4xMHZqYzBsa2x2Nw=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury-black transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/share/1QnvoyTMsW/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury-black transition-all duration-300"
              >

                <Facebook size={18} />
              </a>

              <a
                 href="https://www.tiktok.com/@g.patiyala.jeweller?_r=1&_t=ZS-93zhL8X9tVh"  
                 target="_blank"
                 rel="noopener noreferrer"
                 className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury-black transition-all duration-300"
                >
                  <FaTiktok size={18} />
              </a>
              <a
                 href="https://www.tiktok.com/@z.patiyala.jeweller?_r=1&_t=ZS-93zhN1KYIpU"  
                 target="_blank"
                 rel="noopener noreferrer"
                 className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury-black transition-all duration-300"
                >
                  <FaTiktok size={18} />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-gold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Gold Jewellery', 'Silver Jewellery', 'Diamond Jewellery', 'Gold Rates', 'About Us'].map(link => (
                <li key={link}>
                  <Link
                    to={`/${link.toLowerCase().replace(' ', '-')}`}
                    className="text-cream/70 text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-gold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-cream/70 text-sm">+92 334 5371671 <br></br>+92 334 9600999</p>
                  {/* <p className="text-cream/70 text-sm">+92 42 35761234</p> */}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-gold mt-0.5 flex-shrink-0" />
                <p className="text-cream/70 text-sm">gpatiyalajeweller@gmail.com</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold mt-0.5 flex-shrink-0" />
                <p className="text-cream/70 text-sm">
                 no 3, khan akbar town . Patiyala street, Zia masjid, 
                 main bazar Street 3,
                  Professors' Colony Nawaz, Islamabad, 46000, Pakistan<br />
                  Islamabad, Pakistan
                </p>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-gold mb-6">Business Hours</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-gold flex-shrink-0" />
                <div>
                  <p className="text-cream text-sm font-medium">Monday - Sunday</p>
                  <p className="text-cream/70 text-sm">09:00 AM - 09:00 PM</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-gold flex-shrink-0" />
                <div>
                  <p className="text-cream text-sm font-medium">Friday</p>
                  <p className="text-cream/70 text-sm">Closed</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gold/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/50 text-sm">
            © 2026 Gull Patiyala . All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-cream/50 text-sm hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-cream/50 text-sm hover:text-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
