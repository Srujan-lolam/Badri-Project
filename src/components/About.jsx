import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section id="about" className="section-padding bg-dark-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Image side */}
          <motion.div variants={imageVariants} className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop"
                alt="Modern architectural design by Badri"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />

              {/* Floating badge */}
              <motion.div
                className="absolute bottom-6 left-6 bg-primary-500 text-dark-950 px-6 py-3 rounded-lg font-bold text-lg shadow-glow-md"
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                10+ Years Experience
              </motion.div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-4 border-primary-500/30 rounded-2xl -z-10" />
          </motion.div>

          {/* Content side */}
          <motion.div variants={containerVariants} className="space-y-6">
            <motion.div variants={itemVariants}>
              <span className="inline-block px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-400 text-sm font-medium mb-4">
                About Avakya
              </span>
              <h2 className="section-title">
                Crafting Spaces That Inspire Living
              </h2>
            </motion.div>

            <motion.p variants={itemVariants} className="text-lg text-dark-300 leading-relaxed">
              Led by <span className="text-primary-500 font-semibold">Badri</span>,
              Avakya.in is dedicated to creating modern residential architecture that
              seamlessly blends form, function, and sustainability. Every project is
              an opportunity to transform dreams into tangible, beautiful spaces.
            </motion.p>

            <motion.p variants={itemVariants} className="text-lg text-dark-300 leading-relaxed">
              With over a decade of experience in architectural design and 3D visualization,
              we specialize in bringing your vision to life through photorealistic renderings
              and meticulous planning. Our approach prioritizes your lifestyle, budget, and
              the unique character of each site.
            </motion.p>

            <motion.div variants={itemVariants} className="space-y-4 pt-4">
              {[
                {
                  title: 'Design Philosophy',
                  description: 'Merging timeless aesthetics with contemporary functionality',
                },
                {
                  title: 'Client-Centric',
                  description: 'Your vision guides every decision, from concept to completion',
                },
                {
                  title: 'Quality First',
                  description: 'Uncompromising attention to detail in every drawing and render',
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={itemVariants}
                  className="flex items-start space-x-4 p-4 bg-dark-800/50 rounded-lg border border-dark-700 hover:border-primary-500/50 transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-primary-500"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-dark-100 font-semibold mb-1">{item.title}</h4>
                    <p className="text-dark-400 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="pt-4">
              <a
                href="#projects"
                className="inline-flex items-center text-primary-500 hover:text-primary-400 font-semibold group transition-colors duration-200"
              >
                Explore Our Work
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform duration-200"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
