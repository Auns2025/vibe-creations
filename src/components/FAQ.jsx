
import React, { useState, useId } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';

const faqs = [
  {
    question: 'What services does Vibe Creations Media offer?',
    answer:
      'We provide professional photography, videography, live streaming, and cinematography services for corporate events, weddings, concerts, brands, and special occasions.',
  },
  {
    question: 'Do you provide event coverage across the UAE?',
    answer:
      'We are based in Sharjah Media City, UAE. Contact our team to discuss your event location, coverage requirements, and availability.',
  },
  {
    question: 'Do you offer live streaming services?',
    answer:
      'Yes, we provide professional live streaming services. Our team can discuss your technical requirements, audience, and preferred streaming platforms before your event.',
  },
  {
    question: 'Can I customize my photography or videography package?',
    answer:
      'Contact our team to discuss your event, creative requirements, preferred coverage, and budget so we can recommend a suitable service package.',
  },
  {
    question: 'How long does it take to receive the final photos and videos?',
    answer:
      'Delivery timelines depend on the project scope, event duration, and post-production requirements. Our team can discuss the expected delivery schedule before your project begins.',
  },
  {
    question: 'How can I book your services?',
    answer:
      'You can contact us through our Contact Us section, phone number, or WhatsApp. Share your event details and requirements, and our team will assist you.',
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function FAQ() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const uid = useId();

  const reveal = {
    hidden: {
      y: reduceMotion ? 0 : 40,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: reduceMotion ? 0 : 0.85,
        ease,
      },
    },
  };

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.09,
      },
    },
  };

  return (
    <section
      id="faq"
      aria-labelledby={`${uid}-heading`}
      className="scroll-mt-[110px] bg-white py-[100px] text-[#111] max-[768px]:py-16"
    >
      <div className="mx-auto w-[min(1180px,94%)]">

        <div className="grid grid-cols-[0.85fr_1.15fr] items-start gap-[clamp(40px,6vw,100px)] max-[900px]:grid-cols-1 max-[900px]:gap-10">

          {/* LEFT CONTENT */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >

            {/* Section Label */}
            <div className="mb-6 overflow-hidden">
              <motion.div
                variants={reveal}
                className="flex items-center gap-3"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                  FAQ / COMMON QUESTIONS
                </span>

                <span className="h-[2px] w-10 bg-[#182cc1]" />
              </motion.div>
            </div>

            {/* Heading */}
            <h2
              id={`${uid}-heading`}
              className="text-[clamp(36px,4.5vw,64px)] font-extrabold leading-[1.08] tracking-[-0.045em]"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  variants={reveal}
                  className="block"
                >
                  Frequently
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-1">
                <motion.span
                  variants={reveal}
                  className="block"
                >
                  Asked
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-1">
                <motion.span
                  variants={reveal}
                  className="block text-[#182cc1]"
                >
                  Questions.
                </motion.span>
              </span>
            </h2>

            {/* Description */}
            <motion.p
              variants={reveal}
              className="mt-6 max-w-[400px] text-[15px] leading-[1.8] text-[#666] max-[600px]:mt-4"
            >
              Have questions about our creative media
              services? Find out how we capture, create,
              and deliver unforgettable visual experiences.
            </motion.p>

            {/* Contact Link */}
            <motion.a
              variants={reveal}
              href="#contact"
              className="group mt-8 inline-flex items-center gap-3 rounded-[12px] bg-[#182cc1] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#182cc1]"
            >
              Still have questions?

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </motion.a>
          </motion.div>

          {/* RIGHT ACCORDION */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="border-t border-[#dedede]"
          >
            {faqs.map((faq, index) => {
              const isOpen = active === index;
              const buttonId = `${uid}-button-${index}`;
              const panelId = `${uid}-panel-${index}`;

              return (
                <motion.div
                  key={faq.question}
                  variants={reveal}
                  className="border-b border-[#dedede]"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setActive(isOpen ? -1 : index)
                      }
                      className="group flex w-full items-center gap-4 py-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#182cc1] max-[600px]:py-5"
                    >
                      {/* Question Number */}
                      <span
                        className={`shrink-0 text-xs font-semibold transition-colors duration-300 ${
                          isOpen
                            ? 'text-[#182cc1]'
                            : 'text-[#999]'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      {/* Question */}
                      <span
                        className={`flex-1 text-[17px] font-semibold leading-[1.5] tracking-[-0.02em] transition-colors duration-300 max-[600px]:text-[15px] ${
                          isOpen
                            ? 'text-[#182cc1]'
                            : 'text-[#111] group-hover:text-[#182cc1]'
                        }`}
                      >
                        {faq.question}
                      </span>

                      {/* Plus / Minus Button */}
                      <span
                        className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                          isOpen
                            ? 'bg-[#182cc1] text-white'
                            : 'bg-[#f3f3f3] text-[#111] group-hover:bg-[#182cc1] group-hover:text-white'
                        }`}
                      >
                        <motion.span
                          initial={false}
                          animate={{
                            rotate: reduceMotion
                              ? 0
                              : isOpen
                                ? 180
                                : 0,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.35,
                            ease,
                          }}
                        >
                          {isOpen ? (
                            <Minus size={18} strokeWidth={1.8} />
                          ) : (
                            <Plus size={18} strokeWidth={1.8} />
                          )}
                        </motion.span>
                      </span>
                    </button>
                  </h3>

                  {/* Animated Answer */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                  >
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: 'auto',
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.4,
                            ease,
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pl-8 pr-12 text-[15px] leading-[1.85] text-[#666] max-[600px]:pl-7 max-[600px]:pr-3 max-[600px]:text-sm">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
