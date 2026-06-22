import { useState } from "react";
import API from "../services/api";

export default function URLScanner() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);

  const scanURL = async () => {
    try {
      const res = await API.post("/url/analyze", {
        url,
      });

      setResult(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="mt-8">

      <h2 className="text-2xl font-bold mb-4">
        Email Threat Scanner
      </h2>

      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL here..."
        className="w-full p-3 border rounded-lg"
      />

      <button
        onClick={scanURL}
        className="bg-red-600 text-white px-4 py-2 rounded-lg mt-4 hover:bg-red-700"
      >
        Scan URL
      </button>

      {result && (
        <div className="mt-6 bg-white p-4 rounded-xl shadow">

          <h3 className="text-xl font-bold mb-2">
            URL Scan Result
          </h3>

          <p>
            <strong>Risk Level:</strong>{" "}
            <span
              className={
                result.risk_level === "HIGH"
                  ? "text-red-600"
                  : "text-yellow-600"
              }
            >
              {result.risk_level}
            </span>
          </p>

          <p>
            <strong>Risk Score:</strong>{" "}
            {result.risk_score}
          </p>

        </div>
      )}
    </div>
  );
}