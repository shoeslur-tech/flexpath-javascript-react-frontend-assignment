function SearchResultsTable({ searchResults, loading, error }) {
  if (loading) {
    return <p>Loading Records...</p>;
  }

  if (searchResults.length === 0 && !error) {
    return null;
  }

  const headers =
    searchResults.length > 0 ? Object.keys(searchResults[0]) : [];

  return (
    <div className="table-responsive mt-4">

      {error && (
        <p className="text-danger">
          {error}
        </p>
      )}

      {searchResults.length > 0 && (
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              {headers.map((header) => (
                <th key={header} className="text-start">
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {searchResults.map((record, index) => (
              <tr key={index}>
                {headers.map((header) => (
                  <td key={header} className="text-start">
                    {record[header]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

    </div>
  );
}

export default SearchResultsTable;