export interface AadhaarData {
  aadhaarNumber: string;
  name: string;
  dob: string;
  gender: string;
  mobile?: string;
  vid?: string;
  address: string;
  confidence: number;
}

export interface OCRResponse {
  success: boolean;
  message: string;
  data: AadhaarData;
  timestamp: string;
  correlationId: string;
}

export interface UploadFile {
  file: File | null;
  preview: string | null;
}
