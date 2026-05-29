import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, GraduationCap, Users, Mail, ShieldCheck, Briefcase, Award, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#0F172A] pt-32 pb-20 overflow-hidden flex items-center"
      data-testid="hero-section"
    >
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] mix-blend-screen pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] mix-blend-screen pointer-events-none animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center self-start px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
              <span className="text-xs font-medium text-blue-200">AI-Powered Technology & Career Ecosystem</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              Building Future Tech Careers & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
                AI-Powered Digital Solutions
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
              Providing IT Consulting, Custom Software Development, AI-powered SaaS Solutions, Internships, Technical Training and Placement Opportunities to build your future.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full group" data-testid="btn-explore">
                Explore Services
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full" data-testid="btn-internship">
                <GraduationCap className="mr-2 h-4 w-4" />
                Join Internship
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full" data-testid="btn-hire">
                <Users className="mr-2 h-4 w-4" />
                Hire Talent
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full" data-testid="btn-contact">
                <Mail className="mr-2 h-4 w-4" />
                Contact Us
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-6 pt-8 border-t border-white/10 mt-4">
              <div className="flex items-center text-sm font-medium text-slate-300">
                <ShieldCheck className="h-5 w-5 text-blue-400 mr-2" /> Industry Experts
              </div>
              <div className="flex items-center text-sm font-medium text-slate-300">
                <Briefcase className="h-5 w-5 text-purple-400 mr-2" /> Real-world Projects
              </div>
              <div className="flex items-center text-sm font-medium text-slate-300">
                <Award className="h-5 w-5 text-yellow-400 mr-2" /> Placement Support
              </div>
              <div className="flex items-center text-sm font-medium text-slate-300">
                <Zap className="h-5 w-5 text-blue-400 mr-2" /> AI-Powered Learning
              </div>
            </div>
          </motion.div>
          
          {/* Right Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Hologram behind dashboard */}
            <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full border border-blue-500/30 flex items-center justify-center animate-[spin_10s_linear_infinite]">
              <div className="w-48 h-48 rounded-full border border-purple-500/40 border-dashed flex items-center justify-center animate-[spin_15s_linear_infinite_reverse]">
                <div className="w-32 h-32 rounded-full bg-blue-900/40 blur-xl"></div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 z-20 text-blue-400 font-bold text-2xl tracking-widest animate-pulse drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">
              AI
            </div>

            {/* Dashboard UI */}
            <div className="relative z-10 w-full rounded-xl border border-white/10 bg-[#0F172A]/80 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col">
              {/* Dashboard Header */}
              <div className="h-12 border-b border-white/10 flex items-center px-4 justify-between bg-white/5">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="text-xs font-medium text-slate-400">V-HUB Dashboard | Welcome back, Innovator!</div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"></div>
              </div>
              
              <div className="flex flex-1 p-4 gap-4 h-[450px]">
                {/* Sidebar */}
                <div className="w-1/4 border-r border-white/10 pr-4 flex flex-col gap-2">
                  {['Overview', 'Internships', 'Students', 'Placements', 'Events', 'Trainings', 'Projects', 'Certificates'].map((item, i) => (
                    <div key={item} className={`px-3 py-2 rounded-md text-xs font-medium ${i === 0 ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' : 'text-slate-400 hover:bg-white/5 hover:text-white transition-colors'}`}>
                      {item}
                    </div>
                  ))}
                </div>
                
                {/* Main Content */}
                <div className="flex-1 flex flex-col gap-4">
                  {/* Stat Cards */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                      <div className="text-xs text-slate-400 mb-1">Active Internships</div>
                      <div className="text-xl font-bold text-white">150+</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                      <div className="text-xs text-slate-400 mb-1">Students Trained</div>
                      <div className="text-xl font-bold text-white">1200+</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                      <div className="text-xs text-slate-400 mb-1">Placement Rate</div>
                      <div className="text-xl font-bold text-green-400">98%</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                      <div className="text-xs text-slate-400 mb-1">Events This Month</div>
                      <div className="text-xl font-bold text-white">35+</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 flex-1">
                    {/* Learning Progress Donut */}
                    <div className="flex-1 bg-white/5 border border-white/10 rounded-lg p-4 flex flex-col items-center justify-center relative">
                      <div className="text-xs font-medium text-slate-300 absolute top-3 left-3">Learning Progress</div>
                      <svg viewBox="0 0 100 100" className="w-32 h-32 transform -rotate-90">
                        <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
                        <circle cx="50" cy="50" r="40" stroke="#3b82f6" strokeWidth="8" fill="none" strokeDasharray="251.2" strokeDashoffset="62.8" className="animate-[dash_2s_ease-out_forwards]" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center mt-4">
                        <span className="text-2xl font-bold text-white">75%</span>
                      </div>
                    </div>
                    
                    {/* Placement Bar Chart */}
                    <div className="flex-[1.5] bg-white/5 border border-white/10 rounded-lg p-4 flex flex-col justify-end relative">
                      <div className="text-xs font-medium text-slate-300 absolute top-3 left-3">Placement Overview</div>
                      <div className="flex items-end justify-between h-24 mt-8 gap-2">
                        {[40, 60, 45, 80, 75, 95].map((h, i) => (
                          <div key={i} className="w-full bg-blue-500/20 rounded-t-sm relative group hover:bg-blue-500/40 transition-colors" style={{ height: `${h}%` }}>
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-600 to-purple-500 rounded-t-sm" style={{ height: '100%' }}></div>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between mt-2 text-[10px] text-slate-400">
                        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
