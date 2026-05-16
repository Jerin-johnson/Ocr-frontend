import { useState } from "react";
import axios, { AxiosError } from "axios";
import type { OCRResponse } from "../types/aadhaar";

const API_URL = "https://ocr-production-f1de.up.railway.app/api/ocr/parse";

export const useAadhaarOCR = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OCRResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const processOCR = async (frontFile: File, backFile: File) => {
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("front", frontFile);
    formData.append("back", backFile);

    try {
      const { data } = await axios.post<OCRResponse>(API_URL, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 30000, // 30s timeout
      });
      setResult(data);
    } catch (err: unknown) {
      const message =
        err instanceof AxiosError
          ? err.response?.data.message
          : "Failed to process Aadhaar card'";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return { processOCR, loading, result, error, reset: () => setResult(null) };
};
