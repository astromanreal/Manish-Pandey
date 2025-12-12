import type { ProjectCategory } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ProjectCard } from "./project-card";

type ProjectListProps = {
    categories: ProjectCategory[];
}

export function ProjectList({ categories }: ProjectListProps) {
    return (
        <div className="space-y-12">
            {categories.map((category) => (
                <div key={category.title}>
                    <div className="mb-8 space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter font-headline flex items-center gap-3">
                           <span className="text-2xl">{category.icon}</span> {category.title}
                        </h2>
                        <p className="text-muted-foreground md:text-lg">
                            {category.description}
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {category.projects.map((project) => (
                           <ProjectCard key={project.slug} project={project} categoryIcon={category.categoryIcon} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}
