import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll protect your inquiry with utmost security.");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-32 pb-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 glow">Contact Us</h1>
          <p className="text-xl text-muted-foreground">
            Have questions or ideas? Reach out to CyberIsis – we are here to help protect your digital kingdom.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold">Email</h3>
              </div>
              <a href="mailto:contact@cyberisis.com" className="text-primary hover:underline">
                contact@cyberisis.com
              </a>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-secondary glow-gold" />
                <h3 className="text-xl font-bold">Location</h3>
              </div>
              <p className="text-muted-foreground">
                Protecting the digital realm from everywhere
              </p>
            </div>

            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm border border-primary/50 rounded-xl p-6">
              <div className="aspect-square rounded-lg bg-card/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 relative">
                    <div className="absolute inset-0 bg-secondary/20 rounded-full animate-pulse"></div>
                    <div className="absolute inset-4 bg-secondary/40 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }}></div>
                    <div className="absolute inset-8 bg-secondary rounded-full glow-gold"></div>
                  </div>
                  <p className="text-secondary font-bold glow-gold">CyberIsis HQ</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="cyber-border focus:shadow-lg focus:shadow-primary/20"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="cyber-border focus:shadow-lg focus:shadow-primary/20"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="cyber-border focus:shadow-lg focus:shadow-primary/20 min-h-[150px]"
                  placeholder="How can we help protect your digital kingdom?"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/50 animate-pulse-glow"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
