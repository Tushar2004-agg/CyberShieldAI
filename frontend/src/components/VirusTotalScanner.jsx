import { useState } from "react";
import API from "../services/api";

export default function VirusTotalScanner() {
  const [url, setUrl] = useState("");
  const [result, setResult] =
    useState(null);

  const scanURL = async () => {
    try {
      const res = await API.post(
        "/virustotal/scan",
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
    <div className="mt-8 bg-gray-800 text-white p-6 rounded-2xl shadow">

      <h2 className="text-2xl font-bold mb-4">
        VirusTotal Reputation Check
      </h2>

      <input
        type="text"
        value={url}
        onChange={(e) =>
          setUrl(e.target.value)
        }
        placeholder="https://example.com"
        className="w-full p-3 border border-gray-600 bg-gray-900 text-white rounded-lg"
      />

      <button
        onClick={scanURL}
        className="bg-purple-600 text-white px-4 py-2 rounded-lg mt-4 hover:bg-purple-700"
      >
        Check URL
      </button>

      {result && (
        <div className="mt-4 bg-gray-900 p-4 rounded-lg">

          <p>
            <strong>
              Verdict:
            </strong>{" "}
            <span
              className={
                result.verdict ===
                "MALICIOUS"
                  ? "text-red-500"
                  : "text-green-500"
              }
            >
              {result.verdict}
            </span>
          </p>

          <p>
            <strong>
              Malicious:
            </strong>{" "}
            {result.malicious}
          </p>

          <p>
            <strong>
              Suspicious:
            </strong>{" "}
            {result.suspicious}
          </p>

          <p>
            <strong>
              Harmless:
            </strong>{" "}
            {result.harmless}
          </p>

          <p>
            <strong>
              Undetected:
            </strong>{" "}
            {result.undetected}
          </p>

        </div>
      )}
    </div>
  );
}