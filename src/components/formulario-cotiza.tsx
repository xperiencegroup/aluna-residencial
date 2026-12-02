import { useState } from "react";
import { useForm } from "react-hook-form";

// icons
import userIcon from "@/assets/icons/form/user-icon.svg";
import mailIcon from "@/assets/icons/form/mail-icon.svg";
import modelIcon from "@/assets/icons/form/model-icon.svg";
import PillButton from "./pill-button";
import ArrowIcon from "@/assets/icons/components/arrow-icon";
import { PhoneField } from "./forms/fields";
import {
  entrarListaEspera,
  MODELOS_LISTA_ESPERA,
  type ModeloListaEspera,
} from "@/lib/leads";

type CotizaValues = {
  nombre: string;
  apellidos: string;
  telefono: string; // E.164 (lo llena PhoneField)
  correo: string;
  modelo: string;
};

/* Clases compartidas.
   - pl-[56px] deja espacio al icono
   - aria-[invalid=true]: pinta el borde de rojo cuando hay error */
const input = `w-full py-[20px] max-md:py-[16px] min-[1920px]:py-[26px] pl-[55px] min-[1920px]:pl-[68px] pr-[20px] rounded-[10px] min-[1920px]:rounded-[12px]
  border border-proposito bg-[#E1F1DC] text-origen placeholder:text-proposito
  formulario-input italic outline-none transition-colors duration-200
  aria-[invalid=true]:border-error`;

/* Teléfono: mismo estilo, sin padding izquierdo (lo calcula intl-tel-input) */
const inputTelefono = `w-full py-[20px] max-md:py-[16px] min-[1920px]:py-[26px] pr-[20px] rounded-[10px] min-[1920px]:rounded-[12px]
  border border-proposito bg-[#E1F1DC] text-origen placeholder:text-proposito
  formulario-input italic outline-none transition-colors duration-200
  aria-[invalid=true]:border-error`;

const inputSelect = `w-full py-[20px] max-md:py-[16px] min-[1920px]:py-[26px] pl-[55px] min-[1920px]:pl-[68px] pr-[20px] rounded-[10px] min-[1920px]:rounded-[12px]
  border border-proposito bg-[#E1F1DC] text-origen has-[option[value='']:checked]:text-proposito
  formulario-input italic outline-none transition-colors duration-200
  aria-[invalid=true]:border-error`;

const icon =
  "pointer-events-none absolute z-10 left-[20px] min-[1920px]:left-[26px] top-1/2 size-[20px] min-[1920px]:size-[24px] -translate-y-1/2";

/* Error tipo Google: texto pequeño bajo el campo, en absolute para que
   no mueva el layout (cabe dentro del gap de 24px del form) */
const error =
  "absolute left-[4px] top-full mt-[4px] flex items-center gap-[4px] text-[12px] leading-none text-error";

function ErrorIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="size-[12px] shrink-0"
      fill="currentColor"
    >
      <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm-.9 4.5h1.8v5.2H9.1V6Zm0 6.8h1.8v1.8H9.1v-1.8Z" />
    </svg>
  );
}

export default function FormularioCotiza() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CotizaValues>({
    mode: "onTouched",
    defaultValues: { nombre: "", apellidos: "", telefono: "", correo: "", modelo: "" },
  });

  const onSubmit = async (data: CotizaValues) => {
    try {
      setStatus("idle");
      await entrarListaEspera({
        nombre: data.nombre,
        apellidos: data.apellidos,
        correo: data.correo,
        telefono: data.telefono,
        modelo: data.modelo as ModeloListaEspera,
      });
      /* track(TRACK.cotizador.submit, { id: data.modelo, origen: "cotizador" }); */
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-[15px] lg:gap-[24px] min-[1920px]:gap-[32px]"
    >
      {/* nombre */}
      {/* nombre */}
      <div className="relative">
        <img src={userIcon} alt="" aria-hidden="true" className={icon} />
        <input
          id="nombre"
          type="text"
          autoComplete="given-name"
          placeholder="Nombre"
          aria-label="Nombre"
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? "nombre-error" : undefined}
          className={input}
          {...register("nombre", {
            required: "Escribe tu nombre",
            minLength: { value: 2, message: "El nombre es demasiado corto" },
          })}
        />
        {errors.nombre && (
          <p id="nombre-error" role="alert" className={error}>
            <ErrorIcon />
            {errors.nombre.message}
          </p>
        )}
      </div>

      {/* apellidos */}
      <div className="relative">
        <img src={userIcon} alt="" aria-hidden="true" className={icon} />
        <input
          id="apellidos"
          type="text"
          autoComplete="family-name"
          placeholder="Apellidos"
          aria-label="Apellidos"
          aria-invalid={!!errors.apellidos}
          aria-describedby={errors.apellidos ? "apellidos-error" : undefined}
          className={input}
          {...register("apellidos", {
            required: "Escribe tus apellidos",
            minLength: { value: 2, message: "Los apellidos son demasiado cortos" },
          })}
        />
        {errors.apellidos && (
          <p id="apellidos-error" role="alert" className={error}>
            <ErrorIcon />
            {errors.apellidos.message}
          </p>
        )}
      </div>

      {/* teléfono (intl-tel-input, guarda E.164) */}
      <PhoneField
        control={control}
        name="telefono"
        id="telefono"
        className={inputTelefono}
      />

      {/* correo */}
      <div className="relative">
        <img src={mailIcon} alt="" aria-hidden="true" className={icon} />
        <input
          id="correo"
          type="email"
          autoComplete="email"
          placeholder="Correo electrónico"
          aria-label="Correo electrónico"
          aria-invalid={!!errors.correo}
          aria-describedby={errors.correo ? "correo-error" : undefined}
          className={input}
          {...register("correo", {
            required: "Escribe tu correo electrónico",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Ingresa un correo válido",
            },
          })}
        />
        {errors.correo && (
          <p id="correo-error" role="alert" className={error}>
            <ErrorIcon />
            {errors.correo.message}
          </p>
        )}
      </div>

      {/* modelo */}
      <div className="relative">
        <img src={modelIcon} alt="" aria-hidden="true" className={icon} />
        <select
          id="modelo"
          aria-label="Modelo de interés"
          aria-invalid={!!errors.modelo}
          aria-describedby={errors.modelo ? "modelo-error" : undefined}
          className={`${inputSelect} appearance-none`}
          {...register("modelo", { required: "Selecciona un modelo" })}
        >
          <option value="" disabled>
            Modelo de interés
          </option>
          {MODELOS_LISTA_ESPERA.map((m) => (
            <option key={m} value={m} className="text-origen">
              {m}
            </option>
          ))}
        </select>
        {errors.modelo && (
          <p id="modelo-error" role="alert" className={error}>
            <ErrorIcon />
            {errors.modelo.message}
          </p>
        )}
      </div>

      <PillButton
        type="submit"
        disabled={isSubmitting}
        iconPosition="end"
        base="border-beige bg-proposito text-beige focus-visible:ring-proposito"
        pressed="active:bg-beige active:text-proposito active:border-proposito"
        className="w-full h-[52px] min-[1920px]:h-[64px] min-[1920px]:mt-[36px] lg:mt-[16px] xl:mt-[28px]"
      >
        {isSubmitting ? "Enviando..." : "Solicitar información"}
        <ArrowIcon className="size-[12px]" />
      </PillButton>

      <div aria-live="polite">
        {status === "success" && (
          <p>¡Gracias! Un asesor se pondrá en contacto contigo pronto.</p>
        )}
        {status === "error" && (
          <p>No pudimos enviar tus datos. Intenta de nuevo.</p>
        )}
      </div>
    </form>
  );
}