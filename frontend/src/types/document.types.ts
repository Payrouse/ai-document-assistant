export type DocumentStatus =
  | "pending"
  | "uploading"
  | "processing"
  | "completed"
  | "error";

export interface DocumentFile {
  id: string;
  serverId?: string;
  extractedText?: string;
  file: File;
  name: string;
  size: number;
  type: string;
  status: DocumentStatus;
  progress: number;
  error?: string;
  uploadedAt: Date;
}
