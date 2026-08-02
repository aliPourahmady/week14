import React from "react";

function SearchBox({ search, setSearch, searchHandler }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value.toLowerCase().trim())}
      />
      <button onClick={searchHandler}>Search</button>
    </div>
  );
}

export default SearchBox;
