import { motion } from "framer-motion";
import { slideInLeft, slideInRight, fadeIn, staggerChildren } from "@/lib/motion";

const About = () => {
  return (
    <section className="relative py-20 bg-gradient-to-b from-black via-gray-950 to-black">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 right-10 w-64 h-64 bg-red-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white mb-6">About TEDxHBTU</h2>
          <div className="h-1 w-24 bg-red-600 mx-auto" />
        </div>
      
        <motion.div 
          className="grid md:grid-cols-2 gap-12 items-center"
          variants={staggerChildren(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div className="space-y-6" variants={slideInLeft}>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white">The Spirit of TEDx</h3>
            <p className="text-lg text-gray-300 leading-relaxed">
              TEDx events are independent TED-like conferences that bring together bright minds to give talks that are idea-focused,
              and on a wide range of subjects, to foster learning, inspiration and wonder — and provoke conversations that matter.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              At TEDxHBTU, we're creating a platform where innovative ideas meet passionate storytelling,
              where students, faculty, and industry leaders converge to share transformative insights.
            </p>
          </motion.div>
        
          <motion.div className="space-y-6" variants={slideInRight}>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white">NSS HBTU Vision</h3>
            <p className="text-lg text-gray-300 leading-relaxed">
              The National Service Scheme (NSS) at HBTU is committed to community service and social development.
              By organizing TEDxHBTU, we're extending our mission to create positive change through the power of ideas.
            </p>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
              <h4 className="text-xl font-semibold text-white mb-2">Event Theme: "Shifting Lenses"</h4>
              <p className="text-gray-300">
                Exploring new perspectives, challenging conventional thinking, and discovering innovative solutions
                to shape our future.
              </p>
            </div>
          </motion.div>
        </motion.div>
      
        <motion.div 
          className="mt-16 grid md:grid-cols-3 gap-8"
          variants={staggerChildren(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {[{
            icon: '💡', title: 'Innovation', desc: 'Groundbreaking ideas that push boundaries and inspire change.'
          },{
            icon: '🤝', title: 'Collaboration', desc: 'Building connections that foster growth and mutual learning.'
          },{
            icon: '🌟', title: 'Impact', desc: 'Creating lasting change that extends beyond the event.'
          }].map((item, i) => (
            <motion.div key={i} className="text-center p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-red-600/50 transition-colors" variants={fadeIn}>
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl" aria-hidden>{item.icon}</span>
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">{item.title}</h4>
              <p className="text-gray-300">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
