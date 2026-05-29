import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users2, Code2, Cpu, Rocket, Briefcase, Zap } from "lucide-react";

const features = [
  {
    title: "Industry Experts",
    description: "Learn from and collaborate with seasoned professionals who bring real-world Silicon Valley experience to every project.",
    icon: Users2,
  },
  {
    title: "Real-Time Projects",
    description: "We don't do theoretical exercises. You'll build and deploy actual products used by real businesses.",
    icon: Code2,
  },
  {
    title: "AI-Powered Learning",
    description: "Our curriculum and tools are augmented with the latest AI technologies to accelerate your growth and efficiency.",
    icon: Cpu,
  },
  {
    title: "Placement Support",
    description: "Dedicated HR professionals working round the clock to connect you with top-tier product and service companies.",
    icon: Briefcase,
  },
  {
    title: "Career Guidance",
    description: "Personalized mentorship to help you navigate your career path, from resume building to salary negotiation.",
    icon: Rocket,
  },
  {
    title: "Innovation-Driven Ecosystem",
    description: "A culture that rewards out-of-the-box thinking, hacking, and building solutions that actually matter.",
    icon: Zap,
  }
];

export default function WhyVHub() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="whyvhub" className="py-24 bg-[#F8FAFC]" data-testid="whyvhub-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Why Choose V-HUB?
          </h2>
          <p className="text-slate-600 text-lg">
            We are more than just a training institute or a consulting firm. We are a comprehensive ecosystem designed for massive career acceleration.
          </p>
        </div>

        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
