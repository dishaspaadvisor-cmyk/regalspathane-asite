import services from '../Data/services.js';
import ServiceCard from './serviceCard'
import { Helmet } from 'react-helmet';

const Services = () => {
  return (
    <>
      <Helmet>
        <title>Regal Spa Thane - Services | Spa Treatments & Wellness</title>
        <meta name="description" content="Explore our premium spa services at Regal Spa Thane, including massages, therapies, and wellness treatments for relaxation and rejuvenation." />
        <meta property="og:title" content="Regal Spa Thane - Services | Spa Treatments & Wellness" />
        <meta property="og:description" content="Explore our premium spa services at Regal Spa Thane, including massages, therapies, and wellness treatments for relaxation and rejuvenation." />
        <meta property="og:image" content="/logo.webp" />
        <meta property="og:type" content="website" />
      </Helmet>
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Our Premium Services in Regal Spa thane
              </span>
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Discover our range of luxurious spa treatments designed to rejuvenate your mind, body, and soul. 
              Each service is crafted with care to provide you with the ultimate relaxation experience.
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
