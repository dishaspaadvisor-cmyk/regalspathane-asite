import { FaPhone, FaWhatsapp, FaClock, FaStar } from 'react-icons/fa';

const ServiceCard = ({ service }) => {
  const hasBackgroundImage = service.backgroundImage?.trim();

  return (
    <div className="relative overflow-hidden rounded-3xl shadow-2xl group transition-all duration-500 transform hover:-translate-y-2 hover:shadow-3xl bg-white border border-primary/10 hover:border-secondary/30">

      {/* Hover Background Image Layer */}
      {hasBackgroundImage && (
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
          style={{
            backgroundImage: `url(${service.backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>
      )}

      {/* Main Card Content (z-10 so it stays above background) */}
      <div className="relative z-10 flex flex-col h-full">

        {/* Image Container */}
        <div className="relative overflow-hidden h-64 md:h-56 lg:h-64 xl:h-72">
          <img
            src={service.thumbnail}
            alt={service.title}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

          {/* Floating Badge */}
          <div className="absolute top-4 right-4 bg-gradient-to-r from-secondary to-secondary-dark text-tertiary px-3 py-1 rounded-full text-xs font-bold shadow-lg transform -translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <FaStar className="inline mr-1" />
            Premium
          </div>
        </div>

        {/* Hover Overlay Buttons (no color gradient, just subtle dark overlay for contrast) */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 px-4 text-center">
          <a
            href={`tel:+91${service.call}`}
            className="bg-gradient-to-r from-secondary to-secondary-dark hover:from-secondary-dark hover:to-secondary text-tertiary px-5 py-2 md:px-6 md:py-3 rounded-full flex items-center gap-2 text-sm md:text-base font-bold shadow-2xl hover:shadow-secondary/50 transition-all duration-300 transform hover:scale-105 border-2 border-tertiary/30 hover:border-tertiary"
          >
            <FaPhone size={16} />
            Call Now
          </a>
          <a
            href={service.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-accent to-accent-dark hover:from-accent-dark hover:to-accent text-tertiary px-5 py-2 md:px-6 md:py-3 rounded-full flex items-center gap-2 text-sm md:text-base font-bold shadow-2xl hover:shadow-accent/50 transition-all duration-300 transform hover:scale-105 border-2 border-tertiary/30 hover:border-tertiary"
          >
            <FaWhatsapp size={16} />
            WhatsApp
          </a>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 md:p-6 bg-white flex flex-col justify-between flex-1">
          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors duration-300">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-text-secondary text-sm sm:text-base mb-3 leading-relaxed">
            {service.description}
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-2 mb-3">
            {service.features?.map((feature, index) => (
              <span
                key={index}
                className="bg-gradient-to-r from-secondary/10 to-accent/10 text-primary px-3 py-1 rounded-full text-xs font-semibold border border-secondary/20 hover:border-secondary/40 transition-all duration-300 hover:bg-gradient-to-r hover:from-secondary/20 hover:to-accent/20"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* Duration */}
          <div className="flex items-center gap-2 text-sm text-text-secondary bg-gradient-to-r from-secondary/10 to-accent/10 p-3 rounded-xl border border-secondary/20">
            <FaClock className="text-secondary" />
            <span>
              Duration:{" "}
              <span className="font-bold text-primary">{service.duration1}</span> /{" "}
              <span className="font-bold text-primary">{service.duration2}</span>
            </span>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
        <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
      </div>
    </div>
  );
};

export default ServiceCard;
