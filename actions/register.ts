"use server";

import { auth } from "@/lib/auth";
import { RegisterFormValues } from "@/components/auth/signup";

export async function registerUser(data: RegisterFormValues) {
  try {
    const { email, password, firstName, lastName } = data;

    const response = await auth.api.signUpEmail({
      body: {
        email,
        password,
        name: `${firstName} ${lastName}`,
        firstName, 
        lastName,
      },
    });

    if (response) {
      return { success: true, data: response };
    }
        
    return { success: false, error: "No se pudo crear el usuario" };
  } 
  catch (error: any) {
    console.error("Error en registro:", error);
    
    // RETORNA EL STATUS PARA QUE EL FRONTEND LO RECONOZCA
    return { 
      success: false, 
      error: error.message || "Error inesperado",
      status: error.status // <--- AGREGAR ESTA LÍNEA
    };
  }
}