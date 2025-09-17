import { useState } from 'react';
import { 
  FaHome, 
  FaSpa, 
  FaCalendarAlt, 
  FaPhone, 
  FaUser,
  FaBars,
  FaTimes,
  FaCrown
} from 'react-icons/fa';
import { Helmet } from 'react-helmet';

// Header navigation links
const headerLinks = [
  {id:'about', name: 'About', icon: <FaHome />},
  { id: 'services', name: 'Services', icon: <FaSpa /> },
  { id: 'View360', name: '360 View', icon: <FaCalendarAlt /> },
  { id: 'interior', name: 'Interior', icon: <FaUser /> },
  { id: 'contact', name: 'Contact', icon: <FaPhone /> }
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <Helmet>
        <title>Regal Spa Thane | Luxury Spa & Wellness Center</title>
        <meta name="description" content="Experience luxury and relaxation at Regal Spa Thane. Our wellness center offers premium spa services, therapies, and treatments for your mind and body." />
        <meta name="keywords" content="spa, wellness, thane, regal spa, massage, relaxation, therapies" />
        <meta property="og:title" content="Regal Spa Thane | Luxury Spa & Wellness Center" />
        <meta property="og:description" content="Experience luxury and relaxation at Regal Spa Thane. Our wellness center offers premium spa services, therapies, and treatments for your mind and body." />
        <meta property="og:image" content="/logo.webp" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Regal Spa Thane | Luxury Spa & Wellness Center" />
        <meta name="twitter:description" content="Experience luxury and relaxation at Regal Spa Thane. Our wellness center offers premium spa services, therapies, and treatments for your mind and body." />
        <meta name="twitter:image" content="/logo.webp" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Spa",
              "name": "Regal Spa Thane",
              "image": "https://yourdomain.com/logo.webp",
              "@id": "https://yourdomain.com/",
              "url": "https://yourdomain.com/",
              "telephone": "+91-8828833631",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Main Street",
                "addressLocality": "Thane",
                "addressRegion": "MH",
                "postalCode": "400601",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 19.2183,
                "longitude": 72.9781
              },
              "openingHoursSpecification": [{
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "10:00",
                "closes": "22:00"
              }],
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-8828833631",
                "contactType": "customer service",
                "areaServed": "IN"
              }
            }
          `}
        </script>
      </Helmet>
      <header className="max-auto max-w-full bg-black text-white shadow-2xl sticky top-0 z-50 backdrop-blur-md border-b border-gray-800">

        <div className="relative container mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-16 sm:h-18 lg:h-20">
            
            <div className="flex items-center space-x-2 sm:space-x-3 group cursor-pointer">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-secondary to-accent rounded-lg sm:rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              </div>
              <div className="text-lg sm:text-xl lg:text-2xl font-bold">
                <img src="/logo.webp" height={200} width={250} alt="regal_spa_thane_logos" className="filter brightness-0 invert" />
              </div>
            </div>

            {/* Navigation Links - Desktop & Tablet */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {headerLinks.map((link, index) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="relative flex items-center space-x-2 px-4 xl:px-5 py-3 rounded-xl font-medium transition-all duration-300 group hover:bg-secondary/20 hover:shadow-lg hover:shadow-secondary/20 border border-transparent hover:border-secondary/30"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary/0 via-accent/0 to-secondary/0 group-hover:from-secondary/10 group-hover:via-accent/10 group-hover:to-secondary/10 rounded-xl transition-all duration-300"></div>
                  <span className="relative text-lg lg:text-xl group-hover:scale-110 group-hover:text-secondary transition-all duration-300">
                    {link.icon}
                  </span>
                  <span className="relative text-sm lg:text-base group-hover:text-secondary transition-colors duration-300 whitespace-nowrap font-medium">
                    {link.name}
                  </span>
                </a>
              ))}
            </nav>

            {/* Tablet Navigation - Icons Only */}
            <nav className="hidden md:flex lg:hidden items-center space-x-1">
              {headerLinks.map((link, index) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="relative flex items-center justify-center w-12 h-12 rounded-xl font-medium transition-all duration-300 group hover:bg-secondary/20 hover:shadow-lg hover:shadow-secondary/20 border border-transparent hover:border-secondary/30"
                  style={{ animationDelay: `${index * 100}ms` }}
                  title={link.name}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary/0 via-accent/0 to-secondary/0 group-hover:from-secondary/10 group-hover:via-accent/10 group-hover:to-secondary/10 rounded-xl transition-all duration-300"></div>
                  <span className="relative text-xl group-hover:scale-110 group-hover:text-secondary transition-all duration-300">
                    {link.icon}
                  </span>
                </a>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden relative p-3 sm:p-4 rounded-xl hover:bg-secondary/20 transition-all duration-300 group border border-transparent hover:border-secondary/30"
              aria-label="Toggle menu"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-secondary/0 to-accent/0 group-hover:from-secondary/20 group-hover:to-accent/20 rounded-xl transition-all duration-300"></div>
              <div className="relative">
                {isMenuOpen ? (
                  <FaTimes className="w-6 h-6 sm:w-7 sm:h-7 group-hover:scale-110 transition-transform duration-300 text-white" />
                ) : (
                  <FaBars className="w-6 h-6 sm:w-7 sm:h-7 group-hover:scale-110 transition-transform duration-300 text-white" />
                )}
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden transition-all duration-500 ease-in-out overflow-hidden ${
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <div className="py-4 sm:py-5 border-t border-gray-800 bg-black/95 backdrop-blur-md rounded-b-2xl">
              <nav className="flex flex-col space-y-2">
                {headerLinks.map((link, index) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`relative flex items-center space-x-4 px-4 sm:px-5 py-3 sm:py-4 rounded-xl font-medium transition-all duration-300 hover:bg-secondary/20 hover:shadow-lg hover:shadow-secondary/20 border border-transparent hover:border-secondary/30 transform ${
                      isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                    } active:bg-secondary/30 touch-manipulation`}
                    style={{ 
                      transitionDelay: isMenuOpen ? `${index * 100}ms` : '0ms' 
                    }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-secondary/0 to-accent/0 hover:from-secondary/10 hover:to-accent/10 rounded-xl transition-all duration-300"></div>
                    <span className="relative text-xl sm:text-2xl text-white hover:text-secondary hover:scale-110 transition-all duration-300">
                      {link.icon}
                    </span>
                    <span className="relative text-base sm:text-lg hover:text-secondary transition-colors duration-300 font-medium">
                      {link.name}
                    </span>
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div 
            className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-[-1]"
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </header>
    </>
  );
};

export default Header;