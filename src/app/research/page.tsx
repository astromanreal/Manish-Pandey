import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { researchTopics } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Beaker } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ResearchPage() {
    return (
        <>
            <Header />
            <main className="flex-1">
                <section className="w-full py-12 md:py-24 lg:py-32">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-4">
                                <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl font-headline">🔬 My Research</h1>
                                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                    Exploring the frontiers of knowledge in space, technology, and ancient wisdom. Here are my curated databases and research collections.
                                </p>
                            </div>
                        </div>

                        <div className="max-w-4xl mx-auto py-16 grid gap-6 sm:grid-cols-1 md:grid-cols-2">
                           {researchTopics.map((topic) => (
                             <Card key={topic.title} className="group flex flex-col transition-all hover:shadow-lg hover:-translate-y-1">
                                <CardHeader className="flex-row items-start gap-4 space-y-0">
                                    <div className="bg-secondary p-3 rounded-lg mt-1">
                                        <Beaker className="h-6 w-6 text-primary" />
                                    </div>
                                    <div className="flex-1">
                                        <CardTitle className="font-headline text-xl">{topic.title}</CardTitle>
                                        <Badge variant="secondary" className="mt-1">{topic.category}</Badge>
                                    </div>
                                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <p className="text-muted-foreground text-sm">{topic.summary}</p>
                                </CardContent>
                                <CardFooter>
                                    <Link href={topic.link} target="_blank" rel="noopener noreferrer" className="w-full">
                                        <Button className="w-full">
                                            View Research
                                            <ArrowUpRight className="ml-2 h-4 w-4" />
                                        </Button>
                                    </Link>
                                </CardFooter>
                             </Card>
                           ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
