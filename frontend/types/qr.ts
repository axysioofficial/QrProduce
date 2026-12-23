export type QrFormat = "png" | "svg" | "jpeg";
export type QrSize = 256 | 512 | 1024;
export type QrErrorCorrectionLevel = "L" | "M" | "Q" | "H";
export type QrStyle = "square" | "rounded" | "dots";

export interface QrCustomization {
  size: QrSize;
  foregroundColor: string;
  backgroundColor: string;
  errorCorrectionLevel: QrErrorCorrectionLevel;
  margin: number;
  format: QrFormat;
  style: QrStyle;
}

export interface GenerateQrRequest extends QrCustomization {
  url: string;
}

export interface GeneratedQrData {
  imageData: string;
  originalUrl: string;
  format: QrFormat;
  mimeType: string;
  size: QrSize;
  foregroundColor: string;
  backgroundColor: string;
  errorCorrectionLevel: QrErrorCorrectionLevel;
  margin: number;
  style: QrStyle;
}

export interface ApiErrorDetail {
  field?: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: ApiErrorDetail[];
}

export interface ValidateUrlData {
  valid: boolean;
  url: string;
}

export type ToastVariant = "success" | "error" | "info";

export interface ToastMessage {
  id: number;
  message: string;
  variant: ToastVariant;
}
