import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { projectCategories } from "@/lib/data";
import { ProjectList } from "@/components/project-list";


export default function AllProjectsPage() {
    return (
        <>
            <Header />
            <main className="flex-1">
                <section className="w-full py-12 md:py-24 lg:py-32">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-4">
                                <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl font-headline">🌟 My Projects, Categorized</h1>
                                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                    I build meaningful digital experiences across Sanatan Dharma, cosmic exploration, knowledge tools, and everyday utility.
                                    Here is a complete overview of my work, organized into clear categories for easy discovery.
                                </p>
                            </div>
                        </div>

                        <div className="max-w-5xl mx-auto py-16">
                           <ProjectList categories={projectCategories} />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
