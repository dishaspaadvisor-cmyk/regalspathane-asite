import { useState } from 'react';
import { FaChevronDown, FaChevronUp, FaQuestionCircle, FaCheck } from 'react-icons/fa';
import faqdata from '../Data/faqdata';
import { Helmet } from 'react-helmet';

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <>
      <Helmet>
        <title>Regal Spa Thane - FAQ | Frequently Asked Questions</title>
        <meta name="description" content="Find answers to frequently asked questions about Regal Spa Thane, our services, booking process, and more." />
        <meta property="og:title" content="Regal Spa Thane - FAQ | Frequently Asked Questions" />
        <meta property="og:description" content="Find answers to frequently asked questions about Regal Spa Thane, our services, booking process, and more." />
        <meta property="og:image" content="/logo.webp" />
        <meta property="og:type" content="website" />
      </Helmet>
      <section id="faq" className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Section Heading */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Frequently Asked Questions
              </span>
            </h2>
            <p className="text-lg text-text-secondary">
              Get answers to the most common questions about our spa services and your experience.
            </p>
          </div>

          {/* Accordion */}
          <div className="space-y-4">
            {faqdata.map((item, index) => (
              <div
                key={index}
                className="border border-primary/10 rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:border-secondary/30"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-5 text-left group"
                >
                  <div className="flex items-center gap-3 text-lg font-semibold text-text-primary group-hover:text-secondary transition-colors duration-300">
                    <FaQuestionCircle className="text-secondary" />
                    {item.question}
                  </div>
                  <div>
                    {activeIndex === index ? (
                      <FaChevronUp className="text-secondary transition-transform duration-300" />
                    ) : (
                      <FaChevronDown className="text-secondary transition-transform duration-300" />
                    )}
                  </div>
                </button>

                {activeIndex === index && (
                  <div className="px-5 pb-5 pt-0 text-text-secondary">
                    <ul className="space-y-2">
                      {item.answer.map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-base">
                          <FaCheck className="text-accent mt-1" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Faq;
