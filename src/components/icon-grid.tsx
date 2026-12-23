import Image from "next/image";
import { CloudUpload } from "lucide-react";
import { KineoIcon } from "@/components/kineo-logo";
import { LogoMark } from "@/components/logo";

const TILES: Record<number, React.ReactNode> = {
  0: <LogoMark className="size-3/5" />,
  5: <KineoIcon className="size-3/5" />,
  10: <Image src="/navigate/app-icon-dark.png" alt="" width={96} height={96} className="size-3/5 rounded-[22%]" />,
  15: <CloudUpload className="size-1/2" strokeWidth={1.25} />,
};

/** The fenna mark and the three products, stepping down a ruled grid. */
export function IconGrid() {
  return (
    <div aria-hidden="true" className="grid grid-cols-4 border-t border-l border-line">
      {Array.from({ length: 16 }, (_, i) => (
        <div
          key={i}
          className={`grid aspect-square place-items-center border-r border-b border-line ${i in TILES ? "bg-panel" : ""}`}
        >
          {TILES[i]}
        </div>
      ))}
    </div>
  );
}
