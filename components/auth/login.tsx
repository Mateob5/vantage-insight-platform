"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { IconChartInfographic, IconArrowLeft } from "@tabler/icons-react";
import { loginUser } from "@/actions/users";
import SocialButtons from "./SocialButtons";

const loginSchema = z.object({
  email: z.string().email({ message: "Por favor ingresa un correo válido" }),
  password: z.string().min(8, { message: "La contraseña debe tener al menos 8 caracteres" }),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginV2() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormValues) {
    setIsLoading(true);
    try {
      const result = await loginUser(values);
      if (result.success) {
        toast.success("¡Bienvenido!", {
          description: "Has iniciado sesión correctamente.",
        });
        router.push("/dashboard");
      } else {
        const isUnauthorized = result.status === "UNAUTHORIZED";
        toast.error(isUnauthorized ? "Credenciales Inválidas" : "Error", {
          description: result.error,
        });
      }
    } catch (error) {
      toast.error("Error", {
        description: "Ocurrió un problema técnico. Intenta de nuevo.",
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-zinc-950">
      
      {/* Botón de Escape (Volver a la Landing Page) */}
      <div className="absolute top-6 left-6 z-50">
        <Button variant="ghost" asChild className="text-muted-foreground hover:text-primary transition-colors">
          <Link href="/" className="flex items-center gap-2">
            <IconArrowLeft className="size-4" />
            <span className="text-sm font-bold uppercase tracking-tight">Volver al Inicio</span>
          </Link>
        </Button>
      </div>

      <div className="w-full max-w-md space-y-8">
        <div className="bg-card relative overflow-hidden rounded-2xl border border-zinc-200 p-8 shadow-xl dark:border-zinc-800">
          
          {/* Decoración sutil de fondo */}
          <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-primary/5 blur-3xl" />

          <div className="relative text-center sm:text-left">
            <Link href="/" className="inline-flex items-center space-x-2 group">
              <div className="bg-primary p-2 rounded-lg shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                <IconChartInfographic className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-black tracking-tighter">
                Vantage <span className="text-primary italic">Insight</span>
              </span>
            </Link>
            <h1 className="mt-6 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Iniciar Sesión
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Ingresa tus credenciales para acceder al Dashboard de Admin.
            </p>
          </div>

          <div className="mt-8">
            <SocialButtons />
            
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-zinc-200 dark:border-zinc-800" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground font-medium">O continúa con email</span>
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold">Email</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="tu@correo.com" 
                          className="rounded-xl border-zinc-200 focus:ring-primary/20 dark:border-zinc-800" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center justify-between">
                        <FormLabel className="font-bold">Contraseña</FormLabel>
                        <Link href="#" className="text-xs font-bold text-primary hover:underline">
                          ¿Olvidaste tu contraseña?
                        </Link>
                      </div>
                      <FormControl>
                        <Input 
                          type="password" 
                          placeholder="••••••••" 
                          className="rounded-xl border-zinc-200 focus:ring-primary/20 dark:border-zinc-800" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  className="w-full py-6 text-lg font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all" 
                  type="submit" 
                  disabled={isLoading}
                >
                  {isLoading ? "Validando..." : "Entrar al Sistema"}
                </Button>
              </form>
            </Form>
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          ¿Aún no tienes cuenta?{" "}
          <Link href="/signup" className="font-black text-primary hover:underline">
            Regístrate aquí
          </Link>
        </p>
      </div>
    </section>
  );
}