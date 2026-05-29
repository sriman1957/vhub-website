import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Full Stack Intern",
    company: "Now at Amazon",
    text: "The 6-month internship at V-HUB completely transformed my career. The live projects gave me the practical exposure that academic projects lacked. I secured a PPO even before my internship ended.",
    initials: "PS",
    color: "bg-purple-100 text-purple-700"
  },
  {
    name: "Rahul Verma",
    role: "Technical Lead",
    company: "TechCorp Solutions",
    text: "We partnered with V-HUB for our custom ERP development. Their consulting team brought Silicon Valley standards to our operations. The AI-integrated modules they built saved us thousands of hours.",
    initials: "RV",
    color: "bg-blue-100 text-blue-700"
  },
  {
    name: "Ananya Desai",
    role: "HR Director",
    company: "InnovateTech",
    text: "V-HUB's placement cell provides us with some of the most job-ready candidates we've ever interviewed. Their students don't just know syntax; they know how to build actual products.",
    initials: "AD",
    color: "bg-emerald-100 text-emerald-700"
  },
  {
    name: "Vikram Reddy",
    role: "AI/ML Trainee",
    company: "DataSci Labs",
    text: "The AI-Powered Learning curriculum is phenomenal. Learning complex ML algorithms from industry experts who actually deploy these models in production made all the difference.",
    initials: "VR",
    color: "bg-orange-100 text-orange-700"
  },
  {
    name: "Sneha Patel",
    role: "Founder",
    company: "StartUp Inc",
    text: "As an early-stage startup, we needed rapid prototyping. V-HUB's software development team built our MVP in record time, and their interns were so good we hired three of them full-time.",
    initials: "SP",
    color: "bg-pink-100 text-pink-700"
  },
  {
    name: "Karan Singh",
    role: "Student",
    company: "MERN Stack Program",
    text: "From zero coding knowledge to building full-stack web applications in 3 months. The mentorship and the student dashboard for tracking progress kept me highly accountable.",
    initials: "KS",
    color: "bg-cyan-100 text-cyan-700"
  }
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-white" data-testid="testimonials-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            What Our Community Says
          </h2>
          <p className="text-slate-600 text-lg">
            Hear from the students, professionals, and enterprises who have experienced the V-HUB difference.
          </p>
        </div>

        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-lg transition-shadow duration-300">
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 mb-8 leading-relaxed italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className={`font-bold ${t.color}`}>{t.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-sm text-slate-500 font-medium">{t.role} • {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
