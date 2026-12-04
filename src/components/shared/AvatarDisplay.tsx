import { getInitials } from "@/lib/utils";

type AvatarSize = "sm" | "md" | "lg";

const sizeMap: Record<AvatarSize, number> = {
  sm: 40,
  md: 64,
  lg: 96,
};

interface AvatarDisplayProps {
  src?: string | null;
  name: string;
  size?: AvatarSize;
}

export default function AvatarDisplay({
  src,
  name,
  size = "md",
}: AvatarDisplayProps) {
  const px = sizeMap[size];
  const initials = getInitials(name);

  if (src && src.trim() !== "") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        className="shrink-0"
        style={{
          width: px,
          height: px,
          borderRadius: "50%",
          objectFit: "cover",
          border: "2px solid var(--nokia-border-strong)",
        }}
      />
    );
  }

  return (
    <div
      className="shrink-0"
      style={{
        width: px,
        height: px,
        borderRadius: "50%",
        backgroundColor: "var(--nokia-primary-dim)",
        border: "2px solid var(--nokia-border-strong)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'VT323', monospace",
        fontSize: Math.round(px * 0.4),
        color: "var(--nokia-text)",
      }}
    >
      {initials}
    </div>
  );
}
