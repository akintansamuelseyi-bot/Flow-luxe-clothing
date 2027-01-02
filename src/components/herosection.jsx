import { motion, useReducedMotion } from 'framer-motion';
import flow from '../assets/flow.jpg';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="w-full overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="relative min-h-175 overflow-hidden">
          {/* Hero Text */}
          <div className="relative z-30 flex min-h-175 flex-col justify-center pb-95 pt-16 sm:pb-105 md:justify-center md:pb-20 md:pt-0">
            <div className="max-w-3xl">
              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.1 }}
                className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-gray-700 sm:text-base"
              >
                Welcome to FLOW LUXE
              </motion.p>

              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.25 }}
                className="leading-7 tracking-[-0.04em] text-gray-900 text-[26px] sm:text-[30px] md:text-[62px] md:leading-14"
              >
                Your Style. <br />
                <span className="text-pink-500">
                  <span className="font-runethia">Y</span>our Confidence.
                </span>
                <br />
                Your <span className="font-runethia">FL</span>OW.
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.4 }}
                className="mt-6 max-w-xl text-sm leading-5 text-gray-700 sm:text-base md:text-lg"
              >
                Where modern{' '}
                <span className="text-pink-500">
                  fashion meets effortless femininity.
                </span>{' '}
                Discover elegant pieces designed to make you feel confident,
                beautiful, and uniquely you.
              </motion.p>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.55 }}
                className="flex flex-wrap gap-4 sm:gap-6"
              >
                <motion.div
                  whileHover={shouldReduceMotion ? {} : { y: -3 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                >
                  <Link
                    to="/shop"
                    className="mt-7 mb-10 inline-block rounded-b-md bg-white px-4 py-2 text-sm font-medium uppercase shadow-[inset_2px_2px_5px_#d9c5cc,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 hover:bg-gray-100 sm:px-5 sm:py-3"
                  >
                    Shop Now
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={shouldReduceMotion ? {} : { y: -3 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                >
                  <Link
                    to="/shop"
                    className="mt-7 mb-10 inline-block rounded-b-md bg-white px-4 py-2 text-sm font-medium uppercase shadow-[inset_2px_2px_5px_#d9c5cc,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 hover:bg-gray-100 sm:px-5 sm:py-3"
                  >
                    New Arrivals
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Fashion Image */}
          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : 35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1.1,
              delay: shouldReduceMotion ? 0 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute bottom-1 z-20 flex h-[55%] w-[90%] md:right-10 md:h-full md:w-[58%] md:items-end md:justify-end sm:right-5 sm:h-[60%] sm:w-[75%]"
          >
            <img
              src={flow}
              alt="FLOW LUXE fashion"
              className="mt-9 h-full w-auto max-w-none object-contain object-bottom"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
