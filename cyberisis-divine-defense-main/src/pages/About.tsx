import { Target, Heart, Sparkles, Users } from "lucide-react";
import Navigation from "@/components/Navigation";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-32 pb-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 glow">About CyberIsis</h1>
          <p className="text-xl text-muted-foreground">The Guardian of Your Digital Kingdom</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold glow">Who We Are</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              CyberIsis is a student-driven cybersecurity project that combines technology with mythology 
              to deliver awareness, protection, and interactive learning. We believe that cybersecurity 
              should be accessible, engaging, and empowering for everyone.
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold glow">Our Mission</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To make cybersecurity knowledge simple, engaging, and accessible for everyone. 
              We strive to protect digital lives through education, innovative tools, and community engagement.
            </p>
          </div>

          <div className="bg-gradient-to-r from-secondary/20 to-primary/20 backdrop-blur-sm border border-secondary/50 rounded-xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-8 h-8 text-secondary glow-gold" />
              <h2 className="text-3xl font-bold glow-gold">Why Isis?</h2>
            </div>
            <p className="text-lg text-foreground leading-relaxed mb-4">
              In ancient mythology, Isis was known as the protector of kings and the goddess of magic. 
              She possessed powerful healing abilities and was revered for her wisdom and protective nature.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              Inspired by her role, <span className="text-secondary font-bold glow-gold">CyberIsis</span> serves 
              as a digital guardian for modern users, combining ancient wisdom with cutting-edge technology 
              to protect the digital realm.
            </p>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold glow">Our Team</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A passionate group of innovators exploring creative ways to educate and secure the digital world. 
              We are students, developers, and cybersecurity enthusiasts united by a common goal: 
              making the internet a safer place for everyone.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
