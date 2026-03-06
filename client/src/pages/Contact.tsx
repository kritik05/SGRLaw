import { PageLayout } from "@/components/layout/PageLayout";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema, type InsertInquiry } from "@shared/schema";
import { useCreateInquiry } from "@/hooks/use-inquiries";

export default function Contact() {
  const createInquiry = useCreateInquiry();
  
  const form = useForm<InsertInquiry>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    }
  });

  const onSubmit = (data: InsertInquiry) => {
    createInquiry.mutate(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <PageLayout>
      {/* Header */}
      <section className="bg-primary pt-24 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-accent rounded-full opacity-10 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="gold-divider mx-auto mb-6"></div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 animate-slide-up">
            Contact <span className="gold-gradient-text">Us</span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto animate-slide-up-delayed font-light">
            Schedule a consultation to discuss your legal matters with absolute confidentiality and expert guidance.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-sm shadow-2xl border border-border/50 overflow-hidden flex flex-col lg:flex-row">
            
            {/* Contact Information Panel */}
            <div className="lg:w-2/5 bg-primary p-12 text-white relative overflow-hidden">
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/10 rounded-tl-full blur-2xl"></div>
              
              <h2 className="font-serif text-3xl font-bold mb-8 relative z-10">Get in Touch</h2>
              <p className="text-white/70 mb-12 font-light leading-relaxed relative z-10">
                We are available to evaluate your case and provide strategic legal direction. Reach out to us directly or fill out the form.
              </p>

              <div className="space-y-8 relative z-10">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-full shrink-0">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Chambers</h4>
                    <p className="text-white/70 text-sm leading-relaxed">
                      Supreme Court of India & <br />
                      High Court of Delhi<br />
                      New Delhi, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-full shrink-0">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone</h4>
                    <p className="text-white/70 text-sm">
                      +91 98765 43210<br />
                      +91 11 2345 6789
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-full shrink-0">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-white/70 text-sm">
                      contact@sgrlawoffice.com<br />
                      pka@sgrlawoffice.com
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-full shrink-0">
                    <Clock className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Working Hours</h4>
                    <p className="text-white/70 text-sm">
                      Monday - Saturday<br />
                      9:30 AM - 7:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Panel */}
            <div className="lg:w-3/5 p-12">
              <h3 className="font-serif text-2xl font-bold text-primary mb-8">Send an Inquiry</h3>
              
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Full Name</label>
                    <input 
                      {...form.register("name")}
                      className={`w-full px-4 py-3 bg-secondary/50 border ${form.formState.errors.name ? 'border-destructive' : 'border-border'} rounded focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 text-foreground`}
                      placeholder="John Doe"
                    />
                    {form.formState.errors.name && (
                      <p className="text-destructive text-xs mt-1">{form.formState.errors.name.message}</p>
                    )}
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Phone Number</label>
                    <input 
                      {...form.register("phone")}
                      className={`w-full px-4 py-3 bg-secondary/50 border ${form.formState.errors.phone ? 'border-destructive' : 'border-border'} rounded focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 text-foreground`}
                      placeholder="+91 98765 43210"
                    />
                    {form.formState.errors.phone && (
                      <p className="text-destructive text-xs mt-1">{form.formState.errors.phone.message}</p>
                    )}
                  </div>
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Email Address</label>
                  <input 
                    {...form.register("email")}
                    type="email"
                    className={`w-full px-4 py-3 bg-secondary/50 border ${form.formState.errors.email ? 'border-destructive' : 'border-border'} rounded focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 text-foreground`}
                    placeholder="john@example.com"
                  />
                  {form.formState.errors.email && (
                    <p className="text-destructive text-xs mt-1">{form.formState.errors.email.message}</p>
                  )}
                </div>

                {/* Message Input */}
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Case Details / Message</label>
                  <textarea 
                    {...form.register("message")}
                    rows={5}
                    className={`w-full px-4 py-3 bg-secondary/50 border ${form.formState.errors.message ? 'border-destructive' : 'border-border'} rounded focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 text-foreground resize-none`}
                    placeholder="Briefly describe your legal requirement..."
                  ></textarea>
                  {form.formState.errors.message && (
                    <p className="text-destructive text-xs mt-1">{form.formState.errors.message.message}</p>
                  )}
                </div>

                <button 
                  type="submit"
                  disabled={createInquiry.isPending}
                  className="w-full md:w-auto px-8 py-4 bg-primary text-white font-bold rounded hover:bg-primary/90 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed border border-transparent hover:border-accent"
                >
                  {createInquiry.isPending ? "Sending..." : "Submit Inquiry"}
                  <Send className="h-5 w-5 text-accent" />
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </PageLayout>
  );
}
