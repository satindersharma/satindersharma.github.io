"use client";

import { useEffect, useState } from "react";

type RotatingRoleProps = {
  roles: string[];
};

export function RotatingRole({ roles }: RotatingRoleProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 2200);

    return () => window.clearInterval(intervalId);
  }, [roles.length]);

  return (
    <span
      key={roles[index]}
      className="animate-[role-enter_300ms_ease] inline-flex rounded-full border border-[rgba(143,61,29,0.14)] bg-[rgba(255,255,255,0.58)] px-4 py-2.5 font-semibold text-[var(--accent-deep)]"
    >
      {roles[index]}
    </span>
  );
}
