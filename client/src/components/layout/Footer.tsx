import { Link } from "wouter";
import { Mail, Phone, MapPin, ChevronRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <img src="/logo.jpeg" alt="SGR Law Offices logo" className="h-10 w-10 object-cover" />
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-wider text-white">SGR Law Offices</span>
              </div>
            </Link>
            <p className="text-muted/70 text-sm leading-relaxed">
              Decades of uncompromising legal excellence. Specializing in commercial litigation, property disputes, and delivering justice with integrity and authority.
            </p>
            <p className="text-accent text-sm font-medium">
              We undertake pro bono cases for eligible clients.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white flex items-center gap-2">
              <span className="w-4 h-[2px] bg-accent"></span>
              Practice Areas
            </h4>
            <ul className="space-y-3 text-sm text-muted/70">
              {['Commercial Litigation', 'Property Disputes', 'Matrimonial Law', 'Corporate Advisory'].map(area => (
                <li key={area} className="flex items-center gap-2 hover:text-accent transition-colors cursor-pointer group">
                  <ChevronRight className="h-4 w-4 text-accent/50 group-hover:text-accent transition-colors" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white flex items-center gap-2">
              <span className="w-4 h-[2px] bg-accent"></span>
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-muted/70">
              <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/practice-areas" className="hover:text-accent transition-colors">Practice Areas</Link></li>
              <li><Link href="/news" className="hover:text-accent transition-colors">Latest News</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white flex items-center gap-2">
              <span className="w-4 h-[2px] bg-accent"></span>
              Contact
            </h4>
            <ul className="space-y-4 text-sm text-muted/70">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span>C-11, LGF, Panchsheel Enclave, Delhi, India, Delhi</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <span>+91 98739 35534</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <span>aggarwal_parveenkumar@yahoo.co.in</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted/50">
          <p>© {new Date().getFullYear()} SGR Law Offices. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
