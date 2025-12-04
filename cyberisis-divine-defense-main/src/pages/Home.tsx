import { Link } from "react-router-dom";
import { Shield, Lock, Globe, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import FloatingSymbols from "@/components/FloatingSymbols";

const Home = () => {
  const features = [
    { Icon: Shield, label: "Shield Protection" },
    { Icon: Lock, label: "Secure Lock" },
    { Icon: Globe, label: "Network Security" },
    { Icon: Eye, label: "Threat Detection" },
  ];

  return (
    <div className="min-h-screen relative">
      <Navigation />
      <FloatingSymbols />
      
      <div className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 typing-effect inline-block glow">
            Protecting your Digital Kingdom
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            CyberIsis is a cybersecurity initiative inspired by the Egyptian goddess Isis, 
            symbol of protection and magic. Our mission is to safeguard users' digital lives, 
            raise awareness, and provide interactive tools that make security accessible to everyone.
          </p>
          <Link to="/services">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/50 animate-pulse-glow text-lg px-8 py-6"
            >
              Start Protection Now
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-105"
            >
              <feature.Icon className="w-12 h-12 mx-auto mb-3 text-primary" />
              <p className="text-sm font-medium text-center">{feature.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
