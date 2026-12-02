import FormaModelo from "@/assets/images/forma-modelo";
import type { Modelo } from "@/data/modelos";

interface ModeloCardProps {
  modelo: Modelo;
}

export default function ModeloCard({ modelo }: ModeloCardProps) {
  return (
    <div className="relative w-[290px] h-[427px] lg:w-[246.5px] lg:h-[363px] xl:w-[290px] xl:h-[427px] min-[1440px]:w-[340px] min-[1440px]:h-[500px] min-[1920px]:w-[400px] min-[1920px]:h-[590px] max-md:w-[260px] max-md:h-[383px] rounded-t-full overflow-hidden bg-proposito drop-shadow-xl">
      <img
        src={modelo.portada}
        alt={`Imagen frontal del modelo ${modelo.label}`}
        draggable={false}
        className="absolute inset-0 size-full object-cover"
      />
      
      {/* velo + sello: modelo 100% reservado */}
      <div className="absolute inset-0 z-[5] flex items-center justify-center bg-proposito/45 pb-[25%]">
        <span className="modelo-title font-bold text-beige whitespace-nowrap drop-shadow max-md:text-[28px]">
          100% reservado
        </span>
      </div>

      <div className="relative z-10 flex flex-col size-full justify-end">
        <FormaModelo className="absolute bottom-0 w-full h-auto text-beige" />

        <div className="relative z-20 flex w-full h-[43px] items-center px-[20px] lg:px-[8px] xl:px-[20px] mb-[15px]">
          <p className="modelo-title font-bold uppercase whitespace-nowrap max-md:text-[28px] text-proposito">
            {modelo.label}
          </p>
        </div>
      </div>
    </div>
  );
}