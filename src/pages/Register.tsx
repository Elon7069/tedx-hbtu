import { Button } from "@/components/ui/button";
import { CalendarDays, Clock, MapPin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerChildren } from "@/lib/motion";

const Register = () => {
  return (
    <section className="min-h-screen bg-app text-white pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          variants={staggerChildren(0.1)}
          initial="hidden"
          animate="show"
        >
          <motion.h1 className="font-display text-4xl md:text-6xl font-extrabold mb-4 tracking-tight" variants={fadeInUp}>
            Register for TEDxHBTU
          </motion.h1>
          <motion.p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto" variants={fadeInUp}>
            Secure your seat for a day of compelling talks, ideas, and connections.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Event Details */}
          <motion.div
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
            variants={fadeInUp}
            initial="hidden"
            animate="show"
          >
            <h2 className="font-display text-2xl font-bold mb-4">Event Details</h2>
            <div className="space-y-4 text-gray-200">
              <div className="flex items-center gap-3">
                <CalendarDays className="w-5 h-5 text-red-600" />
                <span>August 2025</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-red-600" />
                <span>10:00 AM – 5:00 PM</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-red-600" />
                <span>HBTU, Kanpur</span>
              </div>
            </div>
            <div className="mt-6 text-sm text-gray-400">
              This independent TEDx event is operated under license from TED.
            </div>
          </motion.div>

          {/* Registration Card (placeholder CTA) */}
          <motion.div
            className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-white/10 rounded-2xl p-6 shadow-2xl"
            variants={fadeInUp}
            initial="hidden"
            animate="show"
          >
            <h2 className="font-display text-2xl font-bold mb-2">Reserve Your Seat</h2>
            <p className="text-gray-300 mb-6">Limited seats available. Fill the form to receive the ticketing link.</p>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <input
                type="text"
                placeholder="Phone Number"
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <Button className="w-full bg-red-600 hover:bg-red-700 py-6 text-base font-semibold">
                Get Ticket Link
              </Button>
            </form>
            <p className="text-xs text-gray-400 mt-4">
              By registering, you agree to our terms and consent to receive updates about TEDxHBTU.
            </p>
            <div className="mt-6 text-sm text-gray-300 flex items-center gap-2">
              <Mail className="w-4 h-4 text-red-600" />
              Need help? <a className="text-red-600 hover:underline" href="mailto:registrations@tedxhbtu.com">registrations@tedxhbtu.com</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Register;


