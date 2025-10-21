import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Building2, Handshake, Award, Mail } from "lucide-react";

const Partners = () => {
  const sponsors = [
    { name: "Tech Corp", logo: "TC", tier: "Presenting", description: "Leading Technology Partner" },
    { name: "Innovation Labs", logo: "IL", tier: "Gold", description: "Innovation Partner" },
    { name: "Future Systems", logo: "FS", tier: "Gold", description: "Strategic Partner" },
    { name: "Digital Solutions", logo: "DS", tier: "Silver", description: "Digital Partner" },
    { name: "Creative Studio", logo: "CS", tier: "Silver", description: "Creative Partner" },
    { name: "Startup Hub", logo: "SH", tier: "Bronze", description: "Community Partner" }
  ];

  const benefits = [
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Brand Visibility",
      description: "Get your brand in front of innovative minds and thought leaders"
    },
    {
      icon: <Handshake className="w-8 h-8" />,
      title: "Networking",
      description: "Connect with speakers, attendees, and fellow sponsors"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Recognition",
      description: "Be recognized as a supporter of ideas worth spreading"
    }
  ];

  const handlePartnershipInquiry = () => {
    window.location.href = "mailto:partnerships@tedxhbtu.com?subject=Partnership Inquiry";
  };

  const handleDownloadDeck = () => {
    // Create a simple alert for now - in production, this would download a PDF
    alert("Sponsorship deck will be sent to your email. Please contact partnerships@tedxhbtu.com for more information.");
  };

  return (
    <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-2xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
            Partners & Sponsors
          </h2>
          <div className="h-1 w-24 bg-red-600 mx-auto mb-6" />
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're grateful for the support of our partners who believe in the power of ideas and innovation.
          </p>
        </motion.div>
        
        {/* Sponsors Grid */}
        <div className="space-y-16">
          {/* Presenting Sponsor */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-2xl font-bold text-red-600 mb-8">Presenting Partner</h3>
            <div className="flex justify-center">
              <div className="w-64 h-32 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl shadow-2xl flex flex-col items-center justify-center border-2 border-red-600 hover:scale-105 transition-transform duration-300 backdrop-blur-sm">
                <span className="text-4xl font-bold text-red-600 mb-2">TC</span>
                <span className="text-sm text-gray-400">Leading Technology Partner</span>
              </div>
            </div>
          </motion.div>
          
          {/* Gold Sponsors */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-xl font-bold text-yellow-500 mb-6">Gold Partners</h3>
            <div className="flex flex-wrap justify-center gap-8">
              {sponsors.filter(s => s.tier === "Gold").map((sponsor, index) => (
                <div 
                  key={index} 
                  className="w-44 h-24 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-xl flex flex-col items-center justify-center border border-yellow-500/50 hover:scale-105 transition-transform duration-300 hover:border-yellow-500"
                >
                  <span className="text-2xl font-bold text-yellow-500 mb-1">{sponsor.logo}</span>
                  <span className="text-xs text-gray-400">{sponsor.description}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* Silver Sponsors */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-xl font-bold text-gray-400 mb-6">Silver Partners</h3>
            <div className="flex flex-wrap justify-center gap-6">
              {sponsors.filter(s => s.tier === "Silver").map((sponsor, index) => (
                <div 
                  key={index} 
                  className="w-36 h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-xl flex flex-col items-center justify-center border border-gray-500/50 hover:scale-105 transition-transform duration-300 hover:border-gray-400"
                >
                  <span className="text-xl font-bold text-gray-400 mb-1">{sponsor.logo}</span>
                  <span className="text-xs text-gray-500">{sponsor.description}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* Bronze Sponsors */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-xl font-bold text-amber-700 mb-6">Bronze Partners</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {sponsors.filter(s => s.tier === "Bronze").map((sponsor, index) => (
                <div 
                  key={index} 
                  className="w-28 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-xl flex flex-col items-center justify-center border border-amber-700/50 hover:scale-105 transition-transform duration-300 hover:border-amber-700"
                >
                  <span className="text-lg font-bold text-amber-700 mb-1">{sponsor.logo}</span>
                  <span className="text-xs text-gray-600">{sponsor.description}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Logo marquee */}
        <div className="mt-20 overflow-hidden border-y border-white/10 py-6">
          <div className="flex gap-10 whitespace-nowrap animate-marquee">
            {Array.from({ length: 2 }).map((_, loopIndex) => (
              <div key={loopIndex} className="flex gap-10">
                {["Tech Corp","Innovation Labs","Future Systems","Digital Solutions","Creative Studio","Startup Hub"].map((name, i) => (
                  <div key={i} className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all">
                    <div className="w-10 h-10 rounded-md bg-white/10 border border-white/20 grid place-items-center text-xs text-white/80">{name.split(' ').map(w=>w[0]).join('')}</div>
                    <span className="text-white/70">{name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        
        {/* Partnership Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 mb-16"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">Why Partner With Us?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-red-600/50 transition-colors"
              >
                <div className="text-red-600 mb-4">{benefit.icon}</div>
                <h4 className="text-xl font-bold text-white mb-2">{benefit.title}</h4>
                <p className="text-gray-400">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm p-10 rounded-2xl shadow-2xl border border-white/10">
            <h3 className="text-3xl font-bold text-white mb-4">Become a Partner</h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg">
              Join us in spreading ideas worth sharing. Partner with TEDxHBTU and connect with innovation leaders, 
              passionate students, and forward-thinking professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handlePartnershipInquiry}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Mail className="w-5 h-5 mr-2" />
                Contact Us
              </Button>
              <Button 
                onClick={handleDownloadDeck}
                variant="outline" 
                className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:border-white/50 px-8 py-6 text-lg font-semibold transition-all duration-300"
              >
                Download Sponsorship Deck
              </Button>
            </div>
            <p className="text-gray-400 text-sm mt-6">
              Email us at <a href="mailto:partnerships@tedxhbtu.com" className="text-red-600 hover:underline">partnerships@tedxhbtu.com</a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;
