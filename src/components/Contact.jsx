import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
} from "react-icons/fa";
import contact from "../Data/contact";
import { Helmet } from 'react-helmet';

// Icon mapping
const iconMap = {
  phone: <FaPhone className="text-xl text-secondary" />,
  email: <FaEnvelope className="text-xl text-secondary" />,
  whatsapp: <FaWhatsapp className="text-xl text-secondary" />,
  location: <FaMapMarkerAlt className="text-xl text-secondary" />,
  clock: <FaClock className="text-xl text-secondary" />,
};

const Contact = () => {
  const contactItems = contact.filter((item) => item.icon !== "map");
  const mapItem = contact.find((item) => item.icon === "map");

  return (
    <>
      <Helmet>
        <title>Contact Regal Spa Thane | Book Your Spa Session</title>
        <meta name="description" content="Contact Regal Spa Thane to book your spa session, ask questions, or get directions. We're here to help you relax and rejuvenate!" />
        <meta property="og:title" content="Contact Regal Spa Thane | Book Your Spa Session" />
        <meta property="og:description" content="Contact Regal Spa Thane to book your spa session, ask questions, or get directions. We're here to help you relax and rejuvenate!" />
        <meta property="og:image" content="/logo.webp" />
        <meta property="og:type" content="website" />
      </Helmet>
      <section
        id="contact"
        className="py-20 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Contact Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Left Side - Contact Info */}
            <div className="space-y-6">
              {contactItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-4 bg-white shadow-xl rounded-2xl p-6 border border-primary/10 hover:border-secondary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-secondary/20 transform hover:scale-105"
                >
                  <div className="text-secondary bg-gradient-to-br from-secondary/10 to-accent/10 p-3 rounded-xl">
                    {iconMap[item.icon]}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-xl text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed mb-3">{item.info}</p>
                    
                    {/* Action Buttons */}
                    {item.icon === "phone" && (
                      <a
                        href={`tel:${item.info}`}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-secondary to-secondary-dark hover:from-secondary-dark hover:to-secondary text-tertiary rounded-full text-sm font-bold transition-all duration-300 shadow-lg hover:shadow-secondary/50 transform hover:scale-105"
                      >
                        <FaPhone size={14} />
                        Call Now
                      </a>
                    )}
                    
                    {item.icon === "email" && (
                      <a
                        href={`mailto:${item.info}`}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-secondary to-secondary-dark hover:from-secondary-dark hover:to-secondary text-tertiary rounded-full text-sm font-bold transition-all duration-300 shadow-lg hover:shadow-secondary/50 transform hover:scale-105"
                      >
                        <FaEnvelope size={14} />
                        Send Email
                      </a>
                    )}
                    
                    {item.icon === "whatsapp" && (
                      <a
                        href={`https://wa.me/${item.info.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent to-accent-dark hover:from-accent-dark hover:to-accent text-tertiary rounded-full text-sm font-bold transition-all duration-300 shadow-lg hover:shadow-accent/50 transform hover:scale-105"
                      >
                        <FaWhatsapp size={14} />
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - Map */}
            <div>
              {mapItem && (
                <div className="w-full h-full bg-white shadow-xl rounded-2xl border-2 border-primary/10 overflow-hidden hover:border-secondary/30 transition-all duration-300">
                  <iframe
                    src={mapItem.info}
                    className="w-full h-full"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
