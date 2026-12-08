import Image from "next/image";
import Link from "next/link";
import type { EvidenceItem } from "@/content/evidence";
import { PendingBadge } from "./Pending";

/**
 * A single photograph in a fixed-ratio frame so a gallery stays even.
 * Landscape photos fill a 4:3 frame; portrait material (flyers, brochure pages)
 * sits whole inside a 4:5 frame on a paper background, so nothing is cropped.
 */
export function EvidencePhoto({
  item,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw",
  priority = false,
  showProject = false,
}: {
  item: EvidenceItem;
  sizes?: string;
  priority?: boolean;
  showProject?: boolean;
}) {
  const portrait = !!(item.width && item.height && item.height > item.width);
  const frame = portrait ? "aspect-[4/5]" : "aspect-[4/3]";

  return (
    <figure className="group">
      {item.src ? (
        <a
          href={item.src}
          target="_blank"
          rel="noopener noreferrer"
          className={`relative block overflow-hidden bg-paper ${frame}`}
        >
          <Image
            src={item.src}
            alt={`${item.title}. ${item.description}`}
            fill
            sizes={sizes}
            priority={priority}
            className={`transition-transform duration-500 group-hover:scale-[1.015] ${
              portrait ? "object-contain p-3" : "object-cover"
            }`}
          />
          <span className="sr-only">(opens full-size image in a new tab)</span>
        </a>
      ) : (
        <div
          className={`pending-fill relative flex ${frame} items-end border border-dashed border-muted/60 p-4`}
          role="img"
          aria-label={`Photograph to be added: ${item.title}`}
        >
          <PendingBadge>Photograph to be added</PendingBadge>
        </div>
      )}
      <figcaption className="mt-3 text-sm leading-snug">
        <span className="text-ink">{item.title}.</span> <span className="text-ink-soft">{item.description}</span>
        {showProject && (
          <>
            {" "}
            <Link href={item.project.href} className="text-link whitespace-nowrap">
              {item.project.label}
            </Link>
          </>
        )}
      </figcaption>
    </figure>
  );
}

/**
 * Photo gallery. If `schools` is given and any photo is tagged with a school,
 * photos are grouped by school; otherwise a simple even grid is used.
 */
export function EvidenceGallery({
  items,
  schools,
  showProject = false,
}: {
  items: EvidenceItem[];
  schools?: string[];
  showProject?: boolean;
}) {
  const photos = items.filter((i) => i.kind === "photo");
  const schoolsWithPhotos = (schools ?? []).filter((s) => photos.some((p) => p.school === s));

  const grid = (list: EvidenceItem[]) => (
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((photo) => (
        <EvidencePhoto key={photo.id} item={photo} showProject={showProject} />
      ))}
    </div>
  );

  if (schoolsWithPhotos.length === 0) return grid(photos);

  const unassigned = photos.filter((p) => !p.school || !schoolsWithPhotos.includes(p.school));
  return (
    <div className="space-y-12">
      {unassigned.length > 0 && grid(unassigned)}
      {schoolsWithPhotos.map((school) => (
        <section key={school} aria-label={school} className="border-t border-line pt-6">
          <h3 className="mb-6 font-serif text-xl text-ink">{school}</h3>
          {grid(photos.filter((p) => p.school === school))}
        </section>
      ))}
    </div>
  );
}
