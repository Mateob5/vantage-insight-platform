import { getTopProducts } from "@/actions/shopping";
import WelcomeMessage from "@/components/dashboard/welcome";
import { ProjectsShowcase } from "./projects-showcase";
import { AdminResume } from "@/components/dashboard/admin-resume";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mail, Phone, MessageCircle, ExternalLink, GraduationCap, ArrowRight, LayoutDashboard, FileUser } from "lucide-react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() });

  // Seguridad: Si no hay sesión, redirigir a login
  if (!session) {
    redirect("/login");
  }

  const shopping = await getTopProducts("Tecnología"); 
  const isAdmin = session.user.role === "ADMIN";

  return (
    <div className="p-4 md:p-8 space-y-6 bg-zinc-50/50 dark:bg-transparent min-h-screen">
      
      {/* 1. Header Global: Saludo (Visible para todos) */}
      <WelcomeMessage 
        name={session.user.name || "Usuario"} 
        role={session.user.role || "USER"} 
      />

      {/* 2. LÓGICA DE ADMIN (Ve Tabs y Datos Privados) vs USER (Solo Productos) */}
      {isAdmin ? (
        <Tabs defaultValue="overview" className="space-y-8">
          
          <div className="flex items-center justify-between">
            <TabsList className="grid w-full max-w-[400px] grid-cols-2">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4" /> Panel Principal
              </TabsTrigger>
              <TabsTrigger value="resume" className="flex items-center gap-2">
                <FileUser className="w-4 h-4" /> Perfil Profesional
              </TabsTrigger>
            </TabsList>
          </div>

          {/* --- VISTA 1: OVERVIEW (Contacto + Productos) --- */}
          {/* Aquí quitamos los proyectos para limpiar la vista */}
          <TabsContent value="overview" className="space-y-8 focus-visible:outline-none focus-visible:ring-0">
             
             <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Columna Izquierda: Tarjeta de Contacto/Perfil (Solo visible aquí) */}
                <div className="xl:col-span-1 space-y-6">
                  <Card className="border-none shadow-md bg-white dark:bg-zinc-900 overflow-hidden sticky top-24">
                    <div className="h-2 bg-primary w-full" />
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 bg-primary/10 rounded-xl">
                           <GraduationCap className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg leading-none">Perfil Admin</h3>
                          <span className="text-xs text-muted-foreground">Información Privada</span>
                        </div>
                      </div>
                      
                      <div className="space-y-5 text-sm">
                        <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg border border-zinc-100 dark:border-zinc-800">
                          <p className="font-semibold text-foreground">Ingeniería de Ciencia de Datos</p>
                          <p className="text-muted-foreground text-xs mt-1">Universidad Industrial de Santander (UIS)</p>
                          <Badge variant="secondary" className="mt-2 text-[10px]">4to Semestre</Badge>
                        </div>
                        
                        <div className="space-y-3 pt-2">
                          <div className="flex items-center gap-3 text-muted-foreground">
                            <Mail className="h-4 w-4" /> mateobazan50@gmail.com
                          </div>
                          <div className="flex items-center gap-3 text-muted-foreground">
                            <Phone className="h-4 w-4" /> +57 333 243 6014
                          </div>
                        </div>

                        <Button className="w-full font-bold shadow-lg shadow-green-500/20 bg-[#25D366] hover:bg-[#20ba5a] text-white" asChild>
                          <a href="https://wa.me/573332436014" target="_blank">
                            <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Directo
                          </a>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Columna Derecha: Productos (Serper Integration) */}
                <div className="xl:col-span-2 space-y-6">
                   <ProductGrid shopping={shopping} />
                </div>
             </div>
          </TabsContent>

          {/* --- VISTA 2: RESUME (Hoja de Vida + Proyectos) --- */}
          <TabsContent value="resume" className="space-y-12 focus-visible:outline-none focus-visible:ring-0">
            {/* 1. Componente de Hoja de Vida Texto */}
            <AdminResume />
            
            {/* 2. Componente de Proyectos Destacados (MOVIDO AQUÍ) */}
            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-10">
              <ProjectsShowcase />
            </div>
          </TabsContent>

        </Tabs>
      ) : (
        // --- VISTA PARA USER (Solo Productos Full Width) ---
        // El usuario NO ve tabs, ni contacto, ni proyectos. Solo Greeting y Productos.
        <div className="space-y-6 animate-in fade-in duration-700">
           <ProductGrid shopping={shopping} fullWidth />
        </div>
      )}
    </div>
  );
}

// Subcomponente de Grid de Productos (Reutilizable)
function ProductGrid({ shopping, fullWidth = false }: { shopping: any, fullWidth?: boolean }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div>
          <h3 className="text-lg font-bold tracking-tight">Explorador de Mercado</h3>
          <p className="text-sm text-muted-foreground">Top 3 ofertas encontradas en tiempo real</p>
        </div>
        <Badge variant="outline" className="w-fit bg-primary/5 border-primary/20 text-primary">
          Live Serper API
        </Badge>
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-2 ${fullWidth ? "lg:grid-cols-3" : "lg:grid-cols-2"} gap-6`}>
        {shopping.success && shopping.products.length > 0 ? (
          shopping.products.map((product: any, index: number) => (
            <Card key={index} className="group flex flex-col justify-between overflow-hidden border-zinc-200 dark:border-zinc-800 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
              <div className="aspect-[4/3] bg-white p-6 relative flex items-center justify-center">
                  <img 
                    src={product.thumbnail} 
                    alt={product.title} 
                    className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" 
                  />
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Badge className="bg-primary text-white shadow-lg">{index + 1}</Badge>
                  </div>
              </div>
              
              <CardContent className="p-5 flex flex-col flex-1 bg-zinc-50/30 dark:bg-zinc-900/30">
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">{product.source}</span>
                        <span className="text-xs text-green-600 font-bold bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">En oferta</span>
                    </div>
                    <h4 className="font-bold text-sm leading-tight line-clamp-2 text-zinc-800 dark:text-zinc-200 mb-4 h-10">
                        {product.title}
                    </h4>
                </div>
                
                <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                  <p className="text-xl font-black text-primary tracking-tight">{product.price}</p>
                  <Button size="icon" variant="ghost" className="rounded-full hover:bg-primary hover:text-white transition-colors" asChild>
                    <a href={product.link} target="_blank">
                        <ArrowRight className="h-5 w-5" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="col-span-full py-16 flex flex-col items-center justify-center text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50/50">
              <div className="h-12 w-12 bg-zinc-200 rounded-full animate-pulse mb-4" />
              <p className="text-muted-foreground font-medium">No se encontraron productos en este momento.</p>
              <p className="text-xs text-muted-foreground/60 mt-1">Intenta recargar la página.</p>
          </div>
        )}
      </div>
    </div>
  )
}