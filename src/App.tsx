/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";
import Lenis from "lenis";
import { motion, AnimatePresence, useInView, useMotionValue, useSpring, useTransform, animate } from "motion/react";
import { Preloader } from "./components/Preloader";
import { 
  ArrowUpRight, 
  Plus, 
  TrendingUp,
  ShieldCheck,
  Globe,
  Users,
  Instagram,
  Linkedin,
  Twitter,
  Star,
  Calendar,
  Tag,
  Activity
} from "lucide-react";
import { cn } from "@/src/lib/utils";

// --- Components ---

const Counter = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  // Extract number, prefix, and suffix
  const prefix = value.startsWith("$") ? "$" : "";
  const suffix = value.includes("B") ? "B+" : value.includes("%") ? "%" : value.includes("+") ? "+" : "";
  const numericStr = value.replace(/[^0-9.]/g, "");
  const target = parseFloat(numericStr);
  
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    const isInt = !numericStr.includes(".");
    return isInt ? Math.floor(latest).toString() : latest.toFixed(1);
  });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, target, { duration: 2.5, ease: [0.19, 1, 0.22, 1] });
      return controls.stop;
    }
  }, [isInView, count, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}<motion.span>{rounded}</motion.span>{suffix}
    </span>
  );
};

const ShatteredImage = ({ src, alt }: { src: string, alt: string }) => {
  const rows = 4;
  const cols = 4;
  const pieces = Array.from({ length: rows * cols });

  return (
    <div className="relative w-full h-full group cursor-crosshair">
      <div className="absolute inset-0 flex flex-wrap">
        {pieces.map((_, i) => {
          const r = Math.floor(i / cols);
          const c = i % cols;
          return (
            <motion.div
              key={i}
              className="relative overflow-hidden"
              style={{
                width: `${100 / cols}%`,
                height: `${100 / rows}%`,
              }}
              whileHover={{
                scale: 1.1,
                rotateX: (r - rows/2) * 15,
                rotateY: (c - cols/2) * -15,
                z: 50,
                transition: { duration: 0.4, ease: "easeOut" }
              }}
              initial={false}
            >
              <img
                src={src}
                alt={alt}
                className="absolute w-full h-full object-cover"
                style={{
                  width: `${cols * 100}%`,
                  height: `${rows * 100}%`,
                  top: `-${r * 100}%`,
                  left: `-${c * 100}%`,
                  maxWidth: "none"
                }}
                referrerPolicy="no-referrer"
              />
            </motion.div>
          );
        })}
      </div>
      {/* Normal image hidden but provides aspect ratio */}
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover opacity-0 pointer-events-none" 
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

const Marquee = () => {
    const items = [
        "Premium Real Estate", "Elite Portfolios", "Global Asset Management", 
        "Architectural Excellence", "Sustainable Growth", "Luxury Investment",
        "Market Leadership", "Strategic Acquisition", "Verified Stability"
    ];
    
    return (
        <div className="bg-black text-white py-4 overflow-hidden border-y border-white/10 relative z-30 mt-20 md:mt-32">
            <motion.div 
                animate={{ x: [0, -2000] }}
                transition={{ 
                    duration: 40, 
                    repeat: Infinity, 
                    ease: "linear" 
                }}
                className="flex whitespace-nowrap gap-20 text-[9px] font-bold tracking-[0.4em] uppercase items-center"
            >
                {[...items, ...items, ...items].map((item, i) => (
                    <div key={i} className="flex items-center gap-20">
                        <span>{item}</span>
                        <div className="w-1 h-1 bg-accent rounded-full" />
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      const scrolled = document.documentElement.scrollTop;
      if (scrolled > 500) {
        setVisible(true);
      } else if (scrolled <= 500) {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisible);
    return () => window.removeEventListener("scroll", toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-10 right-10 z-[100] w-14 h-14 bg-black text-accent rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform"
        >
          <ArrowUpRight className="w-6 h-6 rotate-[-45deg]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const ContactForm = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2 }}
      className="bg-white/5 backdrop-blur-sm p-8 md:p-12 rounded-[32px] border border-white/10 w-full max-w-[500px]"
    >
      <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-col gap-2 text-left">
          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Full Name</label>
          <input 
            type="text" 
            placeholder="John Doe" 
            className="bg-transparent border-b border-white/20 pb-4 text-white placeholder:text-white/20 focus:outline-none focus:border-accent transition-colors"
          />
        </div>
        <div className="flex flex-col gap-2 text-left">
          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Email Address</label>
          <input 
            type="email" 
            placeholder="john@example.com" 
            className="bg-transparent border-b border-white/20 pb-4 text-white placeholder:text-white/20 focus:outline-none focus:border-accent transition-colors"
          />
        </div>
        <div className="flex flex-col gap-2 text-left">
          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Message</label>
          <textarea 
            rows={3}
            placeholder="I'm interested in the Malibu acquisition..." 
            className="bg-transparent border-b border-white/20 pb-4 text-white placeholder:text-white/20 focus:outline-none focus:border-accent transition-colors resize-none"
          />
        </div>
        <button className="bg-accent text-black font-bold py-5 rounded-full hover:scale-[1.02] active:scale-95 transition-transform mt-4">
          Send Inquiry
        </button>
      </form>
    </motion.div>
  );
};

const TestimonialMarquee = () => {
    const reviews = [
        { name: "Edward Collins", role: "Real Estate Investor", review: "Professional service from start to finish. My portfolio grew faster than planned through their elite asset selection." },
        { name: "Isabelle Blackwood", role: "Luxury Asset Selector", review: "Clear guidance at every step. My investments performed steadily in the coastal markets we targeted together." },
        { name: "Daniel Smith", role: "Portfolio Manager", review: "Strong support and consistent updates. Their commercial real estate strategy delivered solid, recurring results." },
        { name: "Sofia Martinez", role: "Global Wealth Adv.", review: "The depth of market analysis is unparalleled. They identify emerging luxury hubs before the mainstream market." },
        { name: "Marcus Thorne", role: "Venture Partner", review: "Their off-market opportunities provided my group with exclusive entries into high-yield urban developments." },
        { name: "Helena Vance", role: "Private Client", review: "Exquisite attention to architectural detail and financial stability. A rare combination in today's property market." },
    ];

    return (
        <section className="py-40 bg-black/5 rounded-[40px] mx-4 my-20 overflow-hidden relative">
            <div className="flex flex-col items-center text-center mb-24 px-10">
                <div className="flex items-center gap-2 mb-6">
                    <div className="w-1.5 h-1.5 rounded-full bg-luxury-text-primary" />
                    <span className="uppercase text-xs font-bold tracking-[0.2em] text-luxury-text-muted">Testimonials</span>
                </div>
                <h2 className="text-4xl md:text-[56px] font-medium font-display leading-[1.1]">
                    Trusted by elite <span className="text-luxury-text-muted">property</span> owners
                </h2>
            </div>
            
            <div className="relative flex overflow-hidden py-10">
                <motion.div 
                    animate={{ x: [0, -1920] }}
                    transition={{ 
                        duration: 50, 
                        repeat: Infinity, 
                        ease: "linear" 
                    }}
                    className="flex gap-10 whitespace-nowrap"
                >
                    {[...reviews, ...reviews].map((r, i) => (
                        <div 
                            key={i}
                            className="w-[400px] flex-shrink-0 bg-white p-10 rounded-[7px] border border-black/5 flex flex-col gap-8 shadow-sm"
                        >
                            <div className="flex gap-1">
                                {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-accent text-accent" />)}
                            </div>
                            <p className="text-lg text-luxury-text-secondary leading-relaxed whitespace-normal min-h-[120px]">
                                "{r.review}"
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center font-bold text-sm">
                                    {r.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm tracking-tight">{r.name}</h4>
                                    <span className="text-[10px] uppercase font-bold text-luxury-text-muted tracking-widest">{r.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
                
                {/* Visual Fades */}
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-luxury-bg to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-luxury-bg to-transparent z-10" />
            </div>
        </section>
    );
};

const Navbar = () => {

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-white/70 backdrop-blur-xl border border-white/40 px-6 py-3 rounded-full flex items-center gap-10 whitespace-nowrap shadow-lg"
    >
      <div className="flex items-center gap-2 font-display font-bold text-lg uppercase tracking-tighter">
        <span>Profit</span>
      </div>
      
      <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-luxury-text-secondary">
        <a href="#" className="hover:text-black transition-colors">Overview</a>
        <a href="#" className="hover:text-black transition-colors">Investments</a>
        <a href="#" className="hover:text-black transition-colors">Strategies</a>
        <a href="#" className="hover:text-black transition-colors">Team</a>
        <a href="#" className="hover:text-black transition-colors">Initiatives</a>
      </div>

      <button className="bg-accent text-black px-6 py-2.5 rounded-full font-bold text-sm shadow-sm hover:scale-105 transition-transform active:scale-95">
        Invest Now
      </button>
    </motion.nav>
  );
};

const Hero = () => {
  const images = [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200",
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] md:h-screen flex flex-col md:flex-row gap-12 px-10 md:px-20 pt-20 md:pt-28 pb-40 max-w-[1500px] mx-auto overflow-hidden">
      {/* Left Content: Hero Text */}
      <div className="w-full md:w-1/2 flex flex-col justify-center gap-8 mt-10 md:mt-16">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5, duration: 0.8 }}
           className="px-3 py-1 rounded-full border border-black/10 w-fit text-[8px] uppercase tracking-[0.25em] font-bold bg-white/50 inline-flex items-center gap-2"
        >
          <span className="w-1 h-1 bg-accent rounded-full" />
          Elite Real Estate Network
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.4, ease: [0.19, 1, 0.22, 1] }}
          className="text-4xl md:text-[64px] leading-[0.95] font-medium tracking-[-0.05em] text-luxury-text-primary font-display"
        >
          Elevate your <br/>
          portfolio with <br/>
          <span className="text-luxury-text-muted">real estate</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="max-w-[420px] text-luxury-text-secondary text-base md:text-lg leading-relaxed font-sans"
        >
          Defining stability and performance through premium global assets and architectural excellence.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1.2 }}
          className="flex flex-wrap gap-4"
        >
          <button className="bg-black text-white px-8 py-4 rounded-full font-bold text-sm shadow-xl hover:scale-105 transition-transform group flex items-center gap-2">
            Explore Solutions
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
          <button className="bg-white border border-black/10 text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-black/5 transition-all">
            View Portfolio
          </button>
        </motion.div>
      </div>

      {/* Right Content: Cinematic Visual Carousel */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
        className="w-full md:w-1/2 relative min-h-[500px] mt-10 md:mt-16"
      >
        <div className="w-full h-full rounded-[32px] overflow-hidden relative group shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1] }}
              className="absolute inset-0"
            >
              <motion.img 
                src={images[currentIndex]} 
                className="w-full h-full object-cover" 
                alt="Luxury Architecture" 
                referrerPolicy="no-referrer"
                animate={{ scale: [1, 1.05] }}
                transition={{ duration: 6, ease: "linear" }}
              />
            </motion.div>
          </AnimatePresence>
          
          <div className="absolute inset-0 bg-black/10 pointer-events-none" />
          
          {/* Floating Content Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-md p-5 rounded-[24px] border border-white/50 flex justify-between items-center shadow-xl z-10"
          >
            <div>
              <p className="text-[8px] uppercase tracking-[0.2em] text-luxury-text-muted mb-1 font-bold">Latest Acquisition</p>
              <h3 className="text-base md:text-lg font-medium font-display leading-tight">The Obsidian Villa, Malibu</h3>
            </div>
            <div className="bg-black text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </motion.div>

          {/* Carousel Indicators */}
          <div className="absolute bottom-6 right-6 hidden md:flex gap-2 z-20 pr-4">
            {images.map((_, i) => (
              <div 
                key={i} 
                className={cn(
                  "h-1 rounded-full transition-all duration-700",
                  currentIndex === i ? "w-6 bg-accent" : "w-1.5 bg-white/40"
                )} 
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const Brands = () => {
  return (
    <section className="py-12 border-b border-black/5 flex flex-col md:flex-row items-center justify-between px-10 md:px-20 max-w-[1400px] mx-auto opacity-40 grayscale gap-12 mb-32">
      <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-luxury-text-muted">Trusted By</span>
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
        <span className="text-xl md:text-2xl font-bold flex items-center gap-2 font-display">VANGUARD</span>
        <span className="text-xl md:text-2xl font-bold flex items-center gap-2 font-display italic">FORBES</span>
        <span className="text-xl md:text-2xl font-bold flex items-center gap-2 font-display font-mono">EQT</span>
        <span className="text-xl md:text-2xl font-bold flex items-center gap-2 font-display tracking-tighter">AXIOM</span>
      </div>
    </section>
  );
};

interface PropertyCardProps {
  key?: string | number;
  i: number;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  price: string;
  yieldVal: string;
  yieldType: string;
  image: string;
}

const PropertyCard = ({ i, index, title, subtitle, description, date, price, yieldVal, yieldType, image }: PropertyCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
      style={{ 
        top: `calc(100px + ${i * 32}px)`,
        zIndex: i 
      }}
      className="sticky w-full bg-luxury-bg border border-black/10 rounded-[7px] px-8 md:px-16 py-16 md:py-20 flex flex-col md:flex-row gap-12 lg:gap-24 items-center group shadow-2xl mb-12 origin-top transition-all"
    >
      <div className="w-full md:w-1/2 flex flex-col">
        <span className="text-[10px] font-bold text-luxury-text-muted mb-6 tracking-[0.25em]">{index}</span>
        <h3 className="text-3xl md:text-5xl font-medium font-display leading-tight mb-6">
          {title}, <br /> <span className="text-luxury-text-muted">{subtitle}</span>
        </h3>
        <p className="text-luxury-text-secondary text-lg mb-10 max-w-[480px] leading-relaxed">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-8 items-center text-[10px] font-bold uppercase tracking-[0.2em] text-luxury-text-muted">
           <div className="flex items-center gap-2.5">
             <Calendar className="w-4 h-4 text-accent" />
             <span>{date}</span>
           </div>
           <div className="flex items-center gap-2.5">
             <Tag className="w-4 h-4 text-accent" />
             <span>{price}</span>
           </div>
           <div className="flex items-center gap-2.5">
             <Activity className="w-4 h-4 text-accent" />
             <span>{yieldVal} — {yieldType}</span>
           </div>
        </div>
      </div>
      
      <div className="w-full md:w-1/2 rounded-[7px] overflow-hidden aspect-[16/10] shadow-xl relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/5" />
      </div>
    </motion.div>
  );
};

const PropertyShowcase = () => {
  const properties = [
    {
      index: "01",
      title: "Solmare Villa",
      subtitle: "California Coast",
      description: "Prime coastal asset delivering strong returns through high-demand premium rentals in the most sought-after locations.",
      date: "20 May, 2023",
      price: "$900,000",
      yieldVal: "5.23% - 7.83%",
      yieldType: "Vacation rentals",
      image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2070&auto=format&fit=crop"
    },
    {
      index: "02",
      title: "Avenir Residence",
      subtitle: "Urban Living",
      description: "Modern property for long-term corporate tenants, ensuring stable, high-yield performance in burgeoning business districts.",
      date: "14 August, 2024",
      price: "$1.13M",
      yieldVal: "6.13% - 8.43%",
      yieldType: "Company housing",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200"
    },

    {
      index: "03",
      title: "Casa Blanca",
      subtitle: "Seaside Villa",
      description: "Premium coastal investment offering consistent seasonal returns and long-term asset appreciation in exclusive luxury zones.",
      date: "3 February, 2025",
      price: "$4.3M",
      yieldVal: "5.82% - 7.61%",
      yieldType: "Vacation rentals",
      image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=2070&auto=format&fit=crop"
    },
    {
      index: "04",
      title: "Skyline Tower",
      subtitle: "Global Business Hub",
      description: "Iconic skyscraper development in the heart of the financial district, offering premium commercial lease opportunities.",
      date: "12 Oct, 2024",
      price: "$2.5M",
      yieldVal: "6.5% - 9.2%",
      yieldType: "Commercial lease",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
    },
    {
      index: "05",
      title: "Nordic Escape",
      subtitle: "Arctic Circle",
      description: "Ultra-efficient eco-retreat nestled in the fjords, designed for the growing regenerative tourism market.",
      date: "5 Jan, 2025",
      price: "$1.8M",
      yieldVal: "4.8% - 6.9%",
      yieldType: "Boutique hospitality",
      image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2070&auto=format&fit=crop"
    },
    {
      index: "06",
      title: "Verdant Estate",
      subtitle: "Tuscany Valley",
      description: "Historic villa restoration complete with a private organic vineyard, blending heritage with modern luxury living.",
      date: "22 Nov, 2024",
      price: "$5.1M",
      yieldVal: "3.2% - 5.5%",
      yieldType: "Estate & Agriculture",
      image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 px-10 md:px-20 max-w-[1500px] mx-auto border-t border-black/5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-32">
        <div>
           <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="uppercase text-[10px] font-bold tracking-[0.25em] text-luxury-text-muted">Investment opportunities</span>
           </div>
           <h2 className="text-4xl md:text-7xl font-display font-medium tracking-tighter max-w-[700px] leading-[0.92]">
             Discover premium real estate investments tailored for growth
           </h2>
        </div>
        <div className="flex flex-col gap-10 md:text-right md:items-end">
           <p className="max-w-[340px] text-luxury-text-secondary text-xl leading-relaxed">
             Hand-picked real estate projects offering strong potential returns and clear investment paths.
           </p>
           <button className="bg-accent text-black px-12 py-5 rounded-full font-bold shadow-xl hover:scale-105 transition-transform text-base active:scale-95">
             Start Investing
           </button>
        </div>
      </div>
      
      <div className="flex flex-col gap-0">
        {properties.map((p, i) => (
          <PropertyCard 
            key={p.index} 
            i={i}
            {...p} 
          />
        ))}
      </div>
    </section>
  );
};

const IntroSection = () => {
  return (
    <section className="py-40 px-8 md:px-20 max-w-[1400px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-20 items-start">
        <motion.div
           initial={{ opacity: 0, x: -40 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1.2 }}
           className="w-full lg:w-1/3"
        >
           <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="uppercase text-xs font-bold tracking-[0.2em] text-luxury-text-muted">Our Vision</span>
           </div>
           <h3 className="text-2xl font-medium font-display leading-tight">We build portfolios that stand the test of time through stability and performance.</h3>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
          className="w-full lg:w-2/3"
        >
          <p className="text-3xl md:text-[56px] leading-[1.1] font-medium font-display text-luxury-text-primary">
            Leading the way in premium <span className="text-luxury-text-muted">real estate</span>, we help you identify top opportunities and make <span className="italic">confident decisions</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const SplitSection = () => {
  return (
    <section className="py-32 px-8 md:px-20 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className="flex items-center gap-2 mb-6">
           <div className="w-1.5 h-1.5 rounded-full bg-accent" />
           <span className="uppercase text-xs font-bold tracking-[0.2em] text-luxury-text-muted">Excellence</span>
        </div>
        <h2 className="text-4xl md:text-[56px] font-medium leading-[1] mb-8 font-display">
          Defining stability and performance through assets
        </h2>
        <p className="text-luxury-text-secondary text-xl mb-10 max-w-[480px] leading-relaxed">
          Our curated, investor-tailored solutions focus on premium real estate projects, delivering top security, lasting value, and superior returns.
        </p>
        <div className="flex gap-4">
          <button className="bg-black text-white px-8 py-4 rounded-full font-bold text-sm hover:scale-105 transition-transform">Get Started</button>
          <button className="border border-black/10 px-8 py-4 rounded-full font-bold text-sm hover:bg-black/5 transition-colors">Portfolio</button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, ease: [0.19, 1, 0.22, 1] }}
        className="rounded-[40px] overflow-hidden aspect-[4/3] group shadow-2xl relative"
      >
        <ShatteredImage 
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop" 
          alt="Luxury Interior" 
        />
        <div className="absolute inset-0 bg-black/5 pointer-events-none" />
      </motion.div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { value: "$1.2B+", label: "Transactional Value" },
    { value: "12%", label: "Average Annual Growth" },
    { value: "750+", label: "Elite Properties" },
    { value: "150+", label: "Trusted Investors" },
  ];

  return (
    <section className="py-20 px-10 md:px-20 border-t border-black/5 mx-auto max-w-[1400px] scroll-mt-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
            className="flex flex-col gap-2 group cursor-default"
          >
            <span className="text-4xl md:text-5xl font-medium font-display leading-none tracking-tight group-hover:text-accent transition-colors duration-500">
              <Counter value={stat.value} />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-luxury-text-muted mt-1">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

interface AccordionItemProps {
  key?: string | number;
  index: string;
  title: string;
  description: string;
  image: string;
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem = ({ index, title, description, image, isOpen, onClick }: AccordionItemProps) => {
  return (
    <div 
      className="border-b border-black/10 py-12 group cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-12">
          <span className="text-xs font-bold text-luxury-text-muted">{index}</span>
          <h3 className="text-3xl md:text-4xl font-medium font-display">{title}</h3>
        </div>
        <div className={cn("w-10 h-10 rounded-full border border-black/5 flex items-center justify-center transition-all duration-500", isOpen && "bg-accent border-accent rotate-45")}>
             <Plus className="w-5 h-5" />
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-12 flex flex-col md:flex-row gap-16 items-start">
              <div className="flex-1">
                <p className="text-luxury-text-secondary text-xl mb-10 max-w-[440px] leading-relaxed">
                  {description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {["Capital growth", "Active strategy", "Long-term value", "Premium assets", "Instant access"].map(tag => (
                    <span key={tag} className="px-4 py-2 bg-white border border-black/5 rounded-full text-[10px] font-bold uppercase tracking-wider">{tag}</span>
                  ))}
                </div>
              </div>
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="w-full md:w-[480px] aspect-video rounded-[32px] overflow-hidden shadow-2xl"
              >
                <img src={image} alt={title} className="w-full h-full object-cover" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const InvestmentSolutions = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  const solutions = [
    { index: "01", title: "Private equity", description: "Actively managed premium real estate portfolios focused on sustainable long-term growth and lasting value creation.", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop" },
    { index: "02", title: "Private debt", description: "Strategically structured real estate debt solutions delivering stable income, strong protection, and consistent long-term performance.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" },
    { index: "03", title: "Public equity", description: "Diversified listed real estate strategies offering liquid market access, selective positioning, and long-term value generation.", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1935&auto=format&fit=crop" },
    { index: "04", title: "Indirect solutions", description: "Curated multi-manager real estate platforms providing broad market access, enhanced diversification, and reliable long-term value creation.", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop" },
  ];

  return (
    <section className="py-40 px-8 md:px-20 max-w-[1400px] mx-auto">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-24 text-center lg:text-left">
        <div>
          <div className="flex items-center gap-2 mb-6 justify-center lg:justify-start">
            <div className="w-5 h-5 rounded-full border border-black/10 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-luxury-text-primary" />
            </div>
            <span className="uppercase text-xs font-bold tracking-[0.2em] text-luxury-text-muted">Investment opportunities</span>
          </div>
          <h2 className="text-4xl md:text-[56px] font-medium leading-[1.1] max-w-[750px] font-display">
            Discover premium real estate investments tailored for growth
          </h2>
        </div>
        <div className="lg:pt-16 max-w-[380px] mx-auto lg:mx-0">
           <p className="text-luxury-text-secondary text-lg mb-10 leading-relaxed">
             Hand-picked real estate projects offering strong potential returns and clear investment paths.
           </p>
           <button className="bg-accent px-10 py-5 rounded-full font-bold flex items-center gap-3 hover:scale-105 transition-transform mx-auto lg:mx-0">
             Start investing
           </button>
        </div>
      </div>

      <div className="flex flex-col">
        {solutions.map((sol, i) => (
          <AccordionItem 
            key={sol.index} 
            index={sol.index}
            title={sol.title}
            description={sol.description}
            image={sol.image}
            isOpen={openIndex === i}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>
    </section>
  );
};

const FeaturedProperties = () => {
  const properties = [
    { image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop", title: "Solmare Villa", location: "California Coast", date: "20 May, 2026", price: "$500,000", yieldVal: "12%", type: "Residential" },
    { image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop", title: "Skyline Tower", location: "Corporate Hub", date: "15 June, 2026", price: "$1,200,000", yieldVal: "9.5%", type: "Commercial" },
    { image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1935&auto=format&fit=crop", title: "The Atrium House", location: "Modernist District", date: "02 July, 2026", price: "$750,000", yieldVal: "11%", type: "Residential" },
  ];

  return (
    <section className="py-40 px-8 md:px-20 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {properties.map((p, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
            className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 group border border-black/5"
          >
            <div className="h-80 overflow-hidden">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out" />
            </div>
            <div className="p-10">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-luxury-text-muted mb-2 block">{p.location}</span>
                  <h3 className="text-2xl font-medium font-display">{p.title}</h3>
                </div>
                <div className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6 py-8 border-y border-black/5 my-8">
                <div className="flex flex-col text-center border-r border-black/5">
                   <span className="text-[10px] uppercase font-bold tracking-widest text-luxury-text-muted mb-1">Available from</span>
                   <span className="text-sm font-semibold">{p.date}</span>
                </div>
                <div className="flex flex-col text-center">
                   <span className="text-[10px] uppercase font-bold tracking-widest text-luxury-text-muted mb-1">Min. Entry</span>
                   <span className="text-sm font-semibold">{p.price}</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-luxury-text-muted">
                 <div className="flex items-center gap-2">
                   <TrendingUp className="w-4 h-4 text-accent" />
                   <span>Target yield: {p.yieldVal}</span>
                 </div>
                 <span>{p.type}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Testimonials = () => {
    const reviews = [
        { name: "Edward Collins", role: "Real estate investor", review: "Professional service from start to finish. My portfolio grew faster than planned, and I felt fully supported throughout." },
        { name: "Isabelle Blackwood", role: "Luxury asset selector", review: "Clear guidance at every step. My investments performed steadily, and I always felt confident in the decisions we made." },
        { name: "Daniel Smith", role: "Portfolio manager", review: "Strong support and consistent updates. The strategy delivered solid results, and I always felt my goals were understood." },
    ];

    return (
        <section className="py-40 px-8 md:px-20 bg-black/5 rounded-[40px] mx-4 my-20">
            <div className="flex flex-col items-center text-center mb-24">
                <div className="flex items-center gap-2 mb-6">
                    <div className="w-1.5 h-1.5 rounded-full bg-luxury-text-primary" />
                    <span className="uppercase text-xs font-bold tracking-[0.2em] text-luxury-text-muted">Testimonials</span>
                </div>
                <h2 className="text-4xl md:text-[56px] font-medium font-display leading-[1.1]">
                    What are our investors saying?
                </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {reviews.map((r, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-12 rounded-[32px] border border-black/5 hover:-translate-y-2 transition-transform duration-500 shadow-sm"
                    >
                        <div className="flex gap-1 mb-8">
                            {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-accent text-accent" />)}
                        </div>
                        <p className="text-lg text-luxury-text-secondary mb-10 leading-relaxed italic">
                            "{r.review}"
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center font-bold text-sm">
                                {r.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                                <h4 className="font-bold text-sm tracking-tight">{r.name}</h4>
                                <span className="text-[10px] uppercase font-bold text-luxury-text-muted tracking-widest">{r.role}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

interface FAQItemProps {
  key?: string | number;
  question: string;
  answer: string;
}

const FAQItem = ({ question, answer }: FAQItemProps) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-black/10 py-10">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between text-left group"
            >
                <h3 className="text-xl md:text-2xl font-medium font-display group-hover:opacity-60 transition-opacity">{question}</h3>
                <div className={cn("w-10 h-10 rounded-full border border-black/5 flex items-center justify-center transition-all duration-500", isOpen && "bg-accent border-accent rotate-45")}>
                     <Plus className="w-5 h-5" />
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <p className="pt-8 text-luxury-text-secondary text-lg leading-relaxed max-w-[800px]">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ = () => {
    const faqs = [
        { question: "How do you select the best locations?", answer: "Each location is carefully analyzed for growth potential, stability, and long-term returns, ensuring your investment is both secure and rewarding. We prioritize prime districts with high demand and limited supply." },
        { question: "Can you guide first-time investors?", answer: "Absolutely. We provide expert advisory services to help new investors navigate the real estate market with confidence and ease. We build educational roadmaps tailored to your starting point." },
        { question: "What is the expected growth potential?", answer: "Historical data and market trends indicate strong growth for our selected properties, aiming for superior returns. Our targets typically range from 8-15% annually depending on asset class." },
        { question: "How do you support investment management?", answer: "We offer comprehensive management services, from acquisition to maintenance, ensuring your portfolio is handled with care and precision." },
    ];

    return (
        <section className="py-40 px-8 md:px-20 max-w-[1200px] mx-auto">
            <div className="flex flex-col lg:row justify-between items-start gap-12 mb-24 text-center lg:text-left">
                <h2 className="text-3xl md:text-5xl font-medium font-display leading-[1.1] max-w-[450px]">
                    Answers what matter most to premium investors
                </h2>
                <div className="flex flex-col gap-6 lg:pt-4 mx-auto lg:mx-0">
                    <p className="text-luxury-text-muted text-lg">Discover essential insights on premium investments.</p>
                    <button className="bg-luxury-text-primary text-white rounded-full px-10 py-4 font-bold text-sm self-center lg:self-start hover:scale-105 transition-transform">Contact us</button>
                </div>
            </div>
            <div className="flex flex-col">
                {faqs.map((f, i) => (
                    <FAQItem 
                        key={i} 
                        question={f.question} 
                        answer={f.answer} 
                    />
                ))}
            </div>
        </section>
    );
};

const CTASection = () => {
  return (
    <section className="py-20 px-4">
      <div className="bg-luxury-text-primary rounded-[64px] py-32 md:py-40 px-8 flex flex-col lg:flex-row items-center justify-center gap-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 blur-3xl pointer-events-none">
           <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full -translate-x-1/2 -translate-y-1/2" />
           <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full translate-x-1/2 translate-y-1/2" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left flex-1"
        >
          <div className="w-16 h-16 rounded-full bg-accent text-luxury-text-primary flex items-center justify-center mb-10 shadow-[0_0_40px_rgba(223,255,63,0.3)] mx-auto lg:mx-0">
            <ArrowUpRight className="w-8 h-8" />
          </div>
          <h2 className="text-[44px] md:text-[84px] font-display font-medium leading-[0.95] mb-10 tracking-tighter max-w-[900px]">
            Ready to invest in <br className="hidden md:block" /> premium real estate?
          </h2>
          <p className="text-white/60 max-w-[500px] mb-14 text-xl leading-relaxed">
            Join a network of successful investors and gain access to exclusive high-growth properties worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start w-full">
            <button className="bg-accent text-luxury-text-primary px-12 py-5 rounded-full font-bold shadow-[0_0_50px_rgba(223,255,63,0.4)] hover:scale-105 transition-transform text-lg whitespace-nowrap">
              Invest Now
            </button>
            <button className="border border-white/20 px-12 py-5 rounded-full font-bold hover:bg-white/10 transition-all text-lg backdrop-blur-md whitespace-nowrap">
              See Portfolio
            </button>
          </div>
        </motion.div>

        <div className="relative z-10 w-full lg:w-auto">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
    return (
        <footer className="pt-40 pb-20 px-8 md:px-20">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-20 mb-40">
                <div className="flex flex-col gap-10 max-w-[340px]">
                    <div className="flex items-center gap-3 font-display font-medium text-3xl">
                        <TrendingUp className="w-8 h-8 text-accent" />
                        <span>Profit</span>
                    </div>
                    <p className="text-luxury-text-secondary text-lg leading-relaxed">
                        Leading the future of real estate investment through cinematic design and elite strategy.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center hover:bg-accent transition-all duration-500"><Instagram className="w-5 h-5" /></a>
                        <a href="#" className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center hover:bg-accent transition-all duration-500"><Linkedin className="w-5 h-5" /></a>
                        <a href="#" className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center hover:bg-accent transition-all duration-500"><Twitter className="w-5 h-5" /></a>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-16 md:gap-32 uppercase font-bold text-[10px] tracking-[0.2em] text-luxury-text-muted">
                    <div className="flex flex-col gap-8">
                        <span className="text-black opacity-100">Navigation</span>
                        <a href="#" className="hover:opacity-60 transition-opacity">Overview</a>
                        <a href="#" className="hover:opacity-60 transition-opacity">Investments</a>
                        <a href="#" className="hover:opacity-60 transition-opacity">Strategies</a>
                        <a href="#" className="hover:opacity-60 transition-opacity">Our team</a>
                    </div>
                    <div className="flex flex-col gap-8">
                        <span className="text-black">Legal</span>
                        <a href="#" className="hover:opacity-60 transition-opacity">Privacy policy</a>
                        <a href="#" className="hover:opacity-60 transition-opacity">Terms of use</a>
                        <a href="#" className="hover:opacity-60 transition-opacity">Cookie policy</a>
                    </div>
                    <div className="flex flex-col gap-8">
                        <span className="text-black">Contact</span>
                        <a href="#" className="hover:opacity-60 transition-opacity">Support</a>
                        <a href="#" className="hover:opacity-60 transition-opacity">Investments</a>
                        <a href="#" className="hover:opacity-60 transition-opacity">Media</a>
                    </div>
                </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-center py-10 border-t border-black/5 gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-luxury-text-muted">
                <span>© 2026 PROFIT REAL ESTATE GROUP. ALL RIGHTS RESERVED.</span>
                <div className="flex gap-12">
                    <a href="#" className="hover:text-black transition-colors">Security</a>
                    <a href="#" className="hover:text-black transition-colors">Sitemap</a>
                </div>
            </div>
        </footer>
    );
}

// --- Main App ---

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.1,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <Preloader key="preloader" onComplete={() => setLoading(false)} />
      ) : (
        <motion.div 
          key="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative selection:bg-accent selection:text-luxury-text-primary"
        >
          <div className="grain-overlay" />
          <Navbar />
          
          <main>
            <Hero />
            <Marquee />
            <PropertyShowcase />
            <Brands />
            <IntroSection />
            <SplitSection />
            <Stats />
            <InvestmentSolutions />
            <FeaturedProperties />
            <TestimonialMarquee />
            <FAQ />
            <CTASection />
          </main>

          <Footer />
          <ScrollToTop />
        </motion.div>
      )}
    </AnimatePresence>
  );
}