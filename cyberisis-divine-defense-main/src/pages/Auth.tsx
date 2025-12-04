import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const Auth = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Welcome back, Guardian!");
    navigate("/");
  };

  const handleGuest = () => {
    toast.info("Entering as Guest - Limited Protection Mode");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background"></div>
      
      <div className="relative z-10 w-full max-w-md p-8">
        <div className="bg-card/50 backdrop-blur-xl border border-border rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-primary/10 rounded-full mb-4 animate-pulse-glow">
              <Lock className="w-16 h-16 text-secondary glow-gold" />
            </div>
            <h1 className="text-3xl font-bold mb-2 glow">Welcome to CyberIsis</h1>
            <p className="text-muted-foreground">Your Guardian of Digital Security</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="cyber-border focus:shadow-lg focus:shadow-primary/20"
                placeholder="guardian@cyberisis.com"
                required
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="cyber-border focus:shadow-lg focus:shadow-primary/20 pr-10"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/50 transition-all duration-300"
            >
              <Lock className="w-4 h-4 mr-2" />
              Login
            </Button>
          </form>

          <div className="mt-6">
            <Button
              onClick={handleGuest}
              variant="outline"
              className="w-full border-secondary text-secondary hover:bg-secondary/10 hover:text-secondary transition-all duration-300"
            >
              Continue as Guest
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Just like Isis protected the Pharaohs, we protect your data.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
