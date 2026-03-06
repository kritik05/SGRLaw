import { PageLayout } from "@/components/layout/PageLayout";
import { 
  Building2, 
  Users, 
  Home as HomeIcon, 
  FileSignature, 
  Briefcase, 
  Scale, 
  Gavel,
  ShieldAlert
} from "lucide-react";

export default function PracticeAreas() {
  const practices = [
    {
      title: "Commercial Litigation",
      icon: Building2,
      desc: "Robust representation in complex business disputes, contractual breaches, corporate fraud, and shareholder conflicts. We protect your business interests with aggressive litigation strategies.",
    },
    {
      title: "Matrimonial & Family Law",
      icon: Users,
      desc: "Handling sensitive family matters including divorce proceedings, child custody, alimony, and domestic violence cases with absolute discretion and fierce advocacy.",
    },
    {
      title: "Property & Real Estate Disputes",
      icon: HomeIcon,
      desc: "Expert resolution of land disputes, landlord-tenant conflicts, title disputes, and real estate litigation to secure your valuable assets.",
    },
    {
      title: "Constitutional Law & PILs",
      icon: FileSignature,
      desc: "Championing public interest and defending fundamental rights. A legacy of filing landmark petitions that shape legislative reform.",
    },
    {
      title: "Corporate Advisory",
      icon: Briefcase,
      desc: "Strategic counsel for corporate governance, regulatory compliance, mergers, and protecting companies against statutory liabilities.",
    },
    {
      title: "Civil Litigation",
      icon: Scale,
      desc: "Comprehensive civil law services encompassing recovery suits, injunctions, specific performance, and defamation claims.",
    },
    {
      title: "Arbitration & Mediation",
      icon: Gavel,
      desc: "Efficient alternative dispute resolution. Navigating out-of-court settlements to save time and resources while maximizing client outcomes.",
    },
    {
      title: "Criminal Defense",
      icon: ShieldAlert,
      desc: "Diligent defense in white-collar crimes, economic offenses, and select criminal proceedings at the High Court level.",
    }
  ];

  return (
    <PageLayout>
      <section className="bg-primary pt-24 pb-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="gold-divider mx-auto mb-6"></div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 animate-slide-up">
            Our <span className="gold-gradient-text">Practice Areas</span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto animate-slide-up-delayed font-light">
            Comprehensive legal expertise tailored to deliver decisive victories across diverse domains of law.
          </p>
        </div>
      </section>

      <section className="py-24 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practices.map((practice, idx) => (
              <div 
                key={idx} 
                className="bg-white p-10 shadow-lg shadow-black/5 hover:shadow-2xl transition-all duration-300 group rounded-sm border border-transparent hover:border-accent/20 hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary rounded-bl-full -mr-16 -mt-16 group-hover:bg-accent/10 transition-colors duration-500 z-0"></div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center mb-8 group-hover:bg-accent transition-colors duration-300">
                    <practice.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-primary mb-4">{practice.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {practice.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
