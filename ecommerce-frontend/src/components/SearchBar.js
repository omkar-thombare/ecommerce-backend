import React from "react";
import { FiSearch, FiX } from "react-icons/fi";

function SearchBar({ value, onChange, placeholder = "Search products by name" }) {
  return (
    <label className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <FiSearch className="text-slate-400" />
      <input value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-transparent text-sm outline-none dark:text-white" placeholder={placeholder} />
      {value && (
        <button type="button" onClick={() => onChange("")} className="text-slate-400 transition hover:text-rose-600" aria-label="Clear search">
          <FiX />
        </button>
      )}
    </label>
  );
}

export default SearchBar;
