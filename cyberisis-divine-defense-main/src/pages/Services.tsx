import { Shield, Eye, Lock, FileText, Globe } from "lucide-react";
import Navigation from "@/components/Navigation";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const Services = () => {
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [userIssue, setUserIssue] = useState("");
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");

  const services = [
    {
      icon: Shield,
      title: "Penetration Testing & Incident Response",
      description: "Simulated attacks to identify weaknesses, and immediate response strategies to protect your system during real threats.",
      fullDescription: "Our incident response team provides immediate assistance when you face security threats. We simulate real-world attacks to identify vulnerabilities before hackers exploit them.",
      placeholder: "Describe your security incident (e.g., suspicious email, hacked account, strange login activity)...",
      tips: ["Change all passwords immediately", "Enable two-factor authentication", "Run a complete malware scan", "Monitor account activity", "Contact your IT department"]
    },
    {
      icon: Eye,
      title: "SOC Analysis & Cybersecurity Consulting",
      description: "Monitoring, detection, and tailored security strategies for organizations and individuals.",
      fullDescription: "Our Security Operations Center monitors threats 24/7 and provides expert consulting to build robust security strategies for your organization.",
      placeholder: "Tell us about your security needs or concerns...",
      tips: ["Implement continuous monitoring", "Establish incident response procedures", "Regular security audits", "Employee training programs", "Update security policies"]
    },
    {
      icon: Lock,
      title: "Password Strength Checker & Blog",
      description: "Simple tools and articles to help you create strong passwords and stay updated with cyber trends.",
      fullDescription: "Access our password strength tools and educational resources to improve your security practices and stay informed about the latest cyber threats.",
      placeholder: "What security topics would you like to learn more about?",
      tips: ["Use 12+ character passwords", "Mix uppercase, lowercase, numbers, and symbols", "Avoid personal information", "Use unique passwords for each account", "Consider a password manager"]
    },
    {
      icon: FileText,
      title: "Phishing Simulations & Security Assessment",
      description: "Interactive simulations to recognize phishing attempts and evaluate your security readiness.",
      fullDescription: "Train your team to identify phishing attempts through realistic simulations and comprehensive security assessments.",
      placeholder: "Describe any suspicious messages or activities you've encountered...",
      tips: ["Check sender email carefully", "Hover over links before clicking", "Look for spelling errors", "Verify urgent requests through other channels", "Never share passwords via email"]
    },
    {
      icon: Globe,
      title: "Web Design Security Report",
      description: "Analyzing websites to detect vulnerabilities and recommend improvements.",
      fullDescription: "We analyze your website's security posture and provide detailed reports with actionable recommendations to protect your digital presence.",
      placeholder: "Share your website URL or describe security concerns...",
      tips: ["Keep software updated", "Use HTTPS everywhere", "Implement strong authentication", "Regular security scans", "Secure API endpoints"]
    },
  ];

  const handleSubmit = (index: number) => {
    if (!userIssue.trim()) {
      toast.error("Please describe your issue");
      return;
    }
    
    if (!userName.trim()) {
      toast.error("Please enter your name");
      return;
    }
    
    if (!userEmail.trim() || !userEmail.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    
    toast.success("Thank you! Our CyberIsis team will contact you soon.");
    
    // Clear form
    setUserIssue("");
    setUserName("");
    setUserEmail("");
    setUserPhone("");
    setSelectedService(null);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-32 pb-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 glow">Our Services</h1>
          <p className="text-xl text-muted-foreground">Comprehensive cybersecurity solutions for the modern age</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              onClick={() => setSelectedService(index)}
              className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary transition-all duration-300 group hover:scale-105 hover:shadow-xl hover:shadow-primary/20 cursor-pointer"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:animate-pulse-glow">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>

        <Dialog open={selectedService !== null} onOpenChange={() => setSelectedService(null)}>
          <DialogContent className="max-w-2xl">
            {selectedService !== null && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-3 text-2xl">
                    <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
                      {(() => {
                        const ServiceIcon = services[selectedService].icon;
                        return <ServiceIcon className="w-6 h-6 text-primary" />;
                      })()}
                    </div>
                    {services[selectedService].title}
                  </DialogTitle>
                  <DialogDescription className="text-base pt-4">
                    {services[selectedService].fullDescription}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 pt-4">
                  <div>
                    <Label htmlFor="issue" className="text-base">Describe your issue</Label>
                    <Textarea
                      id="issue"
                      value={userIssue}
                      onChange={(e) => setUserIssue(e.target.value)}
                      placeholder={services[selectedService].placeholder}
                      className="min-h-[120px] mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="name" className="text-base">Your Name</Label>
                    <Input
                      id="name"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-base">Your Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-base">Your Phone Number (Optional)</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      placeholder="Enter your phone number"
                      className="mt-2"
                    />
                  </div>

                  <Button
                    onClick={() => handleSubmit(selectedService)}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Send
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Services;
