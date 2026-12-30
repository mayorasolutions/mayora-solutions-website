import type { ReactNode } from "react";

export const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

export const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

interface FastRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function FastReveal({
  children,
  className = "",
}: FastRevealProps) {
  return <div className={className}>{children}</div>;
}

interface HeroEntranceProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function HeroEntrance({
  children,
  className = "",
}: HeroEntranceProps) {
  return <div className={className}>{children}</div>;
}

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
}

export function StaggerGrid({ children, className = "" }: StaggerGridProps) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

interface SpringCardProps {
  children: ReactNode;
  className?: string;
}

export function SpringCard({ children, className = "" }: SpringCardProps) {
  return (
    <div
      className={`transition-transform duration-150 ease-out hover:-translate-y-1 active:scale-[0.985] ${className}`}
    >
      {children}
    </div>
  );
}
