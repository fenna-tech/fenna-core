import Image from "next/image";
import type { PRODUCTS } from "@/lib/site-nav";

type ProductKey = (typeof PRODUCTS)[number]["key"];
type Shot = { src: string; width: number; height: number };

/** Screenshots are live captures over made-up test data only. */
const SHOTS: Record<ProductKey, { alt: string; left: Shot; right: Shot }> = {
  upload: {
    alt: "The Upload Portal on a phone: an empty form where a family picks the recording date and adds one video.",
    left: { src: "/home/upload-phone.png", width: 1179, height: 1977 },
    right: { src: "/home/upload-phone.png", width: 1179, height: 1977 },
  },
  navigate: {
    alt: "NavigateMyDay on an iPhone: the next stop with a leave-by time and a Directions button, with later stops below.",
    left: { src: "/home/navigate-today.png", width: 1206, height: 2622 },
    right: { src: "/home/navigate-today.png", width: 1206, height: 2622 },
  },
  kineo: {
    alt: "kineō on a desktop: a blank SOAP note and an invoice waiting on payment, both for made-up patients.",
    left: { src: "/kineo/note.png", width: 2560, height: 1600 },
    right: { src: "/kineo/invoice-sent.png", width: 2560, height: 1600 },
  },
};

/**
 * Two screenshots side by side, straight on the page colour. Phones rise into the left half
 * and hang from the top of the right one, so the two show different parts of the screen, and
 * fade out where they're cropped. Desktop screens are cropped to a rounded card.
 * Small screens get the left half only. data-showcase adds the fade on scroll (see globals.css).
 */
export function ProductArt({ product, priority = false }: { product: ProductKey; priority?: boolean }) {
  const { alt, left, right } = SHOTS[product];
  const phone = product !== "kineo";
  const shot = phone
    ? "left-1/2 w-[min(62%,18.75rem)] -translate-x-1/2 rounded-xl"
    : "top-0 left-0 h-full w-auto max-w-none";
  const sizes = phone ? "300px" : "(min-width: 1024px) 50vw, 125vw";

  return (
    <div
      data-showcase
      className="grid h-80 lg:aspect-[1048/432] lg:h-auto lg:grid-cols-2 lg:gap-4"
    >
      <div className={`relative overflow-hidden ${phone ? "fade-bottom" : "rounded-xl"}`}>
        <Image
          {...left}
          alt={alt}
          priority={priority}
          sizes={sizes}
          className={`absolute ${phone ? "top-4 lg:top-8" : ""} ${shot}`}
        />
      </div>
      <div className={`relative hidden overflow-hidden lg:block ${phone ? "fade-top" : "rounded-xl"}`}>
        <Image
          {...right}
          alt=""
          priority={priority}
          sizes={sizes}
          className={`absolute ${phone ? "bottom-8" : ""} ${shot}`}
        />
      </div>
    </div>
  );
}
