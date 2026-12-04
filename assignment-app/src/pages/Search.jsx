import { useState } from "react";
import SearchMenu from "../components/SearchMenu.jsx";
import SearchMetrics from "../components/SearchMetrics.jsx";
import SearchResultsTable from "../components/SearchResultsTable.jsx";



function Search({ searchResults, setSearchResults }) {
  const [filterType, setFilterType] = useState("");
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (event) => {
  event.preventDefault();

  setLoading(true);
  setError("");

  try {
    let url = "/api/data/search";

    if (keyword) {
      url += `?filterType=${filterType}&keyword=${encodeURIComponent(keyword)}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to retrieve search results");
    }

    const data = await response.json();

    setSearchResults(data);
  } catch (error) {
    console.error("Error fetching data:", error);

    setError(error.message);
    setSearchResults([]);
  } finally {
    setLoading(false);
  }
};

return (
  <div className="container mt-4">
    <h1 className="mb-4">Search Through Dataset</h1>

    <SearchMenu
      filterType={filterType}
      setFilterType={setFilterType}
      keyword={keyword}
      setKeyword={setKeyword}
      loading={loading}
      searchResults={searchResults}
      handleSearch={handleSearch}
    />

    <SearchMetrics searchResults={searchResults} />

    <SearchResultsTable
      searchResults={searchResults}
      loading={loading}
      error={error}
    />
  </div>
);
}
export default Search;
