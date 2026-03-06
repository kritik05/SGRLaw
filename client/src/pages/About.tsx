import { PageLayout } from "@/components/layout/PageLayout";
import { Award, BookOpen, CheckCircle, Scale } from "lucide-react";

export default function About() {
  return (
    <PageLayout>
      {/* Header */}
      <section className="bg-primary pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://pixabay.com/get/ge58d8b07231c5df5d36b0c136339f2030c1d9d9720a19e873d1d093b25958fcee80de84bce719ff9c681d6c5320f47f9a306be1e2947b2bf786b89b7be3451f2_1280.jpg')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="gold-divider mb-6"></div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 animate-slide-up">
            About <span className="gold-gradient-text">SGR Law Office</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl animate-slide-up-delayed font-light">
            A legacy of 30 years marked by relentless pursuit of justice, setting legal precedents, and championing the rights of litigants.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-12">
              <div>
                <h2 className="font-serif text-4xl font-bold text-primary mb-6">Advocate Praveen Kumar Aggarwal</h2>
                <div className="prose prose-lg text-muted-foreground prose-p:leading-relaxed max-w-none">
                  <p>
                    With an illustrious career spanning three decades, Advocate Praveen Kumar Aggarwal stands as a pillar of legal excellence at the Delhi High Court. Having fought and argued over 10,000 cases across varied fields of law, his expertise is both deep and expansive.
                  </p>
                  <p>
                    His practice covers a wide spectrum of legal disciplines, bringing incisive strategic thinking to complex litigation. Whether handling corporate disputes or defending fundamental rights, his commitment to his clients remains absolute.
                  </p>
                </div>
              </div>

              {/* The Landmark PIL Section */}
              <div className="bg-secondary p-8 md:p-12 rounded-sm border border-border/50 shadow-inner relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-8 -mt-8 opacity-5">
                  <Scale className="w-64 h-64 text-primary" />
                </div>
                
                <h3 className="font-serif text-3xl font-bold text-primary mb-6 relative z-10">
                  Landmark Litigation: The Court Fees (Delhi Amendment) Act, 2026
                </h3>
                <div className="space-y-6 text-muted-foreground relative z-10">
                  <p>
                    Advocate Praveen Kumar Aggarwal played a pivotal role as the lead petitioner in the litigation that directly triggered the sweeping reforms in the <strong>Court Fees (Delhi Amendment) Act, 2026</strong>. 
                  </p>
                  
                  <div>
                    <h4 className="font-bold text-primary text-lg mb-2">1. The Legal Challenge (2022)</h4>
                    <p>Filing a Public Interest Litigation titled <em>Praveen Kumar Aggarwal vs. Government of NCT of Delhi</em>, he challenged Section 16A of the Court Fees Act, 1870, exposing its arbitrary nature.</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-primary text-lg mb-2">2. The Argument of Discrimination</h4>
                    <p>He successfully argued that the existing law unfairly penalized private settlements. While court-mandated mediations received a 100% court fee refund, private amicable settlements only received 50%. This discrepancy violated the constitutional right to equality.</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-primary text-lg mb-2">3. Impact & Legislation</h4>
                    <p>The Delhi Government conceded to the discrimination highlighted in the PIL. Consequently, Section 16A was repealed, and the 2026 Amendment Act was passed to ensure a uniform <strong>100% refund for all amicable settlements</strong>, drastically reducing financial burdens on litigants and incentivizing early resolution.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar - Stats */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-primary text-white p-8 rounded-sm shadow-xl">
                <h3 className="font-serif text-2xl font-bold mb-8 flex items-center gap-3">
                  <Award className="text-accent" /> Professional Highlights
                </h3>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="p-2 bg-white/10 rounded shrink-0">
                      <BookOpen className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">30 Years</h4>
                      <p className="text-white/70 text-sm">Of Unbroken Legal Practice</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="p-2 bg-white/10 rounded shrink-0">
                      <Scale className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">10,000+</h4>
                      <p className="text-white/70 text-sm">Cases Fought & Argued</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="p-2 bg-white/10 rounded shrink-0">
                      <CheckCircle className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Landmark PIL</h4>
                      <p className="text-white/70 text-sm">Changed Delhi Court Fee Act 2026</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>
    </PageLayout>
  );
}
