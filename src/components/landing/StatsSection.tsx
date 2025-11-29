import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";

const stats = [
  { value: 13, suffix: "+", label: "Years of Experience" },
  { value: 500, suffix: "+", label: "Global Partners" },
  { value: 114, suffix: "+", label: "Countries Served" },
  { value: 700, suffix: "+", label: "Devices Deployed" },
  { value: 50, suffix: "+", label: "Expert Developers" },
  { value: 18, suffix: "+", label: "Languages Supported" },
];

const testimonials = [
  {
    quote: "FleetPulse has transformed our logistics operations. We've reduced fuel costs by 23% and improved delivery times significantly.",
    author: "Sarah Johnson",
    role: "Operations Director",
    company: "LogiTech Solutions",
  },
  {
    quote: "The real-time tracking and driver behavior analytics have been game-changers for our fleet safety program.",
    author: "Michael Chen",
    role: "Fleet Manager",
    company: "Express Delivery Co.",
  },
  {
    quote: "Outstanding customer support and an incredibly intuitive platform. Highly recommended for any fleet operation.",
    author: "David Martinez",
    role: "CEO",
    company: "TransGlobal Freight",
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="py-20 md:py-32 bg-hero-gradient relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-primary-foreground/70 text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-card/10 backdrop-blur-lg rounded-2xl p-8 md:p-12 border border-primary-foreground/10">
            <Quote className="w-12 h-12 text-accent mb-6" />
            
            <div className="min-h-[120px]">
              <motion.p
                key={activeTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-xl md:text-2xl text-primary-foreground font-medium mb-6"
              >
                "{testimonials[activeTestimonial].quote}"
              </motion.p>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-foreground font-semibold">
                  {testimonials[activeTestimonial].author}
                </p>
                <p className="text-primary-foreground/70 text-sm">
                  {testimonials[activeTestimonial].role}, {testimonials[activeTestimonial].company}
                </p>
              </div>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === activeTestimonial
                        ? "bg-accent w-8"
                        : "bg-primary-foreground/30 hover:bg-primary-foreground/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
