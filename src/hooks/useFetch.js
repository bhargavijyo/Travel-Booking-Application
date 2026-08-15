import { useEffect, useState } from "react";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();

    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error("Unable to fetch data.");
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}