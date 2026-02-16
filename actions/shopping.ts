"use server";

import { z } from "zod";

// Esquema para validar la entrada
const querySchema = z.string().min(2);

export async function getTopProducts(query: string) {
  const validatedQuery = querySchema.parse(query);

  try {
    const response = await fetch("https://google.serper.dev/shopping", {
      method: "POST",
      headers: {
        "X-API-KEY": process.env.SERPER_API_KEY || "",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        q: validatedQuery, 
        gl: "co", // Geolocalización en Colombia
        hl: "es"  // Idioma español
      }),
    });

    if (!response.ok) throw new Error("Error fetching from Serper");

    const data = await response.json();
    
    // Transformación y filtrado: Obtenemos los 3 productos con menor precio
    const shoppingData = data.shopping || [];
    
    const processedProducts = shoppingData
      .map((item: any) => ({
        title: item.title,
        price: item.price,
        numericPrice: parseFloat(item.price.replace(/[^0-9.]/g, "")),
        source: item.source,
        thumbnail: item.thumbnail,
        link: item.link
      }))
      .sort((a: any, b: any) => a.numericPrice - b.numericPrice)
      .slice(0, 3);

    return { success: true, products: processedProducts };
  } catch (error) {
    console.error("Serper API Error:", error);
    return { success: false, error: "No se pudieron obtener los productos." };
  }
}