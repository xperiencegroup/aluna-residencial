# Aluna Residencial — Landing page

Sitio de una sola página de **Aluna Residencial**, desarrollo de vivienda horizontal en condominio en Villa Nueva, Guatemala, de **Grupo MR2**. Presenta el proyecto, el plano de conjunto, las amenidades, los modelos de casa (Aluna 70, 90 y 100), la ubicación y el financiamiento FHA, y capta leads con el formulario **Lista de espera**.

El proyecto está **100% reservado**: los tres modelos se muestran bloqueados y el único formulario es la Lista de espera.

Reemplazó a la página de WordPress + Elementor que vivía en la misma URL.

> **Estado:** en producción en **https://aluna.gt/alunaresidencial/**. Cada push a `main` se publica automáticamente (ver [Despliegue](#despliegue)).

---

## Contexto: aluna.gt

| URL | Contenido | Dónde vive |
| --- | --- | --- |
| `aluna.gt` | Splash de selección de proyecto | `public_html/splash/` (SiteGround), servido en la raíz por el `.htaccess` de WordPress |
| `aluna.gt/alunaresidencial/` | **Este proyecto** | Archivos estáticos en `public_html/alunaresidencial/` (SiteGround) |
| `aluna.gt/senderosdealuna/` | One pager de Senderos de Aluna (proyecto hermano, repo aparte) | `public_html/senderosdealuna/` (SiteGround) |
| `senderos.aluna.gt` | App Click & Xperience de Senderos (repo aparte) | Vercel |

- WordPress sigue instalado en `public_html/`. Su `.htaccess` solo reescribe lo que **no existe** como archivo o carpeta, por eso la carpeta física `alunaresidencial/` tiene prioridad sobre la antigua página de WordPress con ese slug.
- **La página de WordPress no se borró**: sigue en el panel, pero no se muestra. Sirve como vuelta atrás (ver [Volver al WordPress](#volver-al-wordpress)).
- `www.aluna.gt` redirige con 301 a `aluna.gt`.
- Senderos de Aluna (one pager y app CX) es **otro proyecto**: comparte paleta y stack, pero no código, formularios ni analítica con este repo.

---

## Stack

| Área | Herramienta |
| --- | --- |
| Build | Vite 8 (Rolldown) con `@vitejs/plugin-react` y React Compiler (`babel-plugin-react-compiler` vía `@rolldown/plugin-babel`) |
| UI | React 19 + TypeScript 6 |
| Estilos | Tailwind CSS v4 (`@tailwindcss/vite`), configurado desde `src/index.css` con `@theme` (no hay `tailwind.config.js`) |
| Rutas | React Router 8 (se importa desde `"react-router"`, no desde `react-router-dom`) |
| Formularios | react-hook-form + intl-tel-input (`@intl-tel-input/react/with-utils`) para teléfonos |
| Carruseles | Embla Carousel (`embla-carousel-react`) |
| Animaciones | Motion (`motion/react`) |
| Tipografía | Poppins vía `@fontsource/poppins` |
| Calidad | ESLint 10 + typescript-eslint + reglas de React Hooks |
| Gestor de paquetes | **pnpm 10** (fijado en `package.json#packageManager`: `pnpm@10.28.0`). No usar npm ni yarn. |

## Comandos

Requiere **Node.js ≥ 22.22** (lo exige React Router 8.5) y pnpm.

```bash
pnpm install              # instalar dependencias
pnpm dev                  # servidor de desarrollo (http://localhost:5173/)
pnpm exec tsc -b --noEmit # solo verificación de tipos (lo mismo que falla en los deploys)
pnpm build                # verificación de tipos (tsc -b) + build de producción en dist/
pnpm preview              # previsualizar el build
pnpm lint                 # ESLint
```

- **`pnpm dev` no verifica tipos.** Un import inexistente o una variable sin usar funcionan en local y rompen el build en Vercel y en GitHub Actions. Antes de cada push, correr `pnpm exec tsc -b --noEmit` (si no imprime nada, está bien).
- El build falla con imports o variables sin usar (`noUnusedLocals` / `noUnusedParameters`). Los **exports** sin usar no lo rompen.
- **Windows:** si se mueve o renombra la carpeta del proyecto, borrar `node_modules` y volver a correr `pnpm install` (pnpm enlaza con rutas absolutas y deja de encontrar Vite).

Para probar en local con la ruta de producción:

```bash
VITE_BASE=/alunaresidencial/ pnpm dev
# En Git Bash (Windows):
MSYS_NO_PATHCONV=1 VITE_BASE=/alunaresidencial/ pnpm dev
```

Y abrir `http://localhost:5173/alunaresidencial/`.

---

## Estructura

```
.github/workflows/deploy-siteground.yml   # deploy a SiteGround en cada push a main
public/
├── .htaccess                 # SPA en /alunaresidencial/ + caché (se copia a dist/)
└── favicon.png
index.html                    # GA4 + Clarity (solo en aluna.gt), favicon
vite.config.ts                # base configurable (VITE_BASE), alias @
src/
├── main.tsx                  # punto de entrada
├── router.tsx                # rutas; basename = import.meta.env.BASE_URL
├── index.css                 # Tailwind, fuentes, paleta (@theme), tipografía, variant short:
├── layout/layout.tsx         # layout general
├── pages/
│   ├── home.tsx              # la página: secciones + popup del plano (por URL)
│   └── home/components/      # una sección por archivo: hero, historia, plano, amenidades,
│                             # modelos, cotiza (Lista de espera), ubicacion, fha, navbar, footer
├── components/
│   ├── carousel/             # infinite-carousel (modelos en móvil), image-carousel (sin uso, ver ModelPopup)
│   ├── forms/fields.tsx      # Field, PhoneField, ErrorText, inputClass y reglas de validación
│   ├── popup/
│   │   ├── plano-popup.tsx   # plano de conjunto (en uso)
│   │   └── model-popup.tsx   # SIN USO: se conserva por si se reabren los modelos
│   ├── pill-button.tsx       # botón tipo píldora (con icono opcional)
│   ├── fill-button.tsx       # botón relleno
│   ├── floating-actions.tsx  # botón flotante de WhatsApp
│   └── formulario-cotiza.tsx # formulario Lista de espera
├── data/
│   ├── amenidades.ts         # amenidades: id, label, Icon, images[4]
│   └── modelos.ts            # modelos: id, label, portada, descripción, niveles
├── lib/
│   ├── leads.ts              # envío de la Lista de espera a HubSpot
│   └── track.ts              # track() de GA4 (todavía sin llamadas)
├── analytics/track.constants.ts  # nombres de eventos (TRACK), todavía sin uso
├── hooks/
│   ├── use-lock-body-scroll.ts
│   └── use-media-query.ts
├── const/nav-links.ts        # menú, contacto y redes
└── assets/
    ├── icons/components/     # iconos como componentes TSX (usan currentColor)
    ├── icons/{form,modelo,footer}/  # iconos como archivos SVG (se usan en <img>)
    ├── images/               # fotos, fondos y formas decorativas
    └── logos/
```

El alias `@` apunta a `src/` (configurado en `vite.config.ts` y en `tsconfig`).

---

## Secciones y estado actual

Orden en `home.tsx`: Hero → Historia → Plano de conjunto → Amenidades → Modelos → Lista de espera (`Cotiza`) → Ubicación → FHA. El footer y el navbar están en el layout.

| Sección | Detalle |
| --- | --- |
| Navbar | `fixed` arriba (74px de alto). Links: Nosotros · Proyecto (dropdown: Plano, Amenidades, Modelos) · Lista de espera · Ubicación, y botón Contacto. |
| Hero | Logo + "100% reservado" + titular. |
| Plano de conjunto | Botón que abre `?popup=plano-conjunto`. |
| Amenidades | Pills de selección + galería de 4 fotos. En `xl` y más, las pills reparten el ancho en un grid de 6 columnas. |
| Modelos | Tarjetas **sin acción**: velo y sello "100% reservado". No abren popup. |
| Lista de espera | `id="cotizador"` (se conserva el id por los enlaces viejos). Formulario a HubSpot. |

**Eliminado** (pedido del cliente, no reintroducir sin confirmar): sección y formulario de **Click and Xperience** (y su enlace del menú), botón **Descargar Brochure** / folleto comercial y popups de modelo.

---

## Sistema de diseño

### Colores

Definidos en `src/index.css` dentro de `@theme`, por lo que generan utilidades de Tailwind (`bg-proposito`, `text-beige`, `border-horizonte`, etc.). Cada color tiene una base y cuatro derivados, del 1 (más cercano a la base) al 4 (más claro).

| Token | Base | Uso típico |
| --- | --- | --- |
| `beige` | `#f2ece1` | fondos claros, texto sobre verde oscuro |
| `origen` | `#3c4142` | texto oscuro neutro |
| `impulso` | `#df7a5f` | acentos, mensajes de error |
| `proposito` | `#166d5c` | verde oscuro principal: títulos, botones, bordes |
| `encuentro` | `#89c38b` | verde claro: fondo del `body` y del navbar |
| `horizonte` | `#daf4af` | verde muy claro: detalles sobre `proposito` |

Usa siempre estos tokens en lugar de valores hex. Excepción vigente: `#E1F1DC` (fondo de los campos de formulario, en `fields.tsx` y `formulario-cotiza.tsx`), candidato a token.

**No existe un color `error` en el tema:** clases como `border-error` o `text-error` no tienen efecto. Para errores usar `impulso`.

### Tipografía

Poppins en pesos 300 a 800, con cursivas. Las clases de texto responsivo están en `@layer components` de `index.css` y ya escalan por breakpoint; úsalas en lugar de `text-[..]` sueltos:

| Clase | Uso |
| --- | --- |
| `.hero` | títulos principales (32 → 64px) |
| `.hero-2` | títulos secundarios (28 → 52px) |
| `.modelo-title` | títulos de modelos |
| `.subtitle`, `.subtitle-caps` | subtítulos |
| `.regular` | texto de lectura |
| `.paragraph` | párrafos pequeños con interlineado 150% |
| `.button` | texto de botones (13 → 15px) |
| `.caption` | etiquetas pequeñas (11px) |
| `.formulario-input` | inputs (16px fijos: evita el zoom automático de iOS) |
| `.text-icon` | texto junto a iconos |

Como son clases de `@layer components` y no utilidades, **no aceptan variantes** (`md:subtitle` no funciona). Para un tamaño distinto en un breakpoint, se combina la clase con una utilidad: `subtitle max-md:text-[17px]`. Las utilidades siempre ganan sobre estas clases.

### Breakpoints

Mobile-first con los de Tailwind (`sm` 640, `md` 768, `lg` 1024, `xl` 1280) más dos personalizados que se escriben como valores arbitrarios: `min-[1440px]:` y `min-[1920px]:`. El corte principal entre móvil y escritorio es `lg`; es frecuente `max-lg:` para estilos solo de móvil y tablet.

Variant propio `short:` (`@custom-variant short (@media (max-height: 800px));` en `index.css`) para pantallas bajas.

### Otras utilidades globales

- `.drop-shadow`: sobrescribe la utilidad de Tailwind con una `box-shadow` suave.
- `.curva`: esquina curva decorativa en color `proposito`. Es `absolute`: debe llevar `pointer-events-none` y el contenido encima `relative z-10`, o tapa los botones.
- `html` tiene `scroll-padding-top: 74px` (alto del navbar fijo) para que las anclas `#seccion` no queden debajo del menú. Si cambia el alto del navbar, actualizar este valor.
- `body` tiene `text-wrap: pretty`; los títulos suelen llevar `text-balance`.
- `html` y `body` tienen `overflow-x: clip` para evitar scroll horizontal.

---

## Patrones del proyecto

### Popups controlados por la URL

Los popups se abren con un parámetro de búsqueda, no con estado local, para que el botón "atrás" del navegador los cierre y se puedan enlazar. Hoy solo existe uno:

| URL | Popup |
| --- | --- |
| `?popup=plano-conjunto` | `PlanoPopup` (plano de conjunto con zoom al pasar el mouse) |

`home.tsx` lee el parámetro con `useSearchParams` y monta el popup. Al cerrar, se borra **solo** ese parámetro con `replace: true` (para no ensuciar el historial) y `preventScrollReset: true` (para que la página no salte):

```tsx
const cerrar = (param: string) => {
  setSearchParams(
    (prev) => {
      const next = new URLSearchParams(prev);
      next.delete(param);
      return next;
    },
    { replace: true, preventScrollReset: true },
  );
};
```

### Estructura de un popup

`PlanoPopup` usa el elemento nativo `<dialog>` con `showModal()`, que resuelve capa superior, foco atrapado y tecla Escape. Patrón base para popups nuevos:

- `useLockBodyScroll()` para bloquear el scroll de la página.
- `onCancel` con `preventDefault()` + `onClose()` para Escape.
- `onClick` en el `<dialog>` comprobando `e.target === e.currentTarget` para cerrar al hacer clic en el fondo.
- `aria-labelledby` apuntando al título visible del contenido.
- Clases `backdrop:` de Tailwind para el fondo oscuro.

`ModelPopup` (sin uso) usa un `div` con `role="dialog"`. Si se reactiva, conviene migrarlo al patrón `<dialog>`.

Dentro de un `<dialog>` modal, lo que se agregue al `body` (por ejemplo el popup de pantalla completa de intl-tel-input en móvil) queda **detrás** del modal. Por eso `PhoneField` debe usarse con `useFullscreenPopup={false}` dentro de popups.

### Formularios

Piezas de `components/forms/fields.tsx`:

- `Field`: contenedor con icono a la izquierda y mensaje de error (`ErrorText`, id `${id}-error`, enlazado con `aria-describedby`).
- `inputClass`: clases compartidas de los inputs.
- `PhoneField`: teléfono con intl-tel-input. Guarda el número en **E.164** (`+50281111122`), país inicial Guatemala, valida con la utilidad de la librería. Prop opcional `className` para reemplazar el estilo del input.
- Reglas reutilizables: `nombreRules`, `apellidosRules`, `correoRules`.

`formulario-cotiza.tsx` (Lista de espera) usa `PhoneField` pero tiene sus propias clases de input y su propio estilo de error. Usa `mode: "onTouched"` y `noValidate`.

### Leads: Lista de espera → HubSpot (`src/lib/leads.ts`)

`leads.ts` es el **único** punto de envío de datos. No hay backend: el navegador envía directo a la **API de Forms v3 de HubSpot** (endpoint público, no requiere token):

```
POST https://api.hsforms.com/submissions/v3/integration/submit/50291758/fa6a985e-10a6-43a6-8673-9d6ab64386d1
```

`entrarListaEspera(datos)` envía exactamente estos campos (mismo formato que el WordPress anterior, más `lastname`):

| Campo HubSpot | Valor |
| --- | --- |
| `firstname` | Nombre |
| `lastname` | Apellidos (**obligatorio** en el formulario de HubSpot: sin él, HubSpot responde 400 `REQUIRED_FIELD`) |
| `email` | Correo |
| `phone` | Teléfono en E.164 (HubSpot lo muestra como `+502 8111-1122`) |
| `modelo_de_interes` | `Modelo 70` / `Modelo 90` / `Modelo 100` (el formulario muestra `ALUNA 70`…; el mapeo está en `MODELO_HS`) |
| `message` | Comentarios (hoy siempre vacío: el formulario no tiene ese campo) |
| `medio` | `Web Cotizar` (valor fijo, lo usan los workflows de la agencia) |

- Los nombres internos y los valores (`Modelo 70`, `Web Cotizar`) deben existir tal cual en HubSpot; no cambiarlos sin revisar el portal.
- `Proyecto de interés` (`Aluna Residencial`) no se envía; es un campo oculto del formulario de HubSpot. Pendiente confirmar con un contacto nuevo que se llena solo.
- HubSpot identifica al contacto por correo: un correo existente **actualiza** ese contacto en lugar de crear uno nuevo.
- Si HubSpot responde con error, `enviarHubSpot` lanza una excepción y el formulario muestra el mensaje de error. Para ver el motivo de un 400, reproducir el envío con `curl` (DevTools no siempre muestra el cuerpo de la respuesta).
- En DevTools, la petición `OPTIONS` (204) es solo el preflight de CORS; la que importa es el `POST` (debe ser 200).
- Al probar, borrar los contactos de prueba en HubSpot.

### Analítica

- **GA4 `G-DE2GTG6JPV`** (stream "aluna residencial one pager") y **Microsoft Clarity `zc5zpobt0s`**, cargados en `index.html`.
- Solo se cargan si el hostname es `aluna.gt` o termina en `.aluna.gt`: local y previews de Vercel no envían datos.
- Es una propiedad de GA4 propia de este proyecto (no la de Senderos). No se usa GTM.
- `src/lib/track.ts` exporta `track(evento, params)`, que llama `window.gtag("event", …)` y no hace nada si GA4 no cargó. **Todavía no hay llamadas a `track()`** en los componentes; `src/analytics/track.constants.ts` tiene nombres de eventos propuestos.
- Al agregar un parámetro nuevo a un evento, registrarlo en GA4 (Admin → Custom definitions) para poder verlo en informes.

### Datos

Las secciones se alimentan de arreglos tipados en `src/data/`:

- `amenidades.ts`: cada amenidad tiene `id`, `label`, `Icon` (componente) e `images`, siempre cuatro y ordenadas de la más grande a la más pequeña (así las consume la galería).
- `modelos.ts`: cada modelo tiene `id`, `label`, `portada`, `modalLabel`, `descripcion` y `niveles` (planos y espacios). Hoy solo se usan `id`, `label` y `portada`; el resto alimentaba el popup de modelo.

Para agregar contenido se edita el arreglo, no los componentes.

### Imágenes e iconos

- Las imágenes se importan como módulos (`import foto from "@/assets/..."`), lo que da una URL con hash y respeta la `base`. No se usan rutas de texto ni `public/` para contenido. Si algo de `public/` se referencia desde código, anteponer `import.meta.env.BASE_URL`.
- Iconos que cambian de color: componentes TSX en `assets/icons/components/`, con `fill`/`stroke="currentColor"`. Se colorean con `text-*`.
- Iconos de un solo color: archivos SVG usados con `<img>`.
- Imágenes decorativas: `alt=""` y `aria-hidden="true"`. Imágenes de contenido: `alt` descriptivo.
- Las formas de fondo SVG usan `preserveAspectRatio="none"` con `object-fill` para estirarse al contenedor.

### Animaciones

Con `motion/react`. Las transiciones al cambiar de contenido usan `AnimatePresence` con un `key` que cambia. Se envuelven en `<MotionConfig reducedMotion="user">` para respetar la preferencia de reducir movimiento (por eso en consola puede aparecer el aviso "You have Reduced Motion enabled"; es informativo).

---

## Despliegue

Dos destinos, ambos disparados por GitHub:

| Destino | Cómo | Base | Uso |
| --- | --- | --- | --- |
| **SiteGround** | GitHub Actions (`.github/workflows/deploy-siteground.yml`) en cada push a `main` (o manual: Actions → Run workflow) | `/alunaresidencial/` | **Sitio público** |
| Vercel | Integración GitHub → Vercel | `/` | Previews y pruebas (`aluna-residencial.vercel.app`) |

### Base configurable

El mismo código funciona en la raíz (Vercel, local) y en `/alunaresidencial/` (SiteGround):

- `vite.config.ts`: `base: process.env.VITE_BASE ?? "/"`.
- `src/router.tsx`: `basename` = `import.meta.env.BASE_URL` sin la diagonal final.
- Vite agrega la base automáticamente a las rutas de `index.html` (por ejemplo `/favicon.png`) y a los assets importados.
- No escribir rutas internas fijas que empiecen en `/`; usar anclas (`#seccion`) o componentes de React Router.

### Workflow `deploy-siteground.yml`

1. Instala con pnpm (versión tomada de `packageManager`; **no** poner `version:` en `pnpm/action-setup`, porque choca con `packageManager` y falla) y Node 22.
2. Compila con `VITE_BASE=/alunaresidencial/`.
3. Verifica que exista `dist/.htaccess` (viene de `public/.htaccess`).
4. Sube `dist/` por SSH con `rsync --delete` a `www/aluna.gt/public_html/alunaresidencial/`.
5. Purga la caché de SiteGround con `wp sg purge` (si falla, solo deja un aviso).

- Los workflows deben estar en `.github/workflows/`; en otra carpeta GitHub los ignora.
- No crear archivos a mano dentro de `public_html/alunaresidencial/`: el `rsync --delete` los borra en cada deploy.
- Secrets del repo (Settings → Secrets and variables → Actions): `SG_SSH_KEY` (llave privada ed25519 sin contraseña, propia de este repo; su llave pública está importada en SiteGround → Devs → SSH Keys Manager), `SG_HOST`, `SG_USER`, `SG_PORT` (de SiteGround → SSH Keys Manager). GitHub no muestra los valores guardados; para cambiarlos se reemplazan. Senderos usa su propia llave: cambiar una no afecta a la otra.

### `public/.htaccess`

- Redirige `www` → sin `www`.
- Toda ruta que no sea un archivo o carpeta existente carga `/alunaresidencial/index.html` (SPA).
- `index.html` sin caché; js, css, fuentes e imágenes con caché de un año (`immutable`). Los assets de Vite llevan hash, así que es seguro. **Excepción:** `public/favicon.png` no lleva hash; si se cambia, guardarlo con otro nombre y actualizar `index.html`.

### Volver al WordPress

En SiteGround → Site Tools → Site → File Manager, renombrar `public_html/alunaresidencial/` (por ejemplo a `alunaresidencial_off`). La página de WordPress vuelve a mostrarse de inmediato. Para que sea permanente, quitar antes el disparo `push` del workflow, o el siguiente push recrea la carpeta. Ojo: el formulario del WordPress no envía `lastname`, así que HubSpot rechaza sus envíos.

---

## SEO

`index.html` hoy solo tiene `title`, `lang="es"` y favicon. Pendiente: meta description, `canonical` (`https://aluna.gt/alunaresidencial/`), Open Graph y datos estructurados, escritos directamente en `index.html` para que existan sin ejecutar JavaScript. La URL pública es la misma que tenía el WordPress, así que no hacen falta redirecciones 301 para la página principal.

---

## Pendientes

**Rendimiento**

- [ ] Optimizar imágenes (`.webp`, tamaño acorde a como se muestran). Hay fotos de 2 a 3.5 MB (amenidades, fondos) y planos de modelos de 8 a 11 MB (estos últimos hoy no se cargan, porque los modelos no abren popup).

**Analítica**

- [ ] Llamar `track()` en los puntos clave (envío de la Lista de espera, navegación, WhatsApp) y registrar sus parámetros en GA4.

**HubSpot**

- [ ] Confirmar con un contacto nuevo (correo nunca usado) que `Proyecto de interés` se llena solo con "Aluna Residencial".

**SEO**

- [ ] Metaetiquetas en `index.html` (ver [SEO](#seo)).

**Técnicos**

- [ ] Convertir `#E1F1DC` en token del tema y reemplazar `border-error` / `text-error` (no existen) por `impulso` en `formulario-cotiza.tsx`.
- [ ] Mover `import "intl-tel-input/styles"` de `fields.tsx` a `index.css` dentro de una capa (`@import "intl-tel-input/styles" layer(intl-tel-input);` antes de Tailwind) para poder sobrescribir sus estilos de forma fiable.
- [ ] Revisar el diseño contra Figma (hay diferencias por documentar).

---

## Notas para asistentes de IA

Si eres un modelo de lenguaje trabajando en este repositorio:

1. Responde y comenta en español, siguiendo las convenciones de arriba.
2. Este es **Aluna Residencial**, no Senderos de Aluna. Comparten paleta y stack, pero no código, formularios, HubSpot ni analítica. No copies configuración de Senderos sin adaptarla.
3. Antes de sugerir cambios a un archivo que no has visto, pide verlo. No supongas su contenido.
4. Antes de crear estilos, revisa los tokens de color y las clases de tipografía de `src/index.css`; no inventes colores hex.
5. Los popups nuevos siguen el patrón de `<dialog>` + `useLockBodyScroll` + parámetro de URL.
6. Los formularios envían datos solo a través de `lib/leads.ts`. No cambies los nombres de campo ni los valores enviados a HubSpot sin confirmarlo.
7. No importes módulos que no existen ni dejes imports o variables sin usar: el build falla.
8. React Router se importa de `"react-router"`. Motion se importa de `"motion/react"`.
9. El React Compiler está activo: no hace falta añadir `useMemo`/`useCallback` por rendimiento salvo casos concretos.
10. No uses índices fijos de arreglos para ubicar elementos (por ejemplo `links[2]`); búscalos por `id`.
11. Usa `pnpm`, nunca `npm`. Verifica cada cambio con `pnpm exec tsc -b --noEmit`.
12. Cada push a `main` publica en producción (`aluna.gt/alunaresidencial/`).
