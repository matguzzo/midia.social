"use client";

import dynamic from "next/dynamic";

const InviteClassmatesModal = dynamic(
  () => import("@/components/onboarding/InviteClassmatesModal"),
  { ssr: false }
);

interface OnboardingModalWrapperProps {
  memberId: string;
  cohortYear: number;
  hasSeenInviteModal: boolean;
}

export default function OnboardingModalWrapper({
  memberId,
  cohortYear,
  hasSeenInviteModal,
}: OnboardingModalWrapperProps) {
  return (
    <InviteClassmatesModal
      memberId={memberId}
      cohortYear={cohortYear}
      hasSeenInviteModal={hasSeenInviteModal}
    />
  );
}
