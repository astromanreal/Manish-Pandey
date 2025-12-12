import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Skills } from "@/components/skills";
import { Button } from "@/components/ui/button";
import { Github, ArrowRight, School, Calendar } from "lucide-react";
import Link from "next/link";
import { ProjectShowcase } from "@/components/project-showcase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { education } from "@/lib/data";
import Image from "next/image";


function Hero() {
  return (
    <section className="w-full py-24 md:py-32 lg:py-40 xl:py-48 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                My DevJourney
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Exploring the realms of code, research, and creativity. Showcasing my work in full-stack development, AI, and more.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/projects">
                <Button size="lg">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a href="https://github.com/astromanreal" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </Button>
              </a>
            </div>
          </div>
          <Image
              src="https://i.pinimg.com/736x/8f/53/82/8f53823ccbc8a32d214e542c5d56f434.jpg"
              alt="My Profile Picture"
              width={400}
              height={400}
              className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              data-ai-hint="user profile"
            />
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">My Education</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              My academic journey in the world of computer applications.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 py-12">
          {education.map((edu) => (
            <Card key={edu.degree} className="transition-all hover:shadow-md hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{edu.degree}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <School className="h-5 w-5" />
                  <span>{edu.institution}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-5 w-5" />
                  <span>{edu.years}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}


export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Skills />
        <Education />
        <ProjectShowcase />
      </main>
      <Footer />
    </>
  );
}
