import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Twitter, Instagram, Github, Linkedin } from "lucide-react";
import Link from "next/link";

const contactMethods = [
    {
        icon: Mail,
        title: "Email Us",
        detail: "astroman6569@gmail.com",
        actionText: "Send Email",
        href: "mailto:astroman6569@gmail.com",
        description: "For inquiries, support, or feedback, drop us an email."
    },
    {
        icon: Phone,
        title: "Call Us",
        detail: "+91 8102116569",
        actionText: "Call Now",
        href: "tel:+918102116569",
        description: "Speak to us directly for immediate assistance during business hours."
    }
]

const socialLinks = [
    {
        icon: Twitter,
        title: "Twitter / X",
        detail: "@Sathyamsarthak",
        actionText: "Follow on X",
        href: "https://x.com/Sathyamsarthak"
    },
    {
        icon: Instagram,
        title: "Instagram",
        detail: "@srishikharji",
        actionText: "Follow on Instagram",
        href: "https://instagram.com/srishikharji"
    },
    {
        icon: Github,
        title: "GitHub",
        detail: "astromanreal",
        actionText: "View on GitHub",
        href: "https://github.com/astromanreal"
    },
    {
        icon: Linkedin,
        title: "LinkedIn",
        detail: "Manish Pandey",
        actionText: "Connect on LinkedIn",
        href: "https://www.linkedin.com/in/manish-pandey-951450203/"
    }
]

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Get in Touch</h1>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    We'd love to hear from you. Whether you have a question, feedback, or just want to connect, feel free to reach out through any of the channels below.
                </p>
              </div>
            </div>

            <div className="max-w-5xl mx-auto py-12 grid gap-8 sm:grid-cols-1 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Direct Contact</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {contactMethods.map((method) => (
                             <div key={method.title} className="flex flex-col space-y-2">
                                <div className="flex items-center gap-4">
                                    <method.icon className="h-6 w-6 text-primary" />
                                    <div>
                                        <h3 className="font-semibold">{method.title}</h3>
                                        <p className="text-muted-foreground text-sm">{method.detail}</p>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground pl-10">{method.description}</p>
                                <div className="pl-10">
                                    <Link href={method.href} target="_blank">
                                        <Button variant="outline" size="sm">{method.actionText}</Button>
                                    </Link>
                                </div>
                             </div>
                        ))}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Connect Online</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {socialLinks.map((social) => (
                             <div key={social.title} className="flex flex-col space-y-2">
                                <div className="flex items-center gap-4">
                                    <social.icon className="h-6 w-6 text-primary" />
                                    <div>
                                        <h3 className="font-semibold">{social.title}</h3>
                                        <p className="text-muted-foreground text-sm">{social.detail}</p>
                                    </div>
                                </div>
                                <div className="pl-10">
                                <Link href={social.href} target="_blank">
                                    <Button variant="outline" size="sm">{social.actionText}</Button>
                                </Link>
                                </div>
                             </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
