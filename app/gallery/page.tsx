import { GalleryLightbox } from "@/components/gallery-lightbox";
import { galleryImages } from "@/lib/site-data";

export default function GalleryPage() {
  return (
    <section className="section-spacing">
      <div className="container-shell">
        <div className="max-w-3xl">
          <div className="eyebrow">Gallery</div>
          <h1 className="section-title mt-6">A photo-led identity built from Majlys Beauty&apos;s real work.</h1>
          <p className="section-copy mt-6">
            Instead of stock spa visuals, the site uses your own bridal, editorial, and event imagery to create a memorable and ownable luxury signature.
          </p>
        </div>
        <div className="mt-12">
          <GalleryLightbox images={galleryImages} />
        </div>
      </div>
    </section>
  );
}
