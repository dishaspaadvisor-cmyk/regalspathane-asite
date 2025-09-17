import { useEffect, useState } from "react";
import { FaPhoneAlt, FaWhatsapp,FaAddressBook } from "react-icons/fa";
import aboutData from "../Data/About";
import { Helmet } from 'react-helmet';

const About = () => {
  const data = aboutData;
  const images = data.image;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <>
      <Helmet>
        <title>About Regal Spa Thane | Our Story & Philosophy</title>
        <meta name="description" content="Learn about Regal Spa Thane, our story, philosophy, and commitment to providing the best spa and wellness experience in Thane." />
        <meta property="og:title" content="About Regal Spa Thane | Our Story & Philosophy" />
        <meta property="og:description" content="Learn about Regal Spa Thane, our story, philosophy, and commitment to providing the best spa and wellness experience in Thane." />
        <meta property="og:image" content="/logo.webp" />
        <meta property="og:type" content="website" />
      </Helmet>
      <section id="about" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            
            {/* Left Column - Slideshow */}
            <div className="relative">
              <img
                src={images[currentIndex]}
                alt={`${data.imageAlt} ${currentIndex + 1}`}
                className="rounded-3xl w-full h-auto shadow-2xl object-cover transition duration-700 ease-in-out"
              />
              <div className="absolute bottom-4 left-4 bg-white/90 px-4 py-2 rounded-xl shadow-lg text-primary text-sm font-medium">
                {data.imageTitle}
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="bg-white border border-primary/10 rounded-3xl p-8 shadow-xl">
              <h2 className="text-3xl font-extrabold text-primary mb-3">{data.title}</h2>
              <h3 className="text-xl font-semibold text-secondary mb-4">{data.name}</h3>
              <p className="text-bold text-gray-500 text-base leading-relaxed mb-5">
                {data.description}
              </p>
              <p className="text-sm text-text-secondary italic mb-6">
                {data.imageDescription}
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <a
                  href={`tel:${data.phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-secondary to-secondary-dark text-white font-bold rounded-full shadow-lg hover:from-secondary-dark hover:to-secondary transition-all transform hover:scale-105 duration-300"
                >
                  <FaPhoneAlt /> Call
                </a>
                <a
                  href={data.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-accent to-accent-dark text-white font-bold rounded-full shadow-lg hover:from-accent-dark hover:to-accent transition-all transform hover:scale-105 duration-300"
                >
                  <FaWhatsapp /> whatsapp
                </a>
              </div>

              {/* Operating Hours */}
              <div className="bg-gradient-to-r from-secondary/10 to-accent/10 p-4 rounded-xl text-sm text-primary border border-secondary/20">
                <p className="font-semibold mb-1">🕒 Operating Hours</p>
                <p className="text-text-secondary">Monday – Sunday</p>
                <p className="font-semibold text-primary">
                  {data.openTime} – {data.closeTime}
                </p>
              </div>
              <div className="bg-gradient-to-r from-secondary/10 to-accent/10 p-4 rounded-xl text-sm text-primary border border-secondary/20 mt-2">
                <p className="font-semibold text-primary"> <FaAddressBook  className="text-secondary"/> {data.address}</p>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
