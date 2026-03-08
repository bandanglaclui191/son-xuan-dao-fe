import { cn } from "@/lib/utils";

export function SectionTitle({ title, subtitle, light = false, className }) {
  return (
    <div className={cn("text-center max-w-2xl mx-auto", className)}>
      <h2
        className={cn(
          "text-2xl md:text-3xl lg:text-4xl font-bold",
          light ? "text-white" : "text-gray-900"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-3 text-base md:text-lg",
            light ? "text-gray-300" : "text-gray-500"
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-4 mx-auto w-16 h-1 rounded-full",
          light ? "bg-accent" : "bg-brand-500"
        )}
      />
    </div>
  );
}