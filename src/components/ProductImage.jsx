
import { useState } from "react";
import PlaceholderArt from "./PlaceholderArt.jsx";

const IMAGEKIT_URL =
  "https://ik.imagekit.io/yl9wuvmjg/tr:w-600,f-auto";

const IMAGEKIT_FOLDER = "Qazi%20Medicine%20Company";

export default function ProductImage({ image, name }) {
  const [hasError, setHasError] = useState(false);

  if (!image || hasError) {
    return <PlaceholderArt />;
  }

  const filename = image.replace(/^\/+/, "").split("/").pop();

  if (!filename) {
    return <PlaceholderArt />;
  }

  const src = `${IMAGEKIT_URL}/${IMAGEKIT_FOLDER}/${filename}`;

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
    />
  );
}
