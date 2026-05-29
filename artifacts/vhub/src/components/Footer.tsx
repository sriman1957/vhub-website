import { Link } from "wouter";
import { Linkedin } from "lucide-react";
import { SiX, SiGithub, SiInstagram, SiYoutube } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] pt-20 pb-8 border-t border-white/10" data-testid="footer">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="flex flex-col mb-6 inline-block">
              <span className="text-3xl font-black tracking-tight text-white leading-none">
                V-HUB
              </span>
              <span className="text-[0.7rem] text-blue-400 font-medium tracking-wider uppercase mt-1">
                Building Careers, Software & AI Solutions
              </span>
            </Link>
            <p className="text-slate-400 mb-8 max-w-sm leading-relaxed">
              An AI-powered technology, innovation, learning and career development ecosystem serving students, startups, professionals, and enterprises.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-blue-600 hover:text-white transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-blue-400 hover:text-white transition-colors">
                <SiX size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-slate-700 hover:text-white transition-colors">
                <SiGithub size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-pink-600 hover:text-white transition-colors">
                <SiInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-red-600 hover:text-white transition-colors">
                <SiYoutube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">AI Products</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Programs</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Internships</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Training Programs</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Hackathons</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Placements</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Certifications</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Connect</h4>
            <ul className="space-y-4">
              <li className="text-slate-400">
                <span className="block text-slate-300 font-medium mb-1">Email</span>
                hello@v-hub.in
              </li>
              <li className="text-slate-400">
                <span className="block text-slate-300 font-medium mb-1">Phone</span>
                +91 98765 43210
              </li>
              <li className="text-slate-400">
                <span className="block text-slate-300 font-medium mb-1">Location</span>
                Hyderabad, India
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; 2025 V-HUB IT Consulting Services Pvt. Ltd. | Made with love in India
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
