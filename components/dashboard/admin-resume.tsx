"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Briefcase, 
  GraduationCap, 
  Code2, 
  Database, 
  BrainCircuit, 
  Trophy, 
  Layout, 
  GitBranch, 
  Terminal,
  Activity
} from "lucide-react";

export function AdminResume() {
  const skills = {
    data: ["Python", "Pandas", "NumPy", "Scikit-learn", "PyTorch", "Machine Learning", "Modelado Predictivo", "ETL", "Limpieza de Datos"],
    web: ["React", "NodeJS", "JavaScript", "APIs REST", "Laravel", "Vue", "HTML/CSS"],
    tools: ["SQL", "MySQL", "Git", "Excel Avanzado", "Visualización de Datos"]
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto pb-10">
      
      {/* 1. HEADER DEL PERFIL */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-foreground">Jeronimo Andres Mateo Bazán Rojas</h2>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 uppercase tracking-widest">
              Estudiante de Ingeniería en Ciencia de Datos
            </Badge>
            <span className="text-sm text-muted-foreground">• 4° Semestre (UIS)</span>
          </div>
        </div>
      </div>

      {/* 2. RESUMEN PROFESIONAL */}
      <Card className="bg-zinc-50/50 dark:bg-zinc-900/50 border-none shadow-sm">
        <CardContent className="pt-6">
          <p className="text-base text-muted-foreground leading-relaxed">
            Estudiante de la primera cohorte de Ingeniería en Ciencia de Datos (UIS) con sólida base técnica en Programación de Software (SENA). Mi enfoque combina la ingeniería de datos rigurosa con el desarrollo web moderno, permitiéndome crear soluciones integrales (End-to-End). Poseo una mentalidad orientada a la reproducibilidad científica, la calidad del código y la implementación de modelos de Machine Learning en entornos productivos.
          </p>
        </CardContent>
      </Card>

      {/* 3. PROYECTO ESTRELLA (Football Stats) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <h3 className="text-xl font-bold">Proyecto Destacado</h3>
        </div>
        
        <Card className="overflow-hidden border-l-4 border-l-primary shadow-lg bg-gradient-to-r from-background to-zinc-50 dark:to-zinc-900">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl font-bold flex items-center gap-2">
                  Football Stats Platform
                  <Badge className="bg-amber-500 hover:bg-amber-600 text-white border-none">Flagship</Badge>
                </CardTitle>
                <CardDescription className="mt-2 text-base">
                  Ecosistema integral de análisis deportivo. Arquitectura Full Stack para procesamiento de datos en tiempo real.
                </CardDescription>
              </div>
              <Activity className="w-10 h-10 text-primary/20" />
            </div>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Database className="w-4 h-4" /> Arquitectura de Datos
              </h4>
              <ul className="space-y-2 text-sm text-foreground/80">
                <li className="flex items-start gap-2"><span className="text-primary">•</span> Consumo optimizado de APIs deportivas v3.</li>
                <li className="flex items-start gap-2"><span className="text-primary">•</span> Pipelines de limpieza y normalización de datasets.</li>
                <li className="flex items-start gap-2"><span className="text-primary">•</span> Automatización de flujos de actualización.</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Layout className="w-4 h-4" /> Stack Tecnológico
              </h4>
              <div className="flex flex-wrap gap-2">
                {["React", "NodeJS", "Tailwind", "Vite", "REST API", "Data Viz"].map(tech => (
                  <Badge key={tech} variant="secondary" className="font-mono text-xs">{tech}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* COLUMNA IZQUIERDA: Experiencia y Educación */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* EXPERIENCIA */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-bold">Experiencia Laboral</h3>
            </div>
            <div className="relative border-l-2 border-zinc-200 dark:border-zinc-800 ml-3 pl-8 pb-2 space-y-6">
              <div className="relative">
                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary" />
                <h4 className="text-lg font-bold">Desarrollador Web Junior</h4>
                <p className="text-sm text-muted-foreground mb-2">Febrero 2020 — Marzo 2020</p>
                <div className="bg-zinc-50 dark:bg-zinc-900 p-4 rounded-lg border border-zinc-100 dark:border-zinc-800">
                  <p className="text-sm mb-3">Participación activa en ciclos de desarrollo Full Stack, implementando interfaces dinámicas y lógica de negocio.</p>
                  <div className="flex gap-2">
                    <Badge variant="outline">Laravel</Badge>
                    <Badge variant="outline">Vue.js</Badge>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* EDUCACIÓN */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-bold">Formación Académica</h3>
            </div>
            <div className="grid gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Técnica en Programación de Software</CardTitle>
                  <CardDescription>SENA — Proyecto de Grado: Plataforma Veterinaria</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Desarrollo de plataforma web productiva utilizando ReactJS. Certificación técnica en PHP.</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* PROYECTOS ACADÉMICOS */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-bold">Investigación & Academia</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Card className="bg-muted/30 border-none">
                <CardHeader>
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <BrainCircuit className="w-4 h-4" /> Predicción Energética
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  Implementación de modelos ARIMA y LSTM (Redes Neuronales Recurrentes) para series temporales de consumo.
                </CardContent>
              </Card>
              <Card className="bg-muted/30 border-none">
                <CardHeader>
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <Terminal className="w-4 h-4" /> Sistemas en Tiempo Real
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  Aplicaciones web con extracción de datos vía APIs públicas y clasificación con redes neuronales.
                </CardContent>
              </Card>
            </div>
          </section>

        </div>

        {/* COLUMNA DERECHA: Skills */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-primary" /> Arsenal Técnico
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div>
                <h5 className="text-xs font-bold uppercase text-muted-foreground mb-3 tracking-wider">Data Science & ML</h5>
                <div className="flex flex-wrap gap-1.5">
                  {skills.data.map(s => (
                    <Badge key={s} className="bg-blue-100 text-blue-800 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-300 border-none">{s}</Badge>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h5 className="text-xs font-bold uppercase text-muted-foreground mb-3 tracking-wider">Desarrollo Web</h5>
                <div className="flex flex-wrap gap-1.5">
                  {skills.web.map(s => (
                    <Badge key={s} className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 border-none">{s}</Badge>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h5 className="text-xs font-bold uppercase text-muted-foreground mb-3 tracking-wider">Herramientas</h5>
                <div className="flex flex-wrap gap-1.5">
                  {skills.tools.map(s => (
                    <Badge key={s} variant="outline">{s}</Badge>
                  ))}
                </div>
              </div>

            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}