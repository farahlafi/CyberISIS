import { Shield, Lock, Globe, Eye } from "lucide-react";

const FloatingSymbols = () => {
  const symbols = [
    { Icon: Shield, delay: 0 },
    { Icon: Lock, delay: 5 },
    { Icon: Globe, delay: 10 },
    { Icon: Eye, delay: 15 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-10">
      {symbols.map((symbol, index) => (
        <div
          key={index}
          className="absolute animate-float"
          style={{
            left: `${(index * 25) % 100}%`,
            animationDelay: `${symbol.delay}s`,
          }}
        >
          <symbol.Icon className="w-16 h-16 text-primary" />
        </div>
      ))}
    </div>
  );
};

export default FloatingSymbols;
