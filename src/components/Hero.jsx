import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    "uploads/heroImages/1.png",
    "uploads/heroImages/2.png",
    "uploads/heroImages/3.png",
    "uploads/heroImages/4.png",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleCallClick = () => {
    window.location.href = 'tel:+918828833631';
  };

  const handleWhatsAppClick = () => {
    window.open(
      'https://wa.me/918828833631?text=Hello! I would like to book a spa session.',
      '_blank'
    );
  };

  return (
    <>
      <Helmet>
        <title>Regal Spa Thane - Home | Luxury Spa Experience</title>
        <meta name="description" content="Welcome to Regal Spa Thane. Discover our luxury spa treatments, relaxing therapies, and wellness packages for a rejuvenating experience." />
        <meta property="og:title" content="Regal Spa Thane - Home | Luxury Spa Experience" />
        <meta property="og:description" content="Welcome to Regal Spa Thane. Discover our luxury spa treatments, relaxing therapies, and wellness packages for a rejuvenating experience." />
        <meta property="og:image" content="/logo.webp" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="relative h-screen w-full overflow-hidden">
        {/* Background Image with dark overlay */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
            style={{ backgroundImage: `url(${heroImages[currentImageIndex]})` }}
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 flex items-center justify-center h-full px-4 md:px-6">
          <div className="text-center max-w-5xl mx-auto bg-white/10 backdrop-blur-md p-6 md:p-10 rounded-3xl">

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6 animate-fade-in-up">
              <span className="bg-gradient-to-r from-tertiary via-secondary to-tertiary bg-clip-text text-transparent">
                Welcome to
              </span>
              <br />
              <span className="bg-gradient-to-r from-secondary via-tertiary to-accent bg-clip-text text-transparent">
                Regal Spa Thane
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-white/90 mb-4 animate-fade-in-up animation-delay-200">
              Experience luxury and tranquility in our world-class spa
            </p>

            {/* Description */}
            <p className="text-md sm:text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-400">
              Indulge in premium spa treatments, relax in our serene environment,
              and rejuvenate your mind, body, and soul with our expert therapists.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-600">
              <button
                onClick={handleCallClick}
                className="px-8 py-4 sm:px-10 sm:py-5 bg-secondary text-white font-semibold rounded-full text-lg sm:text-xl hover:bg-secondary-dark transition-all duration-300"
              >
                📞 Call Now
              </button>

              <button
                onClick={handleWhatsAppClick}
                className="px-8 py-4 sm:px-10 sm:py-5 bg-accent text-white font-semibold rounded-full text-lg sm:text-xl hover:bg-accent-dark transition-all duration-300"
              >
                💬 WhatsApp
              </button>
            </div>

            {/* Tagline */}
            <div className="mt-10 text-white/80 text-sm sm:text-base animate-fade-in-up animation-delay-800 bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 inline-block">
              ✨ Premium Spa Treatments • 🌿 Natural Ingredients • 💆‍♀️ Expert Therapists
            </div>
          </div>
        </div>

        {/* Floating Emojis */}
        <div className="absolute top-20 left-5 text-4xl animate-float opacity-30 text-secondary">✨</div>
        <div className="absolute top-32 right-10 text-3xl animate-pulse opacity-40 text-secondary">🌸</div>
        <div className="absolute bottom-36 left-10 text-3xl animate-float opacity-35 text-accent">🌿</div>
        <div className="absolute bottom-20 right-5 text-4xl animate-pulse opacity-30 text-secondary">💎</div>

        {/* Soft Glowing Circles */}
        <div className="absolute top-1/4 left-0 w-32 h-32 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-40 h-40 bg-gradient-to-tl from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse" />
      </div>
    </>
  );
};

export default Hero;
