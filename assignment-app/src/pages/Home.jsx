function Home() {
  return (
    <div className="container mt-4 mb-5">
      <h1 className="mb-4">User Mobile Device Behavior Dataset</h1>

      <p>
        Sourced from this{" "}
        <a
          href="https://www.kaggle.com/datasets/valakhorasani/mobile-device-usage-and-user-behavior-dataset?resource=download"
          target="_blank"
          rel="noreferrer"
        >
          Kaggle Dataset
        </a>
      </p>

      <p>
        This dataset provides a comprehensive analysis of mobile device usage
        patterns and user behavior classification. It contains 700 samples of
        user data, including metrics such as app usage time, screen-on time,
        battery drain, and data consumption. Each entry is categorized into one
        of five user behavior classes, ranging from light to extreme usage,
        allowing for insightful analysis and modeling.
      </p>

      <h2 className="mt-4">Key Features</h2>

      <ul className="list-group">
        <li className="list-group-item">
          <strong>User ID:</strong> Unique identifier for each user.
        </li>

        <li className="list-group-item">
          <strong>Device Model:</strong> Model of the user's smartphone.
        </li>

        <li className="list-group-item">
          <strong>Operating System:</strong> The OS of the device (iOS or
          Android).
        </li>

        <li className="list-group-item">
          <strong>App Usage Time:</strong> Daily time spent on mobile
          applications, measured in minutes.
        </li>

        <li className="list-group-item">
          <strong>Screen On Time:</strong> Average hours per day the screen is
          active.
        </li>

        <li className="list-group-item">
          <strong>Battery Drain:</strong> Daily battery consumption in mAh.
        </li>

        <li className="list-group-item">
          <strong>Number of Apps Installed:</strong> Total apps available on
          the device.
        </li>

        <li className="list-group-item">
          <strong>Data Usage:</strong> Daily mobile data consumption in
          megabytes.
        </li>

        <li className="list-group-item">
          <strong>Age:</strong> Age of the user.
        </li>

        <li className="list-group-item">
          <strong>Gender:</strong> Gender of the user (Male or Female).
        </li>

        <li className="list-group-item">
          <strong>User Behavior Class:</strong> Classification of user behavior
          based on usage patterns (1 to 5).
        </li>
      </ul>
    </div>
  );
}

export default Home;