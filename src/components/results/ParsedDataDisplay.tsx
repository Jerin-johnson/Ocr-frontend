import { Copy, Check, AlertTriangle } from "lucide-react";
import type { AadhaarData } from "../../types/aadhaar";
import { useState } from "react";

interface Props {
  data: AadhaarData;
}

export const ParsedDataDisplay = ({ data }: Props) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const confidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-600 bg-green-100";
    if (confidence >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const formatField = (
    label: string,
    value: string | undefined,
    fieldKey: string,
  ) => {
    if (!value) return null;

    return (
      <div className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0 group">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="font-medium text-gray-900 break-all">{value}</p>
        </div>
        <button
          onClick={() => copyToClipboard(value, fieldKey)}
          className="opacity-0 group-hover:opacity-100 transition p-2 hover:bg-gray-100 rounded-lg"
          title="Copy"
        >
          {copiedField === fieldKey ? (
            <Check className="w-5 h-5 text-green-500" />
          ) : (
            <Copy className="w-5 h-5 text-gray-400 hover:text-gray-600" />
          )}
        </button>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5 text-white">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Parsed Aadhaar Data</h2>
          <div
            className={`px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5 ${confidenceColor(data.confidence)}`}
          >
            <AlertTriangle className="w-4 h-4" />
            Confidence: {data.confidence}%
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Personal Information */}
        <div>
          <h3 className="uppercase text-xs font-semibold tracking-widest text-gray-400 mb-4">
            Personal Information
          </h3>
          <div className="bg-gray-50 rounded-2xl p-5 space-y-1">
            {formatField("Aadhaar Number", data.aadhaarNumber, "aadhaar")}
            {formatField("Name", data.name, "name")}
            {formatField("Date of Birth", data.dob, "dob")}
            {formatField("Gender", data.gender, "gender")}
            {formatField("Mobile", data.mobile, "mobile")}
            {formatField("VID", data.vid, "vid")}
          </div>
        </div>

        {/* Address */}
        <div>
          <h3 className="uppercase text-xs font-semibold tracking-widest text-gray-400 mb-4">
            Address
          </h3>
          <div className="bg-gray-50 rounded-2xl p-5">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {data.address}
            </p>
          </div>
        </div>

        {/* API Response (for debugging / reference) */}
        <details className="bg-gray-900 text-gray-300 rounded-2xl p-5 text-sm">
          <summary className="cursor-pointer font-medium text-gray-200 mb-2">
            View Raw API Response
          </summary>
          <pre className="overflow-auto max-h-64 text-xs bg-black/50 p-4 rounded-xl">
            {JSON.stringify(data, null, 2)}
          </pre>
        </details>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 bg-gray-50 px-6 py-4 text-xs text-gray-500 flex items-center justify-between">
        <span>Processed successfully</span>
        {/* <span className="font-mono">ID: {Date.now().toString().slice(-8)}</span> */}
      </div>
    </div>
  );
};
