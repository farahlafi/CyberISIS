import { Link, useLocation } from "react-router-dom";
import { Shield, Home, Wrench, BookOpen, Users, Mail, Lock } from "lucide-react";

const Navigation = () => {
  const location = useLocation();
  
  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/services", label: "Services", icon: Shield },
    { path: "/tools", label: "Tools", icon: Wrench },
    { path: "/blog", label: "Blog", icon: BookOpen },
    { path: "/about", label: "About Us", icon: Users },
    { path: "/contact", label: "Contact", icon: Mail },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <Lock className="w-8 h-8 text-secondary glow-gold" />
            <span className="text-2xl font-bold glow">CyberIsis</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 group ${
                    isActive 
                      ? "text-primary glow" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                    isActive ? "text-primary" : ""
                  }`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
          
          <Link
            to="/auth"
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/50 transition-all duration-300"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
