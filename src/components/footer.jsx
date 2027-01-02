import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, Truck } from 'lucide-react';
import { API_URL } from '../services/api';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const [socialLinks, setSocialLinks] = useState({
    instagram_url: '',
    facebook_url: '',
    tiktok_url: '',
    whatsapp_url: '',
  });

  useEffect(() => {
    const fetchSocialLinks = async () => {
      try {
        const response = await fetch(`${API_URL}/admin/settings/public`);
        const data = await response.json();

        if (response.ok && data.settings) {
          setSocialLinks({
            instagram_url: data.settings.instagram_url || '',
            facebook_url: data.settings.facebook_url || '',
            tiktok_url: data.settings.tiktok_url || '',
            whatsapp_url: data.settings.whatsapp_url || '',
          });
        }
      } catch (error) {
        console.error('Error fetching social media links:', error);
      }
    };

    fetchSocialLinks();
  }, []);

  const shopLinks = [
    'New Arrivals',
    'Best Sellers',
    'Gowns',
    'Baggy Jeans',
    'Two Sets',
    'Bum Shorts',
    'Party Dresses',
    'Kids Wear',
    'Wigs',
    'All Products',
  ];

  const helpLinks = [
    { name: 'Refund Policy', path: '/refund' },
    { name: 'Shipping & Delivery', path: '/contactus' },
    { name: 'Track Your Order', path: '/track' },
  ];

  const aboutLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms & Conditions', path: '/terms' },
  ];

  const linkStyle = 'text-sm  transition-colors duration-300 ';

  const cardStyle =
    'rounded-2xl border border-pink-200 bg-violet-50 p-5 shadow-[inset_2px_2px_5px_#d9c5cc,inset_-2px_-2px_5px_#ffffff]';

  return (
    <footer className="w-full bg-gray-200 text-black">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">
        {/* Footer Sections */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Contact Section */}
          <div className={cardStyle}>
            <h2 className="mb-5 text-lg font-semibold text-pink-400 ">
              Contact Us
            </h2>

            <ul className="space-y-4">
              <li>
                <a
                  href="tel:09075000818"
                  className={`${linkStyle} flex items-center gap-2`}
                >
                  <Phone size={16} />
                  09075000818
                </a>
              </li>

              <li>
                <a
                  href={
                    socialLinks.whatsapp_url || 'https://wa.me/2349075000818'
                  }
                  target="_blank"
                  rel="noreferrer"
                  className={`${linkStyle} flex items-center gap-2`}
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </li>

              <li>
                <a
                  href="mailto:flowluxefashion@gmail.com"
                  className={`${linkStyle} flex items-center gap-2`}
                >
                  <Mail size={16} />
                  Email Us
                </a>
              </li>

              <li className="flex items-center gap-2 text-sm ">
                <MapPin size={16} />
                Ibadan, Nigeria
              </li>
            </ul>
          </div>

          {/* Shop Section */}
          <div className={cardStyle}>
            <h2 className="mb-5 text-lg font-semibold text-pink-400">Shop</h2>

            <ul className="space-y-3">
              {shopLinks.map((item) => (
                <li key={item}>
                  <Link to="/shop" className={linkStyle}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Section */}
          <div className={cardStyle}>
            <h2 className="mb-5 text-lg font-semibold text-pink-400">
              Help & Support
            </h2>

            <ul className="space-y-4">
              {helpLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={linkStyle}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Section */}
          <div className={cardStyle}>
            <h2 className="mb-5 text-lg font-semibold text-pink-400">
              About FLOW LUXE
            </h2>

            <ul className="space-y-4">
              {aboutLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={linkStyle}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Free Shipping Section */}
          <div
            className={`${cardStyle} flex flex-col justify-center text-center`}
          >
            <Truck size={32} className="mx-auto mb-4 text-pink-400" />

            <h2 className="text-lg font-bold leading-relaxed ">
              ENJOY FREE SHIPPING
            </h2>

            <p className="mt-2 text-sm leading-6 ">
              Orders above ₦200,000 qualify for free shipping.
            </p>

            <Link
              to="/shop"
              className="mt-5 inline-block rounded-2xl border border-pink-200 bg-violet-50 px-5 py-3 text-sm font-semibold text-pink-400 shadow-[inset_2px_2px_5px_#d9c5cc,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 hover:-translate-y-1 hover:bg-pink-50 hover:text-pink-500 hover:shadow-md active:translate-y-0"
            >
              Start Shopping
            </Link>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="mt-10 text-center">
          <h2 className="mb-5 text-lg font-semibold text-black-400">
            Follow FLOW LUXE and Reach out to us on Social Media
          </h2>

          <div className="flex flex-wrap justify-center gap-6">
            {socialLinks.instagram_url && (
              <a
                href={socialLinks.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-pink-500 transition-colors hover:text-pink-700"
              >
                Instagram
              </a>
            )}

            {socialLinks.facebook_url && (
              <a
                href={socialLinks.facebook_url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-pink-500 transition-colors hover:text-pink-700"
              >
                Facebook
              </a>
            )}

            <a
              href={
                socialLinks.tiktok_url || 'https://www.tiktok.com/@flow_luxe'
              }
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-pink-400 transition-colors hover:text-pink-700"
            >
              TikTok
            </a>

            <a
              href={socialLinks.whatsapp_url || 'https://wa.me/2349075000818'}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-pink-400 transition-colors hover:text-pink-700"
            >
              WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-10 border-t border-pink-200 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-sm ">
              © {currentYear} FLOW LUXE Clothing & Fashion. All rights reserved.
            </p>

            <p className="text-sm ">
              Built by{' '}
              <a
                href="https://www.tiktok.com/@sammieoluwaseyi"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold  transition-colors text-pink-400"
              >
                Akinsamx Digital
              </a>
            </p>
          </div>

          <p className="mt-4 text-center text-sm italic ">
            Your Style. Your Confidence. Your FLOW.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
