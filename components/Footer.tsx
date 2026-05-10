import { Github, Instagram, Linkedin, Mail, Send, Sparkles } from "lucide-react";
import { navItems, siteConfig } from "@/lib/site";

const footerLinks = ["Terms", "Privacy", "Contact"];
const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/ankit_soni_gt?igsh=MXQ0dW9sb253NDh6eg%3D%3D&utm_source=qr",
    icon: Instagram
  },
  {
    label: "Telegram",
    href: "https://t.me/Pokeseller_pg",
    icon: Send
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ankit-kumar-soni?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    icon: Linkedin
  },
  {
    label: "GitHub",
    href: "https://github.com/ankitkumar-soni",
    icon: Github
  }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.7fr]">
          <div>
            <a href="#top" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl border border-cyan-200/25 bg-cyan-200/10">
                <Sparkles className="h-5 w-5 text-cyan-200" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold text-white">{siteConfig.name}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">{siteConfig.description}</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Platform</h2>
            <div className="mt-4 grid gap-3">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="text-sm text-slate-400 transition hover:text-cyan-100">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Company</h2>
            <div className="mt-4 grid gap-3">
              {footerLinks.map((item) => (
                <a key={item} href="#" className="text-sm text-slate-400 transition hover:text-cyan-100">
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Social</h2>
            <div className="mt-4 flex gap-2">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    target="_blank"
                    rel="noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-slate-300 transition hover:border-cyan-200/40 hover:text-cyan-100"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
              <a
                href="mailto:Ankitarmed@gmail.com"
                aria-label="Email ClothFit AI"
                className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-slate-300 transition hover:border-cyan-200/40 hover:text-cyan-100"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} ClothFit AI. All rights reserved.</p>
          <p>AI fashion visualization for modern commerce teams.</p>
        </div>
      </div>
    </footer>
  );
}
