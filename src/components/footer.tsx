import { Github, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";
import { Icons } from "./icons";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Icons.logo className="h-6 w-6" />
          <p className="text-center text-sm leading-loose md:text-left">
            “If you want to find the secrets of the universe, think in terms of energy, frequency and vibration.”
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="https://github.com/astromanreal" target="_blank" rel="noopener noreferrer">
            <Github className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
          </Link>
          <Link href="https://x.com/Sathyamsarthak" target="_blank" rel="noopener noreferrer">
            <Twitter className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
          </Link>
          <Link href="https://instagram.com/srishikharji" target="_blank" rel="noopener noreferrer">
            <Instagram className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
          </Link>
          <Link href="https://www.linkedin.com/in/manish-pandey-951450203/" target="_blank" rel="noopener noreferrer">
            <Linkedin className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
          </Link>
          <Link href="https://www.youtube.com/@the_astroman" target="_blank" rel="noopener noreferrer">
            <Youtube className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
