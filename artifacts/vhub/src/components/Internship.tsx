import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code, BookOpen, Award, Briefcase, LayoutDashboard, Compass, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "Live Projects",
    description: "Work on real client projects instead of dummy assignments. Build a portfolio that stands out.",
    icon: Code,
  },
  {
    title: "Industry Mentors",
    description: "Learn directly from senior developers and tech leads working in top Silicon Valley companies.",
    icon: Users, // Will use BookOpen instead for variety
  },
  {
    title: "Certifications",
    description: "Earn globally recognized certificates upon successful completion of your internship tenure.",
    icon: Award,
  },
  {
    title: "Placement Assistance",
    description: "Get direct referrals, interview preparation, and resume building support from our HR team.",
    icon: Briefcase,
  },
  {
    title: "Learning Paths",
    description: "Structured curriculum tailored to your current skill level and future career aspirations.",
    icon: Compass,
  },
  {
    title: "Student Dashboard",
    description: "Track your progress, manage tasks, and access learning materials through our custom portal.",
    icon: LayoutDashboard,
  }
];

export default function Internship() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="internships" className="py-24 bg-[#0F172A] relative overflow-hidden" data-testid="internships-section">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/20 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-t from-purple-900/20 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Kickstart Your Career with <span className="text-blue-400">Real-World</span> Experience
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Our internship programs bridge the gap between academic learning and industry requirements. Step out of the classroom and into a professional tech environment.
            </p>
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full px-8 py-6 text-lg w-full sm:w-auto shadow-[0_0_20px_rgba(37,99,235,0.4)]">
              Join Internship Today
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-2/3 grid sm:grid-cols-2 gap-6"
          >
            {features.map((feature, idx) => {
              const Icon = feature.title === "Industry Mentors" ? BookOpen : feature.icon;
              return (
                <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4 text-blue-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
