import { useState } from "react";
import API from "../services/api";

export default function URLScanner() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);

  const scanURL = async () => {
    try {
      const res = await API.post(
        "/url/analyze",
        {
          url,
        }
      );

      setResult(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="mt-8">

      <h2 className="text-2xl font-bold mb-4">
        URL Threat Scanner
      </h2>

      <input
        type="text"
        value={url}
        onChange={(e) =>
          setUrl(e.target.value)
        }
        placeholder="Enter URL here..."
        className="w-full p-3 border border-gray-600 bg-gray-900 text-white rounded-lg"
      />

      <button
        onClick={scanURL}
        className="bg-red-600 text-white px-4 py-2 rounded-lg mt-4 hover:bg-red-700"
      >
        Scan URL
      </button>

      {result && (
        <div className="mt-6 bg-gray-800 text-white p-4 rounded-xl shadow">

          <h3 className="text-xl font-bold mb-2">
            URL Scan Result
          </h3>

          <p>
            <strong>Risk Level:</strong>{" "}
            <span
              className={
                result.risk_level ===
                "HIGH"
                  ? "text-red-500"
                  : result.risk_level ===
                    "MEDIUM"
                  ? "text-yellow-500"
                  : "text-green-500"
              }
            >
              {result.risk_level}
            </span>
          </p>

          <p>
            <strong>
              Risk Score:
            </strong>{" "}
            {result.risk_score}
          </p>

          {result.reasons &&
            result.reasons.length >
              0 && (
              <div className="mt-3">
                <strong>
                  Reasons:
                </strong>

                <ul className="list-disc ml-5 mt-2">
                  {result.reasons.map(
                    (
                      reason,
                      index
                    ) => (
                      <li
                        key={
                          index
                        }
                      >
                        {reason}
                      </li>
                    )
                  )}
                </ul>
              </div>
            )}

        </div>
      )}
    </div>
  );
}