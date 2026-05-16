import { Upload, X } from "lucide-react";
import type { UploadFile } from "../../types/aadhaar";

interface Props {
  label: string;
  fileState: UploadFile;
  onFileSelect: (file: File) => void;
  onRemove: () => void;
}

export const ImageUploadArea = ({
  label,
  fileState,
  onFileSelect,
  onRemove,
}: Props) => {
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) onFileSelect(file);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-400 transition-colors"
      >
        {fileState.preview ? (
          <div className="relative group">
            <img
              src={fileState.preview}
              alt={label}
              className="max-h-64 mx-auto rounded-lg shadow-md"
            />
            <button
              onClick={onRemove}
              className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition"
            >
              <X size={18} />
            </button>
          </div>
        ) : (
          <label className="cursor-pointer flex flex-col items-center">
            <Upload className="w-12 h-12 text-gray-400 mb-3" />
            <p className="text-gray-600">
              Drop image here or <span className="text-blue-600">browse</span>
            </p>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) =>
                e.target.files?.[0] && onFileSelect(e.target.files[0])
              }
            />
          </label>
        )}
      </div>
    </div>
  );
};
