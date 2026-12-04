import {
  Film,
  Camera,
  Music,
  BookOpen,
  Monitor,
  Mic,
} from "lucide-react";
import type { ContentType } from "@/lib/types";

type ThumbnailType = ContentType | "trabalho";

const iconMap: Record<ThumbnailType, React.ElementType> = {
  film: Film,
  photo: Camera,
  audio: Music,
  publication: BookOpen,
  new_media: Monitor,
  performance: Mic,
  trabalho: Camera,
};

interface ThumbnailImageProps {
  src?: string | null;
  type: ThumbnailType;
}

export default function ThumbnailImage({ src, type }: ThumbnailImageProps) {
  const Icon = iconMap[type] ?? Camera;

  if (src && src.trim() !== "") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          border: "4px solid var(--nokia-border)",
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "var(--nokia-bg)",
        border: "4px solid var(--nokia-border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon
        className="text-nokia-accent"
        size={40}
        strokeWidth={1.5}
      />
    </div>
  );
}
