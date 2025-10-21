import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { motion } from "framer-motion";
import { fadeInUp, staggerChildren } from "@/lib/motion";

const Gallery = () => {
  const galleryItems = [
    { type: "image", src: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=1200&h=800&fit=crop", title: "Event Setup" },
    { type: "image", src: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=1200&h=800&fit=crop", title: "Speaker Preparation" },
    { type: "image", src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=800&fit=crop", title: "Technology Setup" },
    { type: "image", src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=800&fit=crop", title: "Team Collaboration" },
    { type: "image", src: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=1200&h=800&fit=crop", title: "Creative Process" },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-950 to-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white mb-6">Gallery & Media</h2>
          <div className="h-1 w-24 bg-red-600 mx-auto mb-6" />
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">A glimpse into the energy and preparation behind TEDxHBTU.</p>
        </div>

        <Carousel className="w-full">
          <CarouselContent>
            {galleryItems.map((item, idx) => (
              <CarouselItem key={idx} className="md:basis-1/2 lg:basis-1/3">
                <motion.div
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  className="group relative overflow-hidden rounded-xl aspect-video border border-white/10 bg-white/5"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 grid place-items-center">
                    <div className="text-center text-white">
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="text-sm text-gray-300 mt-1">View Image</p>
                    </div>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="border-white/20 text-white bg-white/10 hover:bg-white/20" />
          <CarouselNext className="border-white/20 text-white bg-white/10 hover:bg-white/20" />
        </Carousel>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
          variants={staggerChildren(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="group relative overflow-hidden rounded-xl aspect-video border border-white/10 bg-white/5"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 grid place-items-center">
                <div className="text-center text-white">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-gray-300 mt-1">View Image</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">Stay Updated</h3>
            <p className="text-gray-300 mb-6">Follow us on social media for behind-the-scenes and announcements.</p>
            <div className="flex justify-center gap-4">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors text-white font-bold">IG</div>
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors text-white font-bold">LI</div>
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors text-white font-bold">YT</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
