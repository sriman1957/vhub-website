import { useEffect, useState, useRef } from "react";
import { Users, GraduationCap, Building2, Briefcase, Calendar, CheckCircle } from "lucide-react";
import { useInView } from "framer-motion";

const stats = [
  { id: 1, label: "Students Trained", value: 1200, suffix: "+", icon: Users },
  { id: 2, label: "Internships Completed", value: 500, suffix: "+", icon: GraduationCap },
  { id: 3, label: "Placement Success", value: 98, suffix: "%", icon: CheckCircle },
  { id: 4, label: "Corporate Clients", value: 250, suffix: "+", icon: Building2 },
  { id: 5, label: "Projects Delivered", value: 750, suffix: "+", icon: Briefcase },
  { id: 6, label: "Events Conducted", value: 35, suffix: "+", icon: Calendar },
];

function AnimatedCounter({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="py-16 bg-white border-b border-gray-100" data-testid="stats-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center justify-center p-4">
              <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <stat.icon className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-1">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
