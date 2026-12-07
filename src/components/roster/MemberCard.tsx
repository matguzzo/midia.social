"use client";

import { getInitials } from "@/lib/utils";
import type { Member } from "@/lib/types";

interface MemberCardProps {
  member: Member;
}

export default function MemberCard({ member }: MemberCardProps) {
  const name = member.display_name ?? member.full_name;
  const initials = getInitials(name);

  const isVerified = member.status === "verified";
  // "not activated": no account AND no profile data beyond name+cohort
  const isUnclaimed =
    !member.auth_user_id &&
    !member.bio &&
    !member.current_role &&
    !member.current_location;

  const wrapperClass = isVerified
    ? "bg-nokia-surface border-4 border-nokia-border hover:border-nokia-border-strong cursor-pointer"
    : isUnclaimed
    ? "bg-nokia-surface border-4 border-nokia-border opacity-50 cursor-default"
    : "bg-nokia-surface border-4 border-nokia-border opacity-75 cursor-default";

  const content = (
    <>
      {/* Cover: photo or initials, edge to edge */}
      <div className="w-full aspect-[4/3] overflow-hidden border-b-4 border-nokia-border">
        {member.avatar_url ? (
          <img
            src={member.avatar_url}
            alt={name}
            className="w-full h-full object-cover"
            style={{ objectPosition: "center 30%" }}
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              backgroundColor: isVerified
                ? "var(--nokia-primary)"
                : "var(--nokia-border-strong)",
              color: isVerified ? "var(--nokia-text)" : "var(--nokia-text-muted)",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "clamp(20px, 6vw, 32px)",
            }}
          >
            {initials}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="w-full min-w-0 p-3 text-left">
        <p
          className={`font-medium truncate ${
            isVerified ? "text-nokia-text" : "text-nokia-text-muted"
          }`}
        >
          {name}
        </p>
        <p className="text-nokia-text-muted text-xs mt-0.5">
          Turma {member.cohort_year}
        </p>

        {isVerified && member.current_role && (
          <p className="text-nokia-text-muted text-xs mt-1 truncate">
            {member.current_role}
          </p>
        )}
        {isVerified && member.current_location && (
          <p className="text-nokia-text-muted text-xs truncate">
            {member.current_location}
          </p>
        )}
      </div>
    </>
  );

  if (isVerified) {
    return (
      <a
        href={`/profile/${member.id}`}
        className={`flex flex-col overflow-hidden ${wrapperClass}`}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      className={`flex flex-col overflow-hidden ${wrapperClass}`}
    >
      {content}
    </div>
  );
}
