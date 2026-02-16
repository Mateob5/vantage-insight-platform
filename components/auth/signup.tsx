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
import { registerUser } from "@/actions/register";
import SocialButtons from "./SocialButtons";

const registerSchema = z.object({
  firstName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  lastName: z.string().min(2, "El apellido debe tener al menos 2 caracteres"),
  email: z.string().email("Ingresa un correo electrónico válido"),
  password: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .regex(/[A-Z]/, "Debe contener al menos una mayúscula")
    .regex(/[a-z]/, "Debe contener al menos una minúscula")
    .regex(/[0-9]/, "Debe contener al menos un número"),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterV2() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsSubmitting(true);
    try {
      const result = await registerUser(data);
      if (result.success) {
        toast.success("¡Cuenta creada!", {
          description: "Tu registro ha sido exitoso. Accediendo al sistema...",
        });
        router.push("/dashboard");
      } else {
        if (result.status === "UNPROCESSABLE_ENTITY") {
          toast.error("El correo ya existe", {
            description: "Este email ya está registrado. Intenta iniciar sesión.",
          });
        } else {
          toast.error("Error", {
            description: result.error,
          });
        }
      }
    } catch (error) {
      toast.error("Error", {
        description: "Ocurrió un error inesperado. Intenta de nuevo.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12 dark:bg-zinc-950">
      
      {/* Botón de Escape idéntico al Login */}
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
              Crear Cuenta
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Únete a la plataforma de análisis de mercado premium.
            </p>
          </div>

          <div className="mt-8">
            <SocialButtons />
            
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-zinc-200 dark:border-zinc-800" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground font-medium">O regístrate con email</span>
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-xs uppercase tracking-wider">Nombre</FormLabel>
                        <FormControl>
                          <Input placeholder="Jeronimo" className="rounded-xl border-zinc-200 dark:border-zinc-800" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-xs uppercase tracking-wider">Apellido</FormLabel>
                        <FormControl>
                          <Input placeholder="Bazan" className="rounded-xl border-zinc-200 dark:border-zinc-800" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold text-xs uppercase tracking-wider">Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="tu@correo.com" className="rounded-xl border-zinc-200 dark:border-zinc-800" {...field} />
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
                      <FormLabel className="font-bold text-xs uppercase tracking-wider">Contraseña</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" className="rounded-xl border-zinc-200 dark:border-zinc-800" {...field} />
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />

                <Button 
                  className="w-full py-6 text-lg font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all" 
                  type="submit" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Creando Cuenta..." : "Comenzar Ahora"}
                </Button>
              </form>
            </Form>
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          ¿Ya tienes una cuenta?{" "}
          <Link href="/login" className="font-black text-primary hover:underline">
            Inicia sesión aquí
          </Link>
        </p>
      </div>
    </section>
  );
}