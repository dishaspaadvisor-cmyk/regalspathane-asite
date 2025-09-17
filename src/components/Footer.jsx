import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
  FaHome,
  FaSpa,
  FaCalendarAlt,
  FaUser,
  FaPhone,
  FaChevronDown,
  FaChevronUp,

} from "react-icons/fa";
import { useState } from "react";

import footerData from "../Data/footer";

const Footer = () => {
  const { locations, links, services, contact, social, copyright } = footerData;
  const [expandedServices, setExpandedServices] = useState({});

  // Icon mapping object
  const iconMap = {
    FaHome,
    FaSpa,
    FaCalendarAlt,
    FaUser,
    FaPhone,
  };

  const toggleService = (serviceId) => {
    setExpandedServices(prev => ({
      ...prev,
      [serviceId]: !prev[serviceId]
    }));
  };

  return (
    <footer className="bg-black text-white pt-14 pb-6">
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
    
    {/* Company & Locations */}
<div className="text-center sm:text-left">
  <h2 className="text-xl sm:text-2xl font-bold mb-4 text-secondary">
    Other Spa
  </h2>
  <ul className="space-y-2 text-sm leading-relaxed">
    {locations.map((link, index) => (
      <li key={index}>
        <a
          href={link.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center sm:justify-start gap-2 hover:text-secondary transition-colors duration-300 group"
        >
          <FaSpa className="group-hover:scale-110 transition-transform duration-300" />
          {link.title}
        </a>
      </li>
    ))}
  </ul>
</div>


        {/* Useful Links with Icons */}
        <div className="text-center sm:text-left">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-secondary">Useful Links</h2>
          <ul className="space-y-3 text-sm">
            {links.map((link, index) => {
              const Icon = iconMap[link.icon];
              return (
                <li key={index}>
                  <a href={`#${link.id}`} className="flex items-center justify-center sm:justify-start gap-2 hover:text-secondary transition-colors duration-300 group">
                    <Icon className="group-hover:scale-110 transition-transform duration-300" />
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Services with Call & WhatsApp */}
        <div className="text-center sm:text-left">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-secondary">Services</h2>
          <ul className="space-y-3 text-sm">
            {services.map((service, index) => (
              <li
                key={index}
                className="border-b border-gray-700 pb-3 flex flex-col gap-2 hover:bg-gray-900/50 p-2 rounded-lg transition-all duration-300"
              >
                <button
                  onClick={() => toggleService(index)}
                  className="flex items-center justify-between w-full text-left group"
                >
                  <span className="font-medium text-white group-hover:text-secondary transition-colors duration-300">
                    {service.title}
                  </span>
                  {expandedServices[index] ? (
                    <FaChevronUp className="text-secondary transition-transform duration-300" />
                  ) : (
                    <FaChevronDown className="text-secondary transition-transform duration-300" />
                  )}
                </button>
                
                {/* Expandable Action Buttons */}
                <div className={`overflow-hidden transition-all duration-300 ${
                  expandedServices[index] ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    <a
                      href={`tel:${service.call}`}
                      className="flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-secondary to-secondary-dark hover:from-secondary-dark hover:to-secondary text-white rounded-full text-xs font-bold transition-all duration-300 shadow-lg hover:shadow-secondary/50 transform hover:scale-105"
                    >
                      <FaPhoneAlt size={12} /> Call
                    </a>
                    <a
                      href={`https://wa.me/${service.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-accent to-accent-dark hover:from-accent-dark hover:to-accent text-white rounded-full text-xs font-bold transition-all duration-300 shadow-lg hover:shadow-accent/50 transform hover:scale-105"
                    >
                      <FaWhatsapp size={12} /> WhatsApp
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="text-center sm:text-left">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-secondary">Contact</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center justify-center sm:justify-start gap-2 hover:text-secondary transition-colors duration-300">
              <FaPhoneAlt className="text-secondary" />
              <a href={`tel:${contact.phone}`} className="hover:underline">
                {contact.phone}
              </a>
            </li>
            <li className="flex items-center justify-center sm:justify-start gap-2 hover:text-secondary transition-colors duration-300">
              <FaEnvelope className="text-secondary" />
              <a href={`mailto:${contact.email}`} className="hover:underline">
                {contact.email}
              </a>
            </li>
            <li className="flex items-start justify-center sm:justify-start gap-2 hover:text-secondary transition-colors duration-300">
              <FaMapMarkerAlt className="text-secondary mt-1" />
              <span className="text-xs sm:text-sm">{contact.address}</span>
            </li>
            <li className="flex items-center justify-center sm:justify-start gap-2 hover:text-secondary transition-colors duration-300">
              <FaClock className="text-secondary" />
              <span>{contact.time}</span>
            </li>
          </ul>

          {/* Social Icons */}
          <div className="flex justify-center sm:justify-start gap-4 mt-5 text-lg sm:text-xl">
            <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors duration-300 hover:scale-110 transform">
              <FaInstagram />
            </a>
            <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors duration-300 hover:scale-110 transform">
              <FaFacebookF />
            </a>
            <a href={social.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors duration-300 hover:scale-110 transform">
              <FaTwitter />
            </a>
            <a href={social.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors duration-300 hover:scale-110 transform">
              <FaYoutube />
            </a>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors duration-300 hover:scale-110 transform">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-xs sm:text-sm text-gray-400">
        {copyright}
      </div>
    </footer>
  );
};

export default Footer;
