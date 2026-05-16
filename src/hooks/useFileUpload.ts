import { useState } from "react";
import type { UploadFile } from "../types/aadhaar";

export const useFileUpload = () => {
  const [front, setFront] = useState<UploadFile>({ file: null, preview: null });
  const [back, setBack] = useState<UploadFile>({ file: null, preview: null });

  const handleFileSelect = (side: "front" | "back", file: File) => {
    const preview = URL.createObjectURL(file);
    const setter = side === "front" ? setFront : setBack;

    setter({ file, preview });
  };

  const removeFile = (side: "front" | "back") => {
    const setter = side === "front" ? setFront : setBack;
    setter((prev) => {
      if (prev.preview) URL.revokeObjectURL(prev.preview);
      return { file: null, preview: null };
    });
  };

  return { front, back, handleFileSelect, removeFile };
};
