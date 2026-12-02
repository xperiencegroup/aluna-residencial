import { useSearchParams } from "react-router";

// horizontal
import masterplanImageH from "@/assets/images/plano-conjunto.png";
// vertical
import masterplanImageV from "@/assets/images/plano-conjunto-vertical.png";

import PillButton from "@/components/pill-button";
import PlanoIcon from "@/assets/icons/components/plano-icon";

export default function PlanoConjunto() {
  const [, setSearchParams] = useSearchParams();

  const handleClickPlanoConjunto = () => {
    setSearchParams({ popup: "plano-conjunto" });
  };

  return (
    <section
      id="plano"
      className="flex flex-col justify-center items-center min-h-svh w-full bg-beige"
    >
      {/* explora plano de conjunto */}
      <div className="relative flex w-full h-full justify-center items-center lg:grow">
        <div className="relative z-10 flex w-full max-w-[1280px] lg:min-h-[340px] min-h-svh flex-col items-center justify-center gap-8 py-12 lg:flex-row lg:py-0">
          {/* text */}
          <div className="flex flex-col items-center justify-center gap-[13px] text-center lg:shrink-0">
            <p className="subtitle text-proposito uppercase">
              <span className="font-bold italic">Explora aquí</span> los
              detalles del <br />
              <span className="font-bold italic">plano de conjunto</span>
            </p>

            {/* button */}
            <PillButton
              Icon={PlanoIcon}
              onClick={handleClickPlanoConjunto}
              base="bg-beige border-proposito text-proposito"
              className="w-[204px] xl:w-[220px]"
            >
              Plano de Conjunto
            </PillButton>
          </div>

          {/* image */}
          <div className="relative h-[60svh] w-[20svh] lg:h-auto lg:w-full lg:max-w-[825px] lg:aspect-[3/1]">
            <img
              src={masterplanImageH}
              alt="Plano de conjunto"
              className="max-lg:hidden absolute inset-0 w-full h-full object-contain"
            />
            <img
              src={masterplanImageV}
              alt="Plano de conjunto"
              className="lg:hidden absolute inset-0 w-full h-full object-contain"
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-1px] left-0 z-0 size-[100px] lg:size-[180px] xl:size-[260px] curva"
        />
      </div>
    </section>
  );
}