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
      {/* Avatar */}
      {member.avatar_url ? (
        <img
          src={member.avatar_url}
          alt={name}
          className="w-16 h-16 object-cover"
          style={{ borderRadius: "50%" }}
        />
      ) : (
        <div
          className="w-16 h-16 flex items-center justify-center text-lg font-semibold"
          style={{
            backgroundColor: isVerified
              ? "var(--nokia-primary)"
              : "var(--nokia-border-strong)",
            color: isVerified ? "var(--nokia-text)" : "var(--nokia-text-muted)",
          }}
        >
          {initials}
        </div>
      )}

      {/* Info */}
      <div className="w-full min-w-0 text-center">
        <p
          className={`font-medium text-sm truncate ${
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
        className={`p-4 flex flex-col items-center text-center gap-3 ${wrapperClass}`}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      className={`p-4 flex flex-col items-center text-center gap-3 ${wrapperClass}`}
    >
      {content}
    </div>
  );
}
