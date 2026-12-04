import { getInitials } from "@/lib/utils";

interface Professor {
  id: string;
  full_name: string;
  bio: string | null;
  avatar_url: string | null;
}

export default function ProfessorCard({ professor }: { professor: Professor }) {
  const initials = getInitials(professor.full_name);

  return (
    <div className="nokia-card flex-col items-center text-center gap-3">
      {/* Avatar -- 20x20 (25% larger than 16x16) */}
      {professor.avatar_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={professor.avatar_url}
          alt={professor.full_name}
          className="w-20 h-20 rounded-full object-cover"
          style={{ border: "2px solid var(--nokia-border-strong)" }}
        />
      ) : (
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{
            backgroundColor: "var(--nokia-primary-dim)",
            border: "2px solid var(--nokia-primary)",
            fontFamily: "'VT323', monospace",
            fontSize: "24px",
            color: "var(--nokia-text)",
          }}
        >
          {initials}
        </div>
      )}

      {/* Info */}
      <div className="w-full min-w-0">
        <p
          className="truncate"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "16px",
            color: "var(--nokia-text)",
          }}
        >
          {professor.full_name}
        </p>
        <p
          className="mt-0.5"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "14px",
            color: "var(--nokia-text-muted)",
          }}
        >
          Professor
        </p>
        {professor.bio && (
          <p
            className="line-clamp-3 mt-1"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "14px",
              color: "var(--nokia-text-muted)",
            }}
          >
            {professor.bio}
          </p>
        )}
      </div>
    </div>
  );
}
