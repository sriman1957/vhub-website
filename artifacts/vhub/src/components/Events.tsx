import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CalendarDays, Trophy, Lightbulb, Code, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const pills = [
  { name: "Hackathons", icon: Trophy },
  { name: "Workshops", icon: Users },
  { name: "Webinars", icon: CalendarDays },
  { name: "Coding Challenges", icon: Code },
  { name: "Innovation Competitions", icon: Lightbulb },
];

export default function Events() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Target date: 60 days from now
    const targetDate = new Date().getTime() + 60 * 24 * 60 * 60 * 1000;

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="events" className="py-24 bg-white" data-testid="events-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Learn. Compete. Innovate.
          </h2>
          <p className="text-slate-600 text-lg">
            Join our vibrant community events to network, showcase your skills, and win exciting prizes.
          </p>
        </div>

        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {pills.map((pill, idx) => (
            <div key={idx} className="flex items-center px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-slate-700 font-medium hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer">
              <pill.icon className="w-4 h-4 mr-2 text-blue-600" />
              {pill.name}
            </div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto rounded-3xl p-[1px] bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500"
        >
          <div className="bg-white rounded-[23px] p-8 md:p-12 relative overflow-hidden">
            {/* Glowing orb background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />
            
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center justify-between">
              <div>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold text-xs mb-6 border border-blue-200">
                  <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
                  UPCOMING EVENT
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  AI Innovation Hackathon 2025
                </h3>
                <p className="text-slate-600 mb-6 max-w-md">
                  Build the next generation of AI-powered solutions. Compete with top talent, get mentored by industry experts, and win from a prize pool of ₹5,00,000.
                </p>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8">
                  Register Now
                </Button>
              </div>

              <div className="flex gap-4 text-center">
                {Object.entries(timeLeft).map(([unit, value]) => (
                  <div key={unit} className="flex flex-col items-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-slate-900 text-white flex items-center justify-center text-2xl md:text-3xl font-bold shadow-lg mb-2">
                      {value.toString().padStart(2, '0')}
                    </div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{unit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
