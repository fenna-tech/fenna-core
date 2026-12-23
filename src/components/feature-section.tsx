import Image from "next/image";
import { RuledList, SectionTitle, type ListItem } from "@/components/page-parts";

/** "What it does": the feature list beside one screenshot, straight on the page colour. */
export function FeatureSection({
  items,
  image,
}: {
  items: ListItem[];
  image: { src: string; width: number; height: number; alt: string };
}) {
  const phone = image.height > image.width;
  return (
    <section aria-labelledby="features" className="mt-30 lg:mt-50">
      <SectionTitle id="features" lines={["What it does"]} />
      <div className="grid gap-12 border-t border-line lg:grid-cols-9 lg:gap-0">
        <div className="lg:col-span-5 lg:pr-8">
          <RuledList items={items} />
        </div>
        {phone ? (
          <div data-showcase className="grid h-96 lg:col-span-4 lg:h-auto lg:min-h-120">
            <div className="fade-bottom relative overflow-hidden">
              <Image
                {...image}
                alt={image.alt}
                sizes="280px"
                className="absolute top-6 left-1/2 w-[min(70%,17.5rem)] -translate-x-1/2 rounded-t-[2.5rem] lg:top-10"
              />
            </div>
          </div>
        ) : (
          <Image
            {...image}
            alt={image.alt}
            data-showcase
            sizes="(min-width: 1024px) 700px, 160vw"
            className="h-80 rounded-xl object-cover object-left-top lg:col-span-4 lg:mt-6 lg:h-full"
          />
        )}
      </div>
    </section>
  );
}
