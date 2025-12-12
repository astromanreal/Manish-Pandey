import Link from "next/link";
import { Icons } from "./icons";
import { cn } from "@/lib/utils";
import { Github, MoreVertical, Youtube, FolderGit2, Star, MessageSquare, Beaker } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Icons.logo className="h-6 w-6" />
            <span className="hidden font-bold sm:inline-block font-headline">
              DevJourney
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end gap-2">
            <nav className="flex items-center gap-2">
                 <Link href="https://github.com/astromanreal" target="_blank" rel="noopener noreferrer">
                   <Button variant="ghost" size="icon">
                     <Github className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
                   </Button>
                 </Link>
                 <Link href="https://www.youtube.com/@the_astroman" target="_blank" rel="noopener noreferrer">
                   <Button variant="ghost" size="icon">
                     <Youtube className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
                   </Button>
                 </Link>
            </nav>
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="/projects" className="flex items-center gap-2">
                      <FolderGit2 />
                      Projects
                  </Link>
                </DropdownMenuItem>
                 <DropdownMenuItem asChild>
                  <Link href="/research" className="flex items-center gap-2">
                      <Beaker />
                      Research
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/contact" className="flex items-center gap-2">
                      <MessageSquare/>
                      Contact
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
