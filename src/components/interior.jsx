import { useRef } from 'react';
import interior from '../Data/interior'; // Adjust path accordingly
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { Helmet } from 'react-helmet';

const Interior = () => {
  const swiperRef = useRef(null);

  return (
    <>
      <Helmet>
        <title>Regal Spa Thane - Interior | Elegant Spa Ambience</title>
        <meta name="description" content="Explore the elegant and tranquil interior of Regal Spa Thane. Designed for comfort, luxury, and relaxation." />
        <meta property="og:title" content="Regal Spa Thane - Interior | Elegant Spa Ambience" />
        <meta property="og:description" content="Explore the elegant and tranquil interior of Regal Spa Thane. Designed for comfort, luxury, and relaxation." />
        <meta property="og:image" content="/logo.webp" />
        <meta property="og:type" content="website" />
      </Helmet>
      <section id="interior" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Interior Design
              </span>
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Step into a world of refined elegance where every detail has been thoughtfully designed 
              to create the perfect sanctuary for your wellness journey.
            </p>
          </div>

          {/* Image Slider */}
          <Swiper
            modules={[Autoplay]}
            spaceBetween={20}
            slidesPerView={3}
            loop={true}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
            onMouseLeave={() => swiperRef.current?.autoplay?.start()}
          >
            {interior.image.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="relative overflow-hidden rounded-2xl shadow-xl group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-primary/10 hover:border-secondary/30">
                  <img
                    src={img}
                    alt={`Interior ${index + 1}`}
                    className="w-full h-64 object-cover group-hover:brightness-75 transition duration-300"
                  />

                  {/* Overlay buttons on hover */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 bg-gradient-to-br from-primary/90 via-secondary/80 to-accent/90 opacity-0 group-hover:opacity-100 transition duration-300 backdrop-blur-sm">
                    <a
                      href={`tel:+91${interior.phone}`}
                      className="bg-gradient-to-r from-secondary to-secondary-dark hover:from-secondary-dark hover:to-secondary text-tertiary px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold shadow-lg hover:shadow-secondary/50 transition-all duration-300 transform hover:scale-105"
                    >
                      <FaPhoneAlt />
                      Call
                    </a>
                    <a
                      href={`https://wa.me/91${interior.whatsaap}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gradient-to-r from-accent to-accent-dark hover:from-accent-dark hover:to-accent text-tertiary px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold shadow-lg hover:shadow-accent/50 transition-all duration-300 transform hover:scale-105"
                    >
                      <FaWhatsapp />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
};

export default Interior;
