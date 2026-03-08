export function ColorCard({ color, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`group text-left transition-all duration-200 ${
        isSelected ? "ring-2 ring-brand-500 ring-offset-2 rounded-xl" : ""
      }`}
      title={`${color.name} - ${color.code}`}
    >
      <div
        className="aspect-square rounded-lg shadow-sm border border-gray-200
                   group-hover:shadow-md group-hover:scale-105 transition-all"
        style={{ backgroundColor: color.hex }}
      />
      <div className="mt-1.5 px-0.5">
        <p className="text-xs font-medium text-gray-800 truncate">{color.name}</p>
        <p className="text-[10px] text-gray-400">{color.code}</p>
      </div>
    </button>
  );
}