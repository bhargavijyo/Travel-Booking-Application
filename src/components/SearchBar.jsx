import React from "react";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  ariaLabel = "Search",
  inputRef,
  onSubmit,
}) {
  return (
    <div className="search-field" onSubmit={onSubmit}>
      <span aria-hidden="true">⌕</span>
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={ariaLabel}
      />
    </div>
  );
}
