import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { ArrowUpRight, BookOpen, Eye, CookingPot, Building, Repeat, PawPrint, BrainCircuit, Book, Shield, Handshake, Landmark, Atom, Telescope, RocketIcon } from "lucide-react";
import type { ProjectItem } from "@/lib/data";
import { Button } from "./ui/button";

type ProjectCardProps = {
  project: ProjectItem;
  categoryIcon: React.ReactNode;
};

export function ProjectCard({ project, categoryIcon }: ProjectCardProps) {
  return (
    <Card className="group h-full flex flex-col transition-all duration-300 ease-in-out hover:bg-card/60 hover:shadow-lg hover:-translate-y-1">
        <Link href={`/projects/${project.slug}`} className="flex-grow flex flex-col">
            <CardHeader className="flex-row items-start gap-4 space-y-0">
                <div className="bg-secondary p-3 rounded-lg mt-1">
                    {categoryIcon}
                </div>
                <div>
                    <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                </div>
                <div className="ml-auto">
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
            </CardHeader>
        </Link>
        <CardFooter className="pt-4 mt-auto">
            <Link href={`/projects/${project.slug}`} className="flex-grow">
                 <Button variant="ghost" size="sm">Read More</Button>
            </Link>
            <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <Button size="sm">
                    <Eye className="mr-2 h-4 w-4" />
                    Visit
                </Button>
            </Link>
        </CardFooter>
    </Card>
  );
}
