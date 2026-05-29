import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, MonitorSmartphone, Bot, Users, GraduationCap, BookOpen, ArrowRight } from "lucide-react";

const services = [
  {
    id: 1,
    title: "IT Consulting Services",
    description: "Strategic technology guidance to transform and scale your business operations.",
    bullets: ["Digital Transformation", "Cloud Consulting", "Architecture Design", "Process Automation"],
    icon: MonitorSmartphone,
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    title: "Custom Software Development",
    description: "Robust, scalable, and secure software solutions tailored to your unique needs.",
    bullets: ["Web Applications", "Mobile Apps", "Enterprise Software", "CRM & ERP"],
    icon: Code2,
    color: "from-purple-500 to-indigo-500"
  },
  {
    id: 3,
    title: "AI-Powered SaaS Solutions",
    description: "Intelligent software products that leverage AI to drive efficiency and insights.",
    bullets: ["AI Testing Platforms", "AI Automation", "Analytics Dashboards", "AI Assistants"],
    icon: Bot,
    color: "from-fuchsia-500 to-pink-500"
  },
  {
    id: 4,
    title: "Recruitment & Placement",
    description: "Connecting top-tier tech talent with forward-thinking enterprises.",
    bullets: ["Talent Acquisition", "Campus Hiring", "Placement Support", "Technical Assessment"],
    icon: Users,
    color: "from-orange-500 to-amber-500"
  },
  {
    id: 5,
    title: "Technical Skill Development",
    description: "Comprehensive training in in-demand technologies to build future-ready careers.",
    bullets: ["MERN Stack", "Java & Python Full Stack", "AI & ML", "Data Science & DevOps"],
    icon: BookOpen,
    color: "from-emerald-500 to-teal-500"
  },
  {
    id: 6,
    title: "Job-Oriented Training",
    description: "Practical, project-based learning designed specifically to land your dream job.",
    bullets: ["Industry-focused learning", "Real-time projects", "Certifications", "Placement prep"],
    icon: GraduationCap,
    color: "from-blue-600 to-blue-800"
  }
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="services" className="py-24 bg-[#F8FAFC]" data-testid="services-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-4">
            OUR SERVICES
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            End-to-End Solutions for Your <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              Business & Career
            </span>
          </h2>
          <p className="text-slate-600 text-lg">
            We provide a comprehensive ecosystem of technology services, from building enterprise software to training the talent that runs it.
          </p>
        </div>

        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div 
              key={service.id} 
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-6 shadow-md`}>
                <service.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2 mb-8">
                {service.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-center text-sm text-slate-700 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <a href="#" className="inline-flex items-center font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                Learn More
                <ArrowRight className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
