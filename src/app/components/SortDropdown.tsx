import { SortOption } from "@/types/product";

interface SortDropdownProps {
    value: SortOption;
    onChange:(value: SortOption) => void;
}

const sortOptions = [
    {value: 'price-asc' as SortOption, label: "Price: Low to High"},
    {value: 'price-desc' as SortOption, label: "Price: High to Low"},
    {value: 'stock-asc' as SortOption, label: "Stock: Low to High"},
    {value: 'stock-desc' as SortOption, label: "Stock: High to Low"},
]

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as SortOption)}
      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
    >
      {sortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}