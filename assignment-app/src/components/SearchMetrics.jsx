function calculateAverage(numbers) {
  if (numbers.length === 0) {
    return 0;
  }

  const total = numbers.reduce((sum, number) => sum + number, 0);

  return total / numbers.length;
}

function calculateMedian(numbers) {
  if (numbers.length === 0) {
    return 0;
  }

  const sortedNumbers = [...numbers].sort((a, b) => a - b);
  const middle = Math.floor(sortedNumbers.length / 2);

  if (sortedNumbers.length % 2 === 0) {
    return (sortedNumbers[middle - 1] + sortedNumbers[middle]) / 2;
  }

  return sortedNumbers[middle];
}

function SearchMetrics({ searchResults }) {
  const appUsageTimes = searchResults.map(
    (record) => Number(record["App Usage Time (min/day)"])
  );

  const screenOnTimes = searchResults.map(
    (record) => Number(record["Screen On Time (hours/day)"])
  );

  const appsInstalled = searchResults.map(
    (record) => Number(record["Number of Apps Installed"])
  );

  const ages = searchResults.map(
    (record) => Number(record["Age"])
  );

  const appUsageAverage = calculateAverage(appUsageTimes);
  const appUsageMedian = calculateMedian(appUsageTimes);

  const screenTimeAverage = calculateAverage(screenOnTimes);
  const screenTimeMedian = calculateMedian(screenOnTimes);

  const appsAverage = calculateAverage(appsInstalled);
  const appsMedian = calculateMedian(appsInstalled);

  const ageAverage = calculateAverage(ages);
  const ageMedian = calculateMedian(ages);

  const numberFormatter = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  });

  return (
    <div className="row mt-4">

      <div className="col-md-6 col-lg-3 mb-3">
        <div className="card h-100">
          <div className="card-body">
            <h5 className="card-title">App Usage Time</h5>

            <p className="card-text">
              Average: {numberFormatter.format(appUsageAverage)} Minutes
            </p>

            <p className="card-text">
              Median: {numberFormatter.format(appUsageMedian)} Minutes
            </p>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-3 mb-3">
        <div className="card h-100">
          <div className="card-body">
            <h5 className="card-title">Screen On Time</h5>

            <p className="card-text">
              Average: {numberFormatter.format(screenTimeAverage)} Hours
            </p>

            <p className="card-text">
              Median: {numberFormatter.format(screenTimeMedian)} Hours
            </p>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-3 mb-3">
        <div className="card h-100">
          <div className="card-body">
            <h5 className="card-title">Number of Apps Installed</h5>

            <p className="card-text">
              Average: {numberFormatter.format(appsAverage)} Apps
            </p>

            <p className="card-text">
              Median: {numberFormatter.format(appsMedian)} Apps
            </p>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-3 mb-3">
        <div className="card h-100">
          <div className="card-body">
            <h5 className="card-title">Age</h5>

            <p className="card-text">
              Average: {numberFormatter.format(ageAverage)} Years
            </p>

            <p className="card-text">
              Median: {numberFormatter.format(ageMedian)} Years
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default SearchMetrics;