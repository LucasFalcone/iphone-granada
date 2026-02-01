export default function CategoryBadge({ label }) {
  return (
    <span
      className="
        inline-flex items-center
        rounded-full
        border border-gray-200
        bg-gray-50
        px-3 py-1
        text-xs font-semibold
        text-gray-700
        mt-1
        leading-none
      "
    >
      {label}
    </span>
  );
}
