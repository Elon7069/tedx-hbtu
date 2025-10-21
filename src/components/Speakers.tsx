import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { fadeInUp, staggerChildren } from "@/lib/motion";
import { Linkedin, Twitter } from "lucide-react";

const Speakers = () => {
  const speakers = [
    {
      name: "Dr. Sarah Chen",
      title: "AI Researcher & Tech Innovator",
      topic: "The Future of Human-AI Collaboration",
      image: "https://images.unsplash.com/photo-1494790108755-2616c90fad17?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Rajesh Kumar",
      title: "Social Entrepreneur",
      topic: "Building Sustainable Communities",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Prof. Maria Rodriguez",
      title: "Environmental Scientist",
      topic: "Climate Action Through Innovation",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face"
    },
    {
      name: "Coming Soon",
      title: "More Speakers Announced",
      topic: "Stay Tuned for Updates",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=400&fit=crop&crop=center"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-950 to-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white mb-6">Our Speakers</h2>
          <div className="h-1 w-24 bg-red-600 mx-auto mb-6" />
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Meet the visionaries, innovators, and change-makers who will share their transformative ideas at TEDxHBTU.
          </p>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerChildren(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {speakers.map((speaker, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp}
              className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={speaker.image} 
                  alt={speaker.name}
                  loading="lazy"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-gray-300 max-w-xs mx-auto px-6">{speaker.topic}</p>
                    <div className="flex gap-3 justify-center mt-4">
                      <a aria-label="LinkedIn" href="#" className="w-9 h-9 rounded-full bg-white/10 border border-white/20 hover:border-white/40 text-white flex items-center justify-center">
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a aria-label="Twitter" href="#" className="w-9 h-9 rounded-full bg-white/10 border border-white/20 hover:border-white/40 text-white flex items-center justify-center">
                        <Twitter className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1">{speaker.name}</h3>
                <p className="text-red-400 font-medium">{speaker.title}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            className="border-white/30 text-white bg-white/5 hover:bg-white/10 hover:border-white/40 px-8 py-3"
          >
            Apply as Speaker
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Speakers;
