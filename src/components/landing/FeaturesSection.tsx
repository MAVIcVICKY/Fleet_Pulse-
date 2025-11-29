import { motion } from "framer-motion";
import { 
  MapPin, 
  UserCheck, 
  BarChart3, 
  History, 
  Bell, 
  Languages 
} from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Real-Time Tracking",
    description: "Track your entire fleet in real-time with accurate GPS location updates every 10 seconds. View vehicle status, speed, and direction on an interactive map.",
    image: "/placeholder.svg",
  },
  {
    icon: UserCheck,
    title: "Driver Behavior Monitoring",
    description: "Monitor harsh braking, rapid acceleration, speeding, and idling. Generate driver scorecards and improve fleet safety with actionable insights.",
    image: "/placeholder.svg",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Comprehensive analytics with customizable reports, fuel consumption trends, trip history, and performance metrics to optimize your operations.",
    image: "/placeholder.svg",
  },
  {
    icon: History,
    title: "Route Playback",
    description: "Review historical routes with detailed playback. Analyze past trips, identify inefficiencies, and optimize future routes for cost savings.",
    image: "/placeholder.svg",
  },
  {
    icon: Bell,
    title: "Smart Alerts & Notifications",
    description: "Instant alerts for geofence breaches, speeding, maintenance due, and custom triggers. Stay informed via SMS, email, or push notifications.",
    image: "/placeholder.svg",
  },
  {
    icon: Languages,
    title: "Multi-Language Support",
    description: "Platform available in 18+ languages with regional customization. Support for multiple time zones and local currency for global operations.",
    image: "/placeholder.svg",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Platform Features
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4">
            Powerful Features for{" "}
            <span className="text-gradient">Modern Fleets</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to manage, monitor, and optimize your fleet operations in one platform.
          </p>
        </motion.div>

        {/* Features List */}
        <div className="space-y-24">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-2xl mb-6">
                  <feature.icon className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Image/Illustration */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="relative">
                  <div className="bg-card rounded-2xl p-8 card-shadow border border-border">
                    <div className="bg-gradient-to-br from-secondary/5 to-primary/5 rounded-xl aspect-video flex items-center justify-center">
                      <feature.icon className="w-24 h-24 text-secondary/30" />
                    </div>
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute -z-10 top-4 left-4 right-4 bottom-4 bg-secondary/10 rounded-2xl transform rotate-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
