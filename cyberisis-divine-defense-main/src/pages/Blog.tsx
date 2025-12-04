import { Scroll, Shield, Sparkles, ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const Blog = () => {
  const [selectedArticle, setSelectedArticle] = useState<number | null>(null);

  const articles = [
    {
      icon: Shield,
      title: "The Power of Strong Passwords",
      excerpt: "Learn how to create unbreakable passwords that protect your digital assets from cyber threats.",
      date: "March 15, 2024",
      content: `In today's digital age, your password is the first line of defense against cyber threats. Weak passwords are easy to guess, making you vulnerable to hackers who can access your personal information, financial accounts, and sensitive data.

A strong password should be at least 12 characters long and include a mix of uppercase and lowercase letters, numbers, and special characters. This combination makes it exponentially harder for attackers to crack your password using brute force methods.

Avoid using personal information like your birthday, name, or common words that can be found in a dictionary. Hackers often use sophisticated tools that can quickly test millions of password combinations, especially those based on publicly available information.

Consider using a password manager to generate and store unique, complex passwords for each of your accounts. This way, you only need to remember one master password while maintaining strong security across all your online presence.

Remember, a strong password is not just a key — it's your shield against attackers. Taking the time to create and maintain strong passwords is one of the most effective ways to protect your digital kingdom.`
    },
    {
      icon: Scroll,
      title: "Top 5 Ways Hackers Trick You",
      excerpt: "Discover the latest techniques hackers use and how to shield yourself from digital threats.",
      date: "March 10, 2024",
      content: `Hackers don't always rely on advanced technical tools to breach your security. Often, they exploit human psychology and common mistakes. Understanding these tactics can help you stay one step ahead of cybercriminals.

**1. Phishing Emails**
Fake messages that appear to come from legitimate sources, asking for your login details or personal information. Always verify the sender's email address and be suspicious of urgent requests.

**2. Fake Websites**
Websites that look identical to real ones but are designed to steal your data. Check the URL carefully and look for HTTPS in the address bar.

**3. Social Engineering**
Hackers pretending to be someone you trust — a colleague, friend, or authority figure — to manipulate you into sharing sensitive information. Always verify identities through multiple channels.

**4. Weak Passwords**
Reusing the same password across multiple accounts makes you an easy target. If one account is compromised, all your accounts become vulnerable.

**5. Malicious Links**
Links in emails or messages that install hidden malware on your device when clicked. Hover over links to preview the destination before clicking, and never download attachments from unknown sources.

By staying aware and cautious, you can avoid most of these traps. Remember: when something seems too urgent or too good to be true, it probably is. Take your time to verify before you act.`
    },
    {
      icon: Sparkles,
      title: "Isis: From Ancient Protector to Cyber Guardian",
      excerpt: "Explore how the Egyptian goddess Isis inspires modern cybersecurity practices and protection.",
      date: "March 5, 2024",
      content: `In ancient Egyptian mythology, Isis was revered as the goddess of protection, magic, and wisdom. She was known for guarding kings and their kingdoms from harm, using her magical powers to ward off enemies and heal the wounded.

The symbolism of Isis resonates powerfully in our modern digital age. Just as Isis protected the pharaohs and their realms with vigilance and wisdom, CyberIsis embodies these same principles in the realm of cybersecurity.

**Protection Through Knowledge**
Isis was celebrated for her vast knowledge and magical abilities. Similarly, cybersecurity relies on deep understanding of threats and the wisdom to implement effective defenses. Knowledge truly is power in the digital kingdom.

**Vigilant Guardian**
Isis never rested in her duty to protect those under her care. Modern cybersecurity requires the same constant vigilance — monitoring systems 24/7, staying alert to new threats, and responding swiftly to incidents.

**Healing and Recovery**
When harm occurred, Isis possessed the power to heal and restore. In cybersecurity, incident response and recovery plans serve the same purpose, helping organizations bounce back from attacks and restore normal operations.

**CyberIsis Mission**
Following Isis's legacy, CyberIsis combines ancient symbolism with cutting-edge technology to safeguard your digital kingdom. Our mission is to provide the same level of protection, wisdom, and care that Isis offered to the ancient pharaohs — but for your modern digital assets.

Just as Isis was the ultimate protector in ancient times, CyberIsis stands as your guardian in the digital age, watching over your data, privacy, and online security with the same dedication and power.`
    },
  ];

  if (selectedArticle !== null) {
    const article = articles[selectedArticle];
    return (
      <div className="min-h-screen">
        <Navigation />
        
        <div className="container mx-auto px-4 pt-32 pb-16">
          <div className="max-w-4xl mx-auto">
            <Button
              onClick={() => setSelectedArticle(null)}
              variant="ghost"
              className="mb-8 hover:text-primary"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>

            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-8 md:p-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center">
                  <article.icon className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold glow mb-2">{article.title}</h1>
                  <time className="text-sm text-secondary glow-gold">{article.date}</time>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                {article.content.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="mb-4 text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-32 pb-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 glow">Blog</h1>
          <p className="text-xl text-muted-foreground">Knowledge is the first line of defense</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {articles.map((article, index) => (
            <article
              key={index}
              onClick={() => setSelectedArticle(index)}
              className="bg-gradient-to-r from-card/80 to-card/40 backdrop-blur-sm border border-border rounded-xl p-8 hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 cursor-pointer group animate-fade-in"
            >
              <div className="flex items-start gap-6">
                <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:animate-pulse-glow">
                  <article.icon className="w-8 h-8 text-primary" />
                </div>
                
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3 glow group-hover:text-primary transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-muted-foreground mb-4">{article.excerpt}</p>
                  <time className="text-sm text-secondary glow-gold">{article.date}</time>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
