import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { profile, socialLinks } from '@/data/portfolioData';

export default function Footer() {
  return (
    <footer className="mt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Left */}
            <div className="text-center sm:text-left">
              <p className="text-sm font-semibold text-zinc-200">{profile.name}</p>
              <p className="text-xs text-zinc-400 mt-0.5">{profile.title}</p>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2">
              {/* TODO: Update social links in src/data/portfolioData.ts → socialLinks */}
              {socialLinks.slice(0, 2).map((link) => {
                const icons: Record<string, typeof Github> = {
                  GitHub: Github,
                  LinkedIn: Linkedin,
                };
                const Icon = icons[link.name] ?? Mail;
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-gold-500 hover:border-gold-500/40 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
              <a
                href={`mailto:${profile.email}`}
                className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-gold-500 hover:border-gold-500/40 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-zinc-800 my-4" />

          {/* Copyright */}
          <p className="text-center text-[11px] text-zinc-500 flex items-center justify-center gap-1">
            Hecho con <Heart className="w-3 h-3 text-red-400" /> y React + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
