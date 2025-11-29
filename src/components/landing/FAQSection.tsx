import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "How does FleetPulse GPS tracking work?",
    answer: "FleetPulse uses advanced GPS devices installed in your vehicles that transmit real-time location data to our cloud platform. You can access this information through our web dashboard or mobile app, giving you complete visibility of your fleet 24/7.",
  },
  {
    question: "What types of vehicles can be tracked?",
    answer: "FleetPulse supports tracking for all types of vehicles including cars, trucks, buses, motorcycles, heavy machinery, and even marine vessels. Our versatile GPS devices can be installed in any vehicle with a power source.",
  },
  {
    question: "Is there a minimum fleet size requirement?",
    answer: "No, there's no minimum requirement. Whether you have a single vehicle or thousands, FleetPulse scales to meet your needs. Our Starter plan is perfect for small fleets, while our Enterprise plan handles unlimited vehicles.",
  },
  {
    question: "How accurate is the GPS tracking?",
    answer: "Our GPS tracking provides accuracy within 2-5 meters under normal conditions. We use advanced multi-constellation GNSS technology combining GPS, GLONASS, and Galileo signals for optimal accuracy.",
  },
  {
    question: "Can I integrate FleetPulse with my existing systems?",
    answer: "Yes! FleetPulse offers robust API access and pre-built integrations with popular ERP systems, dispatch software, and accounting tools. Our Enterprise plan includes custom integration support.",
  },
  {
    question: "What happens if a vehicle loses GPS signal?",
    answer: "Our devices store data locally when connectivity is lost and automatically sync when connection is restored. You'll never lose tracking data, and we'll alert you about extended connectivity issues.",
  },
  {
    question: "How long does installation take?",
    answer: "Professional installation typically takes 30-60 minutes per vehicle. We offer self-install options for simpler devices, or our certified technicians can handle the installation at your location.",
  },
  {
    question: "Is my fleet data secure?",
    answer: "Absolutely. We use enterprise-grade encryption (AES-256) for all data transmission and storage. Our platform is SOC 2 Type II certified and compliant with GDPR and other data protection regulations.",
  },
  {
    question: "Do you offer customer support?",
    answer: "Yes, we provide comprehensive support. Starter plans include email support, Professional plans add priority support, and Enterprise customers get 24/7 phone support with a dedicated account manager.",
  },
  {
    question: "Can I try FleetPulse before committing?",
    answer: "Yes! We offer a 14-day free trial on all plans with no credit card required. You can also schedule a personalized demo with our team to see the platform in action.",
  },
];

export function FAQSection() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4">
            Frequently Asked{" "}
            <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Find answers to common questions about FleetPulse and our services.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-card"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-5 text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Still Need Help */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <Button className="bg-cta-gradient hover:opacity-90 text-accent-foreground font-semibold">
            <MessageCircle className="mr-2 w-5 h-5" />
            Chat with Support
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
