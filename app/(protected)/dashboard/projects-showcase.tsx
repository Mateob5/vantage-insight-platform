"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ExternalLink, 
  TrendingUp, 
  Trophy, 
  Box, 
  Stethoscope, 
  Lock, 
  Code2, 
  GitBranch, 
  Terminal 
} from "lucide-react";

export function ProjectsShowcase() {
  const projects = [
    {
      title: "Predicción de Precios Bitcoin — 2025",
      type: "STAR",
      icon: TrendingUp,
      desc: "Sistema avanzado de predicción de criptomonedas usando Machine Learning manual y regresión lineal desde cero.",
      tech: ["Python", "Pandas", "Matplotlib", "Math Modeling", "ML"],
      link: "https://colab.research.google.com/drive/1SIeZLEEk7ik4RyNX1qkldABzBETCIRmc?usp=sharing",
      details: [
        "Procesamiento de series temporales",
        "Regresión Lineal & Gradient Descent desde cero",
        "Evaluación de error MSE en tiempo real"
      ],
      gradient: "from-amber-500/10 via-orange-500/5 to-transparent border-amber-200 dark:border-amber-900/50"
    },
    {
      title: "Football Stats Explorer",
      type: "STAR",
      icon: Trophy,
      desc: "Plataforma Full Stack para análisis deportivo consumiendo la API-FOOTBALL v3 en tiempo real.",
      tech: ["Django", "React + Vite", "Tailwind", "API Integration"],
      link: "https://github.com/Mateob5/football-stats",
      details: [
        "Arquitectura Full Stack Moderna",
        "Manejo de estados complejos y filtros",
        "Consumo de APIs externas masivas"
      ],
      gradient: "from-emerald-500/10 via-green-500/5 to-transparent border-emerald-200 dark:border-emerald-900/50"
    },
    {
      title: "Cubo 3D ASCII",
      type: "STANDARD",
      icon: Box,
      desc: "Motor de renderizado 3D matemático en consola sin librerías gráficas.",
      tech: ["Python", "Math", "ASCII Logic"],
      link: "https://github.com/Mateob5/Cubo-3D",
      date: "Aug 20, 2025"
    },
    {
      title: "Landing Page Veterinaria",
      type: "STANDARD",
      icon: Stethoscope,
      desc: "Solución frontend profesional responsiva desarrollada como proyecto de grado.",
      tech: ["ReactJS", "UI/UX", "CSS Modules"],
      link: "https://github.com/Mateob5/landing-vet-proy",
      date: "Oct 10, 2023"
    },
    {
      title: "Sistema Login PHP",
      type: "STANDARD",
      icon: Lock,
      desc: "Sistema de autenticación nativo con persistencia de sesiones y seguridad básica.",
      tech: ["PHP", "MySQL", "Vanilla JS"],
      link: "https://github.com/Mateob5/loginpage",
      date: "Feb 4, 2023"
    }
  ];

  return (
    <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center gap-2 mb-2">
        <Terminal className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-bold tracking-tight">Proyectos Destacados</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        
        {/* --- PROYECTOS ESTRELLA (Ocupan más espacio) --- */}
        {projects.filter(p => p.type === "STAR").map((project, idx) => (
          <Card key={idx} className={`lg:col-span-3 overflow-hidden border transition-all hover:shadow-lg hover:scale-[1.01] ${project.gradient} bg-white dark:bg-zinc-950/50`}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-background rounded-xl border shadow-sm">
                    <project.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold">{project.title}</CardTitle>
                    <Badge variant="outline" className="mt-1 border-primary/20 bg-primary/5 text-primary text-[10px] uppercase tracking-wider">
                      Proyecto Estrella
                    </Badge>
                  </div>
                </div>
                <Button variant="ghost" size="icon" asChild>
                  <a href={project.link} target="_blank">
                    <ExternalLink className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                  </a>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {project.desc}
              </p>
              
              {/* Features especiales para los proyectos estrella */}
              <div className="space-y-2 mb-6">
                {project.details?.map((detail, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-medium text-foreground/80">
                    <GitBranch className="w-3.5 h-3.5 text-primary/70" />
                    {detail}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-dashed border-zinc-200 dark:border-zinc-800">
                {project.tech.map((t) => (
                  <Badge key={t} variant="secondary" className="text-[10px] px-2 font-mono">
                    {t}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* --- PROYECTOS STANDARD (Grid inferior) --- */}
        {projects.filter(p => p.type === "STANDARD").map((project, idx) => (
          <Card key={idx} className="lg:col-span-2 flex flex-col hover:border-primary/40 transition-colors">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <project.icon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs font-mono text-muted-foreground">{project.date}</span>
                </div>
                <a href={project.link} target="_blank" className="text-muted-foreground hover:text-primary">
                   <Code2 className="w-4 h-4" />
                </a>
              </div>
              <CardTitle className="text-base font-semibold mt-2">{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <p className="text-xs text-muted-foreground mb-4 flex-1">
                {project.desc}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {project.tech.map((t) => (
                  <Badge key={t} variant="outline" className="text-[9px] px-1.5 h-5">
                    {t}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}

      </div>
    </section>
  );
}