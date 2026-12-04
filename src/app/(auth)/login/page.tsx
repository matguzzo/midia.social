"use client";

import { useEffect } from "react";

export default function LoginPage() {
  useEffect(() => {
    // Preserve query params (e.g. ?error=rejected) when redirecting to landing page
    window.location.href = "/" + window.location.search;
  }, []);

  return null;
}
