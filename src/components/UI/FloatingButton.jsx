import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const FloatingButton = () => {
  const phoneNumber = "8828833631";
  const whatsappLink = `https://wa.me/91${phoneNumber}?text=Hi! I’d like to inquire about your spa services.`;

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
      {/* Call Button */}
      <a
        href={`tel:+91${phoneNumber}`}
        title="Call Now"
        className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-full bg-secondary text-white shadow-lg hover:scale-110 transition-transform duration-300"
      >
        <FaPhoneAlt size={20} />
      </a>

      {/* WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-full bg-green-500 text-white shadow-lg hover:scale-110 transition-transform duration-300"
      >
        <FaWhatsapp size={22} />
      </a>
    </div>
  );
};

export default FloatingButton;
