const filterTypeOptions = [
  "gender",
  "operatingSystem",
  "model",
  "behaviorclass"
];

function SearchMenu({
  filterType,
  setFilterType,
  keyword,
  setKeyword,
  loading,
  searchResults,
  handleSearch
}) {
  return (
    <form onSubmit={handleSearch}>
      <div className="mb-3 col-md-4">
        <label htmlFor="filterType" className="form-label">
          Filter Type
        </label>

        <select
          id="filterType"
          className="form-select"
          value={filterType}
          onChange={(event) => setFilterType(event.target.value)}
        >
          <option className="bg-dark text-light" value="">
            Select a Filter
          </option>

          {filterTypeOptions.map((option) => (
            <option
              className="bg-dark text-light"
              key={option}
              value={option}
            >
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3 col-md-4">
        <label htmlFor="keyword" className="form-label">
          Search Keyword
        </label>

        <input
          type="text"
          id="keyword"
          className="form-control"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-outline-dark">
        Search
      </button>

      <div className="mt-3">
        {loading ? (
          <p>Loading...</p>
        ) : searchResults.length === 0 ? (
          <p>No Records To Display</p>
        ) : (
          <p>Displaying {searchResults.length} Records</p>
        )}
      </div>
    </form>
  );
}

export default SearchMenu;