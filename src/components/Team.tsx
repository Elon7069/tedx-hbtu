import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { fadeInUp, staggerChildren } from "@/lib/motion";
import { Linkedin, Instagram, Twitter } from "lucide-react";

const Team = () => {
  const teamMembers = [
    {
      name: "Aditya Sharma",
      role: "Event Coordinator",
      department: "NSS President",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=600&fit=crop&crop=face"
    },
    {
      name: "Priya Patel",
      role: "Content & Curation",
      department: "Computer Science",
      image: "https://images.unsplash.com/photo-1494790108755-2616c90fad17?w=600&h=600&fit=crop&crop=face"
    },
    {
      name: "Rohit Gupta",
      role: "Web & Technology",
      department: "Information Technology",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=face"
    },
    {
      name: "Sneha Verma",
      role: "Design & Graphics",
      department: "Architecture",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop&crop=face"
    },
    {
      name: "Arjun Singh",
      role: "Marketing & Outreach",
      department: "Mechanical Engineering",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop&crop=face"
    },
    {
      name: "Kavya Reddy",
      role: "Logistics & Operations",
      department: "Civil Engineering",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=600&fit=crop&crop=face"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Organizing Team</h2>
          <div className="h-1 w-24 bg-red-600 mx-auto mb-6" />
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Meet the dedicated NSS HBTU team bringing TEDxHBTU to life through passion, creativity, and teamwork.
          </p>
        </div>
        
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerChildren(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {teamMembers.map((member, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp}
              className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-red-400">{member.role}</p>
                </div>
              </div>

              {/* Hover overlay with socials */}
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-red-400 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-300 mb-4">{member.department}</p>
                  <div className="flex justify-center gap-3">
                    <a aria-label="LinkedIn" href="#" className="w-9 h-9 rounded-full bg-white/10 border border-white/20 hover:border-white/40 text-white flex items-center justify-center">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a aria-label="Instagram" href="#" className="w-9 h-9 rounded-full bg-white/10 border border-white/20 hover:border-white/40 text-white flex items-center justify-center">
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a aria-label="Twitter" href="#" className="w-9 h-9 rounded-full bg-white/10 border border-white/20 hover:border-white/40 text-white flex items-center justify-center">
                      <Twitter className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="mt-16 text-center">
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">Join Our Team</h3>
            <p className="text-gray-300 mb-6">
              Want to be part of the TEDxHBTU organizing team? We're always looking for passionate volunteers!
            </p>
            <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 shadow-lg shadow-red-600/20">
              Volunteer with Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
