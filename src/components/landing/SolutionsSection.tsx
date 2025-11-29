import { motion } from "framer-motion";
import { 
  MapPin, 
  Fuel, 
  Scale, 
  Cog, 
  Mountain, 
  Battery, 
  Monitor, 
  Camera,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const solutions = [
  {
    icon: MapPin,
    title: "Vehicle Tracking System",
    description: "Real-time GPS tracking with live location updates, geofencing, and route optimization.",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    icon: Fuel,
    title: "Fuel Monitoring",
    description: "Track fuel consumption, detect theft, and optimize fuel costs across your fleet.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Scale,
    title: "Load Weight Monitoring",
    description: "Monitor cargo weight in real-time to prevent overloading and ensure compliance.",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    icon: Cog,
    title: "Generator Monitoring",
    description: "Track generator runtime, fuel levels, and maintenance schedules remotely.",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Mountain,
    title: "Mining Equipment Tracking",
    description: "Heavy machinery tracking for mining operations with rugged GPS solutions.",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
  },
  {
    icon: Battery,
    title: "Power & Battery Solutions",
    description: "Solar-powered GPS trackers and backup power solutions for remote areas.",
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
  },
  {
    icon: Monitor,
    title: "Fleet Management Software",
    description: "Comprehensive dashboard for fleet analytics, reports, and driver management.",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    icon: Camera,
    title: "Camera & ADAS Systems",
    description: "Advanced driver assistance with dash cams, blind spot detection, and AI alerts.",
    color: "text-rose-500",
    bgColor: "bg-rose-500/10",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function SolutionsSection() {
  return (
    <section id="products" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Our Solutions
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4">
            Complete Fleet Management{" "}
            <span className="text-gradient">Solutions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From vehicle tracking to advanced monitoring systems, we provide everything you need to manage your fleet efficiently.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group bg-card rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 border border-border hover:border-secondary/30 cursor-pointer"
            >
              <div className={`w-14 h-14 ${solution.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <solution.icon className={`w-7 h-7 ${solution.color}`} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                {solution.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {solution.description}
              </p>
              <a
                href="#"
                className="inline-flex items-center text-secondary font-medium text-sm group-hover:gap-2 transition-all"
              >
                Learn More
                <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="lg" variant="outline" className="font-semibold">
            View All Products
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
