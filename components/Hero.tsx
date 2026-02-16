import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
// He verificado estos imports. Si siguen dando error, intenta reinstalar lucide-react.
import { Github, Linkedin, Cpu, Globe, ArrowRight, Code2 } from "lucide-react";
import Link from "next/link";
import { auth } from "@/lib/auth"; // Importamos auth para verificar sesión
import { headers } from "next/headers";

export default async function HomePage() {
  // 1. Verificamos la sesión desde el servidor
  const session = await auth.api.getSession({
    headers: await headers()
  });

  // 2. Definimos el destino del botón
  const dashboardLink = session ? "/dashboard" : "/login";
  const buttonText = session ? "Ir a mi Dashboard" : "Acceder al Dashboard";

  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-primary/10">
      {/* Hero Section con Gradiente Mesh */}
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 dark:opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]" />
        </div>

        <div className="container px-4 mx-auto text-center">
          <Badge variant="secondary" className="mb-6 py-1 px-4 text-xs tracking-widest uppercase border-primary/20 bg-primary/5 text-primary animate-fade-in">
            Full Stack Architecture • Data Science Student
          </Badge>
          
          <h1 className="text-6xl font-black tracking-tight sm:text-8xl mb-6 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
            Jeronimo Andres Mateo Bazan Rojas
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-10 leading-relaxed">
            Ingeniero de Datos en formación en la <span className="text-foreground font-semibold">UIS</span>. Especializado en arquitecturas escalables con Next.js y Supabase. Residente en <span className="text-foreground font-semibold font-mono">Floridablanca, Santander</span>.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {/* BOTÓN INTELIGENTE */}
            <Button size="lg" className="rounded-full px-8 shadow-lg shadow-primary/20 transition-all hover:scale-105" asChild>
              <Link href={dashboardLink}>
                {buttonText} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            
            <div className="flex gap-2">
               <Button variant="outline" size="icon" className="rounded-full hover:bg-primary/10 transition-colors" asChild>
                 <Link href="https://github.com/Mateob5" target="_blank" rel="noopener noreferrer">
                    <Github className="h-5 w-5" />
                 </Link>
               </Button>
               <Button variant="outline" size="icon" className="rounded-full hover:bg-primary/10 transition-colors" asChild>
                 <Link href="https://www.linkedin.com/in/jeronimo-andres-m-bazan-r-53a81b238/" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-5 w-5" />
                 </Link>
               </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack & Gemini Mention Section */}
      <section className="py-20 border-y bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left space-y-4">
              <h3 className="text-2xl font-bold tracking-tight">Arquitectura IA-First</h3>
              <p className="text-muted-foreground">
                Este ecosistema no fue solo programado, fue orquestado bajo estándares senior utilizando <span className="font-bold text-foreground">Google Gemini AI</span> como consultor de arquitectura, garantizando un código limpio, modular y listo para despliegue empresarial.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
               {[
                 { name: "Next.js 15", icon: Globe },
                 { name: "Prisma 7", icon: Code2 },
                 { name: "Supabase", icon: Cpu },
                 { name: "Gemini AI", icon: Cpu, highlight: true },
               ].map((tech) => (
                 <Card key={tech.name} className={`p-4 flex items-center gap-3 border-none shadow-sm ${tech.highlight ? 'bg-primary/10 ring-1 ring-primary/30' : 'bg-card'}`}>
                   <tech.icon className={`h-5 w-5 ${tech.highlight ? 'text-primary' : 'text-muted-foreground'}`} />
                   <span className="text-sm font-semibold">{tech.name}</span>
                 </Card>
               ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}