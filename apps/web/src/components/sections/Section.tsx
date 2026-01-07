import { type ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  fullWidth?: boolean;
}

/**
 * Reusable Section component with consistent spacing
 */
export function Section({
  children,
  className = "",
  containerClassName = "",
  id,
  fullWidth = false,
}: SectionProps) {
  return (
    <section id={id} className={`py-16 md:py-20 lg:py-24 ${className}`}>
      <div
        className={fullWidth ? "w-full" : "container mx-auto px-4 sm:px-6 lg:px-8"}
      >
        <div className={containerClassName}>{children}</div>
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center" | "right";
}

/**
 * Reusable Section Header component
 */
export function SectionHeader({
  subtitle,
  title,
  description,
  className = "",
  align = "left",
}: SectionHeaderProps) {
  const alignClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <div className={`${alignClasses[align]} ${className}`}>
      {subtitle && (
        <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-2">
          {subtitle}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
