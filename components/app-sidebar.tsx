"use client"

import * as React from "react"
import {
  IconDashboard,
  IconShoppingBag,
  IconMail,
  IconCircleCheck,
  IconChartInfographic,
} from "@tabler/icons-react"

import { NavUser, NavUserProps } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

// Solo conservamos la data esencial para un proyecto profesional
const data = {
  navMain: [
    {
      title: "Panel Principal",
      url: "/dashboard",
      icon: IconDashboard,
    },
    {
      title: "Análisis de Mercado",
      url: "#", // Se puede vincular a una sección específica del dashboard
      icon: IconShoppingBag,
    },
  ],
  navSupport: [
    {
      title: "Contacto Directo",
      url: "mailto:mateobazan50@gmail.com",
      icon: IconMail,
    },
    {
      title: "Estado del Sistema",
      url: "#",
      icon: IconCircleCheck,
    },
  ],
}

export function AppSidebar({ user, ...props }: React.ComponentProps<typeof Sidebar> & { user: NavUserProps }) {
  return (
    <Sidebar collapsible="icon" {...props} className="border-r border-zinc-200 dark:border-zinc-800">
      <SidebarHeader className="border-b border-zinc-200/50 dark:border-zinc-800/50 pb-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="group data-[slot=sidebar-menu-button]:!p-2 transition-all"
            >
              <a href="/">
                {/* Icono con sombra de color (Glow) */}
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_15px_rgba(var(--primary),0.5)] group-hover:shadow-[0_0_25px_rgba(var(--primary),0.7)] transition-shadow duration-300">
                  <IconChartInfographic className="size-5" />
                </div>
                
                <div className="flex flex-col gap-0.5 leading-none ml-2">
                  {/* Texto con efecto Glow sutil */}
                  <span className="text-sm font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">
                    Vantage Insight
                  </span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-medium opacity-70">
                    Analytics v1.0
                  </span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="px-2">
        {/* Navegación Principal */}
        <div className="mt-4 space-y-1">
          <p className="px-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">
            Plataforma
          </p>
          {data.navMain.map((item) => (
            <SidebarMenu key={item.title}>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={item.title} className="hover:bg-primary/5 hover:text-primary">
                  <a href={item.url}>
                    <item.icon className="size-5" />
                    <span className="font-medium">{item.title}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          ))}
        </div>

        {/* Soporte y Contacto (Sección separada para mayor orden) */}
        <div className="mt-8 space-y-1">
          <p className="px-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">
            Soporte Técnico
          </p>
          {data.navSupport.map((item) => (
            <SidebarMenu key={item.title}>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={item.title} className="hover:bg-primary/5">
                  <a href={item.url}>
                    <item.icon className="size-5 text-muted-foreground" />
                    <span className="text-sm">{item.title}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          ))}
        </div>
      </SidebarContent>

            <SidebarFooter className="border-t border-zinc-200 dark:border-zinc-800">
              <NavUser user={user} />
            </SidebarFooter>
          </Sidebar>
        )
      }