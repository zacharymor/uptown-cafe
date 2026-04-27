import Image from "next/image";
import { dividers } from "@/lib/assets";

type Props = {
  /** Which divider asset (cycles if out of range) */
  index?: number;
};

export function SectionDivider({ index = 0 }: Props) {
  const src = dividers[index % dividers.length];

  return (
    <div
      className="pointer-events-none m-0 w-full select-none p-0 leading-[0]"
      aria-hidden
    >
      <div className="relative block h-14 w-full overflow-hidden sm:h-16 md:h-20">
        <Image
          src={src}
          alt=""
          fill
          className="block object-cover object-center"
          sizes="100vw"
        />
      </div>
    </div>
  );
}
