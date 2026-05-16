import { ImageUploadArea } from "../components/upload/ImageUploadArea";
import { Button } from "../components/common/Button";
import { useFileUpload } from "../hooks/useFileUpload";
import { useAadhaarOCR } from "../hooks/useAadhaarOCR";
import { ParsedDataDisplay } from "../components/results/ParsedDataDisplay";

export default function Home() {
  const { front, back, handleFileSelect, removeFile } = useFileUpload();
  const { processOCR, loading, result, error } = useAadhaarOCR();

  const handleProcess = () => {
    if (front.file && back.file) {
      processOCR(front.file, back.file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-900">
          Aadhaar OCR System
        </h1>
        <p className="text-center text-gray-600 mb-10">
          Upload front & back • Extract data instantly
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <ImageUploadArea
              label="Aadhaar Front"
              fileState={front}
              onFileSelect={(f) => handleFileSelect("front", f)}
              onRemove={() => removeFile("front")}
            />

            <ImageUploadArea
              label="Aadhaar Back"
              fileState={back}
              onFileSelect={(f) => handleFileSelect("back", f)}
              onRemove={() => removeFile("back")}
            />

            <Button
              onClick={handleProcess}
              isLoading={loading}
              className="w-full py-4 text-lg"
              disabled={!front.file || !back.file}
            >
              {loading ? "Processing..." : "Process Aadhaar Card"}
            </Button>
          </div>

          {/* Results */}
          <div>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl">
                {error}
              </div>
            )}

            {result && <ParsedDataDisplay data={result.data} />}
          </div>
        </div>
      </div>
    </div>
  );
}
