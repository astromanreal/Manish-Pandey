import { projectCategories } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, Eye, ArrowLeft, CheckCircle } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import type { Metadata } from 'next';

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

const allProjects = projectCategories.flatMap(category => category.projects.map(p => ({...p, category: category.title})));

export async function generateStaticParams() {
    return allProjects.map((project) => ({
      slug: project.slug,
    }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = allProjects.find((p) => p.slug === params.slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | DevJourney`,
    description: project.description,
  };
}


export default function ProjectPage({ params }: ProjectPageProps) {
  const project = allProjects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <>
    <Header/>
    <main className="flex-1">
        <div className="container mx-auto px-4 py-12 md:px-6 md:py-20">
            <div className="mb-8">
                <Link href="/projects">
                    <Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects</Button>
                </Link>
            </div>
            
            <div className="space-y-4 text-center mb-12">
                <Badge variant="secondary">{project.category}</Badge>
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">{project.title}</h1>
                <p className="max-w-3xl mx-auto text-lg text-muted-foreground">{project.description}</p>
            </div>

            <div className="w-full aspect-video overflow-hidden rounded-lg border mb-12 bg-card">
                <iframe
                    src={project.liveUrl}
                    title={project.title}
                    className="h-full w-full"
                    allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
                    sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
                ></iframe>
            </div>

            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                    <h2 className="font-headline text-3xl font-semibold border-b pb-2">Key Features</h2>
                    <ul className="space-y-4">
                        {project.features.map((feature, index) => (
                            <li key={index} className="flex items-start">
                                <CheckCircle className="h-5 w-5 mr-3 mt-1 text-primary shrink-0" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                
                <div className="space-y-6">
                     <h2 className="font-headline text-3xl font-semibold border-b pb-2">Explore this Project</h2>
                     <p className="text-muted-foreground">
                         Ready to see it in action or dive into the code? Use the links below to visit the live demo or view the source on GitHub.
                     </p>
                    <div className="flex flex-col gap-4 pt-4">
                        <Link href={project.liveUrl} target="_blank">
                            <Button size="lg" className="w-full"><Eye className="mr-2 h-4 w-4" /> View Live Demo</Button>
                        </Link>
                        <Link href={project.githubUrl} target="_blank">
                            <Button variant="outline" size="lg" className="w-full"><Github className="mr-2 h-4 w-4" /> View on GitHub</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </main>
    <Footer/>
    </>
  );
}
