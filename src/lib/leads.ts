/*
 * Envío de leads a HubSpot (Forms API v3).
 * Envía exactamente los mismos campos que el WordPress anterior.
 */

const HS_PORTAL_ID = "50291758";
const HS_FORM_LISTA_ESPERA = "fa6a985e-10a6-43a6-8673-9d6ab64386d1";
const MEDIO_LISTA_ESPERA = "Web Cotizar";

export const MODELOS_LISTA_ESPERA = ["ALUNA 70", "ALUNA 90", "ALUNA 100"] as const;
export type ModeloListaEspera = (typeof MODELOS_LISTA_ESPERA)[number];

/** Valor interno de la propiedad modelo_de_interes en HubSpot */
const MODELO_HS: Record<ModeloListaEspera, string> = {
  "ALUNA 70": "Modelo 70",
  "ALUNA 90": "Modelo 90",
  "ALUNA 100": "Modelo 100",
};

export type DatosListaEspera = {
  nombre: string;
  apellidos: string;
  correo: string;
  telefono: string; // E.164, ej. +50281111122
  modelo: ModeloListaEspera;
  comentarios?: string;
};

type CampoHS = { name: string; value: string };

async function enviarHubSpot(formId: string, fields: CampoHS[]) {
  const res = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${HS_PORTAL_ID}/${formId}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields }),
    },
  );
  if (!res.ok) throw new Error(`HubSpot respondió ${res.status}`);
}

/** Formulario "Lista de espera" (antes Cotizador) */
export async function entrarListaEspera(datos: DatosListaEspera): Promise<void> {
  const limpiar = (s: string) => s.trim().replace(/\s+/g, " ");

  await enviarHubSpot(HS_FORM_LISTA_ESPERA, [
    { name: "firstname", value: limpiar(datos.nombre) },
    { name: "lastname", value: limpiar(datos.apellidos) },
    { name: "email", value: datos.correo.trim() },
    { name: "phone", value: datos.telefono },
    { name: "modelo_de_interes", value: MODELO_HS[datos.modelo] },
    { name: "message", value: datos.comentarios?.trim() ?? "" },
    { name: "medio", value: MEDIO_LISTA_ESPERA },
  ]);
}