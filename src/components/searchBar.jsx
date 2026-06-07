import { useState } from "react";

const SearchBar = ({ onSearch, onClear, hasResult }) => {
  const [query, setQuery] = useState("");

  const formuGonder = (e) => {
    e.preventDefault();
    if (hasResult) {
      setQuery("");
      onClear();
    } else if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form className="arama-kutucugu" onSubmit={formuGonder}>
      <input
        type="text"
        className="arama-girisi"
        placeholder="Şehir adı girin... (örn: İstanbul)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        disabled={hasResult}
      />
      <button type="submit" className={`arama-butonu ${hasResult ? "reset-btn" : ""}`}>
        {hasResult ? "Sıfırla" : "Ara"}
      </button>
    </form>
  );
};

export default SearchBar;