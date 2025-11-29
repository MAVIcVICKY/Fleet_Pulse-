import { motion } from "framer-motion";
import { 
  Truck, 
  HardHat, 
  Bus, 
  Snowflake, 
  Wrench, 
  Siren, 
  Tractor, 
  Car,
  ArrowRight
} from "lucide-react";

const industries = [
  {
    icon: Truck,
    title: "Logistics & Distribution",
    features: ["Route optimization", "Delivery tracking", "Proof of delivery"],
    color: "bg-secondary",
  },
  {
    icon: HardHat,
    title: "Construction & Mining",
    features: ["Equipment tracking", "Geofencing", "Utilization reports"],
    color: "bg-amber-500",
  },
  {
    icon: Bus,
    title: "Public Transport",
    features: ["Schedule adherence", "Passenger counting", "Route planning"],
    color: "bg-green-500",
  },
  {
    icon: Snowflake,
    title: "Cold Chain",
    features: ["Temperature monitoring", "Compliance alerts", "Chain of custody"],
    color: "bg-cyan-500",
  },
  {
    icon: Wrench,
    title: "Field Services",
    features: ["Dispatch optimization", "Job scheduling", "Time tracking"],
    color: "bg-purple-500",
  },
  {
    icon: Siren,
    title: "Emergency Services",
    features: ["Priority routing", "Response time", "Unit coordination"],
    color: "bg-rose-500",
  },
  {
    icon: Tractor,
    title: "Agriculture",
    features: ["Farm equipment GPS", "Field mapping", "Asset monitoring"],
    color: "bg-lime-600",
  },
  {
    icon: Car,
    title: "Rental & Leasing",
    features: ["Vehicle recovery", "Usage tracking", "Maintenance alerts"],
    color: "bg-indigo-500",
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
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

export function IndustriesSection() {
  return (
    <section id="solutions" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Industry Solutions
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4">
            Tailored Solutions for{" "}
            <span className="text-gradient">Every Industry</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From logistics to agriculture, our platform adapts to the unique needs of your industry.
          </p>
        </motion.div>

        {/* Industries Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group bg-card rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 border border-border hover:border-secondary/30 cursor-pointer"
            >
              <div className={`w-14 h-14 ${industry.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <industry.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                {industry.title}
              </h3>
              <ul className="space-y-2 mb-4">
                {industry.features.map((feature, i) => (
                  <li key={i} className="text-muted-foreground text-sm flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="inline-flex items-center text-secondary font-medium text-sm group-hover:gap-2 transition-all"
              >
                Explore Solution
                <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
