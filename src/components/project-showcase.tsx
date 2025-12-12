import { Button } from "./ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";


export function ProjectShowcase() {
  return (
    <section id="projects" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">My Work</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              I build meaningful digital experiences. Explore my categorized projects to see my work.
            </p>
          </div>
        </div>
        
        <div className="mt-8 text-center">
            <Link href="/projects">
                <Button size="lg">
                    View All Projects
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </Link>
        </div>
      </div>
    </section>
  );
}
