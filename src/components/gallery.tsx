"use client";

import { useState } from "react";
import GalleryImage from "./gallery-image";
import Lightbox, { LightboxLabels } from "./lightbox";

export default function Gallery({
  images,
  title,
  labels,
}: {
  images: string[];
  title: string;
  labels: LightboxLabels;
}) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {images.map((photo, index) => (
          <GalleryImage
            key={index}
            src={photo}
            alt={`${labels.photo} ${index + 1}`}
            onOpen={() => setOpen(index)}
          />
        ))}
      </div>
      <Lightbox
        images={images}
        index={open}
        title={title}
        labels={labels}
        onClose={() => setOpen(null)}
      />
    </>
  );
}
