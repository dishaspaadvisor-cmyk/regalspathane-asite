import { FaHome, FaSpa, FaCalendarAlt, FaUser, FaPhone } from "react-icons/fa";

const footerData = {
  locations: [
    {title:"Best Spa In Airoli ",link:"https://kiyoraspa.co.in/"},
    {title:"Best Spa in Mulund",link:"https://www.vivaspamulund.co.in/"},
    {title:"Best Spa in mulund",link:"https://spazonemulund.in/"},
    {title:"Best Spa thane",link:"https://spaempirethane.in/"},
    {title:"best Spa thane",link:"https://royaloakspathane.in/"}


  ],
  links: [
    { id: "about", name: "About", icon: "FaHome" },
    { id: "services", name: "Services", icon: "FaSpa" },
    { id: "view360", name: "360 View", icon: "FaCalendarAlt" },
    { id: "interior", name: "Interior", icon: "FaUser" },
    { id: "contact", name: "Contact", icon: "FaPhone" },
  ],

  services: [
    { title: "Classic Gel Massage", call: "8828833631", whatsapp: "8828833631" },
    { title: "Hot Tub Bath Therapy", call: "8828833631", whatsapp: "8828833631" },
    { title: "Turkish & Moroccan Hammam", call: "8828833631", whatsapp: "8828833631" },
    { title: "Couple Massage", call: "8828833631", whatsapp: "8828833631" },
    { title: "Deep Tissue", call: "8828833631", whatsapp: "8828833631" },
    { title: "Aroma Therapy", call: "8828833631", whatsapp: "8828833631" }
  ],

  contact: {
    phone: "8828833631",
    email: "regalspa.thane@gmail.com",
    address:
      "Shop no 127 01st Floor Shoppe, Dosti Imperia, Ghodbunder Rd, Manpada, Thane West, Thane, Maharashtra 400602",
    time: "10AM - 10PM",
  },
  social: {
    instagram: "#",
    facebook: "#",
    twitter: "#",
    youtube: "#",
    linkedin: "#",
  },
  copyright: "© Spa Villa 2025 | All Rights Reserved",
};

export default footerData;
