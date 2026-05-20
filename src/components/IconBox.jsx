import { useState } from "react";

function IconBox({ name, src, size = "md" }) {
  const [failed, setFailed] = useState(false);
  const firstLetter = name?.trim().charAt(0).toUpperCase() || "?";
  const sizeClass = size === "lg" ? "h-14 w-14 text-2xl" : "h-12 w-12 text-xl";

  return (
    <div
      className={`${sizeClass} shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-blood-600/70 to-crypt-900 shadow-inner shadow-white/5`}
      aria-label={name}
    >
      {src && !failed ? (
        <img
          src={src}
          alt=""
          className="h-full w-full object-contain p-1 [image-rendering:pixelated]"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-black text-gold">
          {firstLetter}
        </div>
      )}
    </div>
  );
}

export default IconBox;
