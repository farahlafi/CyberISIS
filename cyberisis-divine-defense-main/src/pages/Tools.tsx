import { useState } from "react";
import { Shield, AlertTriangle, CheckCircle2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const Tools = () => {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState<"weak" | "medium" | "strong" | null>(null);

  const checkPasswordStrength = (pwd: string) => {
    if (pwd.length < 6) return "weak";
    if (pwd.length < 10 || !/[A-Z]/.test(pwd) || !/[0-9]/.test(pwd)) return "medium";
    return "strong";
  };

  const getPasswordChecks = (pwd: string) => {
    return {
      length: pwd.length >= 12,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      number: /[0-9]/.test(pwd),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(pwd)
    };
  };

  const handlePasswordCheck = () => {
    const result = checkPasswordStrength(password);
    setStrength(result);
    
    if (result === "strong") {
      toast.success("Excellent! Your password is strong enough to protect your kingdom 👑");
    } else if (result === "medium") {
      toast.warning("Better, but still guessable. Add at least 12+ characters ⚠");
    } else {
      toast.error("Your password is weak. Try improving it with the tips below ⚠");
    }
  };

  const checks = password ? getPasswordChecks(password) : null;

  const strengthColors = {
    weak: "bg-destructive",
    medium: "bg-yellow-500",
    strong: "bg-green-500",
  };

  const strengthWidths = {
    weak: "w-1/3",
    medium: "w-2/3",
    strong: "w-full",
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-32 pb-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 glow">Security Tools</h1>
          <p className="text-xl text-muted-foreground">Test and improve your digital security</p>
        </div>

        <div className="max-w-2xl mx-auto space-y-8">
          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-primary" />
              <h2 className="text-2xl font-bold">Password Strength Checker</h2>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="password">Enter your password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="cyber-border"
                  placeholder="••••••••"
                />
              </div>

              {strength && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Strength:</span>
                    <span className="font-bold uppercase">{strength}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${strengthColors[strength]} ${strengthWidths[strength]}`}
                    />
                  </div>
                </div>
              )}

              {checks && (
                <div className="space-y-2 bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm font-semibold mb-2">Password Requirements:</p>
                  <div className="space-y-1.5">
                    <div className={`flex items-center gap-2 text-sm ${checks.length ? 'text-green-500' : 'text-muted-foreground'}`}>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${checks.length ? 'bg-green-500 border-green-500' : 'border-muted-foreground'}`}>
                        {checks.length && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                      At least 12 characters
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${checks.uppercase ? 'text-green-500' : 'text-muted-foreground'}`}>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${checks.uppercase ? 'bg-green-500 border-green-500' : 'border-muted-foreground'}`}>
                        {checks.uppercase && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                      Uppercase letters (A-Z)
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${checks.lowercase ? 'text-green-500' : 'text-muted-foreground'}`}>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${checks.lowercase ? 'bg-green-500 border-green-500' : 'border-muted-foreground'}`}>
                        {checks.lowercase && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                      Lowercase letters (a-z)
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${checks.number ? 'text-green-500' : 'text-muted-foreground'}`}>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${checks.number ? 'bg-green-500 border-green-500' : 'border-muted-foreground'}`}>
                        {checks.number && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                      Numbers (0-9)
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${checks.special ? 'text-green-500' : 'text-muted-foreground'}`}>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${checks.special ? 'bg-green-500 border-green-500' : 'border-muted-foreground'}`}>
                        {checks.special && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                      Special characters (!@#$%^&*)
                    </div>
                  </div>
                </div>
              )}

              <Button
                onClick={handlePasswordCheck}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Check Strength
              </Button>
            </div>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-8 h-8 text-secondary" />
              <h2 className="text-2xl font-bold">Phishing Awareness Demo</h2>
            </div>

            <div className="bg-muted/50 border border-border rounded-lg p-6 mb-4">
              <p className="text-sm mb-4">
                <span className="font-bold">From:</span> security@paypa1.com
              </p>
              <p className="mb-4">
                Dear User, Your account has been compromised. Click here immediately to verify your identity 
                or your account will be suspended within 24 hours.
              </p>
              <a href="#" className="text-primary underline" onClick={(e) => {
                e.preventDefault();
                toast.error("⚠ PHISHING DETECTED! Never click suspicious links!");
              }}>
                Verify Now →
              </a>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => toast.error("Correct! This is a phishing attempt. Notice the misspelled domain 'paypa1.com'")}
                variant="destructive"
                className="flex-1"
              >
                This is Phishing
              </Button>
              <Button
                onClick={() => toast.warning("Incorrect. Look for: fake domains, urgent language, suspicious links")}
                variant="outline"
                className="flex-1"
              >
                This is Legitimate
              </Button>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/50 rounded-xl p-6 text-center">
            <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-primary" />
            <h3 className="text-xl font-bold mb-2">Stay Protected</h3>
            <p className="text-muted-foreground">
              Use strong passwords, enable 2FA, and never click suspicious links
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tools;
