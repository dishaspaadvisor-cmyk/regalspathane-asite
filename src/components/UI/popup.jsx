import { useState } from "react";
import { FaPhoneAlt, FaWhatsapp, FaTimes, FaUser } from "react-icons/fa";

const popupdata = {
  title: "Regal Spa Thane",
  offerText: "20% Discount Limited Time Offer – Book Now & Save!",
  phone: "+91 9876543210",
  whatsapp: "https://wa.me/919876543210",
  openTime: "10:00 AM",
  closeTime: "11:00 PM",
};

const Popup = () => {
  const [isOpen, setIsOpen] = useState(true); // Default open for preview

  const closeModal = () => setIsOpen(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center p-4 mb-10">
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6 animate-slide-up">
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute top-3 right-4 text-gray-500 hover:text-black transition"
          aria-label="Close"
        >
          <FaTimes size={18} />
        </button>

        {/* Spa Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center text-3xl shadow-md">
            <FaUser className="text-secondary" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-center text-2xl font-extrabold text-primary mb-1">
          {popupdata.title}
        </h2>

        {/* Offer Text */}
        <p className="text-center text-sm text-secondary font-medium mb-2">
          {popupdata.offerText}
        </p>

        {/* Info */}
        <p className="text-center text-xs text-gray-500 mb-4">
          Book your spa session instantly with just a tap.
        </p>

        {/* Call Now Button */}
        <a
          href={`tel:${popupdata.phone.replace(/\s/g, "")}`}
          className="block w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-full py-3 text-center font-semibold shadow hover:shadow-lg transition mb-3"
        >
          <div className="flex items-center justify-center gap-2">
            <FaPhoneAlt size={16} />
            Call Now
          </div>
        </a>

        {/* WhatsApp Button */}
        <a
          href={popupdata.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-gradient-to-r from-emerald-400 to-emerald-600 hover:from-emerald-500 hover:to-emerald-700 text-white rounded-full py-3 text-center font-semibold shadow hover:shadow-lg transition"
        >
          <div className="flex items-center justify-center gap-2">
            <FaWhatsapp size={18} />
            WhatsApp Now
          </div>
        </a>

        {/* Operating Hours */}
        <div className="mt-5 bg-gray-100 p-4 rounded-xl text-center shadow-inner text-sm text-gray-700">
          <p className="font-semibold mb-1">🕒 Open Daily</p>
          <p>
            {popupdata.openTime} - {popupdata.closeTime}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Popup;
