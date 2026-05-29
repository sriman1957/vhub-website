import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Send, Code, Cpu, Database, Cloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Newsletter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-[#0F172A] relative overflow-hidden" data-testid="newsletter-section">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-purple-900/30"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          ref={ref}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-16 backdrop-blur-md overflow-hidden relative"
        >
          {/* Floating Icons */}
          <div className="absolute top-10 right-10 text-blue-500/20 animate-pulse">
            <Code size={64} />
          </div>
          <div className="absolute bottom-10 right-1/4 text-purple-500/20 animate-pulse" style={{ animationDelay: '1s' }}>
            <Cpu size={80} />
          </div>
          <div className="absolute top-1/2 right-20 text-emerald-500/20 animate-pulse" style={{ animationDelay: '2s' }}>
            <Database size={48} />
          </div>
          <div className="absolute bottom-20 right-10 text-cyan-500/20 animate-pulse" style={{ animationDelay: '1.5s' }}>
            <Cloud size={56} />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Stay Updated with V-HUB
              </h2>
              <p className="text-slate-400 text-lg mb-8 max-w-md">
                Get the latest news on technology trends, upcoming hackathons, new internship batches, and career opportunities delivered directly to your inbox.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input 
                    type="email" 
                    placeholder="Enter your email address" 
                    className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-slate-500 focus-visible:ring-blue-500"
                  />
                </div>
                <Button className="h-12 bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-md group">
                  Subscribe
                  <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <p className="text-xs text-slate-500 mt-4">
                We respect your privacy. No spam, ever.
              </p>
            </div>
            
            <div className="hidden lg:flex justify-end">
              {/* Abstract decoration replacing an image */}
              <div className="w-72 h-72 rounded-full bg-gradient-to-tr from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center p-8 backdrop-blur-sm">
                <div className="w-full h-full rounded-full border-2 border-dashed border-blue-400/30 flex items-center justify-center animate-[spin_20s_linear_infinite]">
                   <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 shadow-[0_0_40px_rgba(37,99,235,0.5)] animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
