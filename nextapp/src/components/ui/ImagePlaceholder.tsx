"use client";

interface ImagePlaceholderProps {
  icon?: React.ReactNode;
  label?: string;
  className?: string;
}

export default function ImagePlaceholder({
  icon = "🖼️",
  label = "Image Placeholder",
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div className={`placeholder-img w-full h-full min-h-[200px] flex-col gap-3 text-white/40 ${className}`}>
      <span className="text-4xl opacity-50">{icon}</span>
      <span className="text-sm font-medium uppercase tracking-wider">{label}</span>
    </div>
  );
}
