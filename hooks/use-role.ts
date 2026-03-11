"use client";

import { useMemo } from "react";

export function useRole(role?: string) {
  return useMemo(
    () => ({
      isCompany: role === "COMPANY",
      isFreelancer: role === "FREELANCER",
      isAdmin: role === "ADMIN",
    }),
    [role],
  );
}
