
import { useCallback, useState } from "react";
import { useDropzone, type FileRejection } from "react-dropzone";

import { useDocuments } from "../contex/DocumentContext";

import {
  uploadDocument,
  extractDocumentText,
} from "../services/document.service";

import {
  UploadCloud,
  FileText,
  ShieldCheck,
  X,
  CheckCircle2,
} from "lucide-react";

import DocumentCard from "../components/DocumentCard";
import type { DocumentFile } from "../types/document.types";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

function UploadDocuments() {
  const {
    documents,
    setDocuments,
    removeDocument,
    extractDocument,
  } = useDocuments();

  const [rejectionMessage, setRejectionMessage] = useState("");

  // Handle file selection and upload
  const onDrop = useCallback(
    async (
      acceptedFiles: File[],
      rejectedFiles: FileRejection[],
    ) => {
      setRejectionMessage("");

      // Handle rejected files
      if (rejectedFiles.length > 0) {
        const reasons = rejectedFiles.map((item) => {
          const name = item.file.name;
          const error = item.errors[0];

          if (error?.code === "file-too-large") {
            return `${name}: maximum size is 10 MB`;
          }

          if (error?.code === "file-invalid-type") {
            return `${name}: only PDF files are allowed`;
          }

          return `${name}: ${error?.message || "Invalid file"}`;
        });

        setRejectionMessage(reasons.join(". "));
      }

      if (acceptedFiles.length === 0) return;

      // Create document objects
      const newDocuments: DocumentFile[] = acceptedFiles.map((file) => ({
        id: crypto.randomUUID(),
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        status: "pending",
        progress: 0,
        uploadedAt: new Date(),
      }));

      // Add documents to global context
      setDocuments((current) => [
        ...newDocuments,
        ...current,
      ]);

      // Upload and extract each document
      const uploadFiles = newDocuments.map(async (document) => {
        try {
          // 1. Update status to uploading
          setDocuments((current) =>
            current.map((doc) =>
              doc.id === document.id
                ? { ...doc, status: "uploading" }
                : doc,
            ),
          );

          // 2. Upload PDF to backend
          const result = await uploadDocument(
            document.file,
            (progress) => {
              setDocuments((current) =>
                current.map((doc) =>
                  doc.id === document.id
                    ? { ...doc, progress }
                    : doc,
                ),
              );
            },
          );

          // 3. Save backend ID and update status
          setDocuments((current) =>
            current.map((doc) =>
              doc.id === document.id
                ? {
                    ...doc,
                    serverId: result.id,
                    status: "processing",
                    progress: 100,
                  }
                : doc,
            ),
          );

          // 4. Extract PDF text from backend
          const extracted = await extractDocumentText(result.id);

          // 5. Save extracted text in DocumentContext
          extractDocument(document.id, extracted.text);

          // 6. Mark document as completed
          setDocuments((current) =>
            current.map((doc) =>
              doc.id === document.id
                ? {
                    ...doc,
                    status: "completed",
                    progress: 100,
                  }
                : doc,
            ),
          );

          console.log(
            `Document processed successfully: ${document.name}`,
          );
        } catch (error) {
          console.error("Document processing error:", error);

          setDocuments((current) =>
            current.map((doc) =>
              doc.id === document.id
                ? {
                    ...doc,
                    status: "error",
                    error: "Could not upload or extract the document",
                  }
                : doc,
            ),
          );
        }
      });

      await Promise.all(uploadFiles);
    },
    [setDocuments, extractDocument],
  );

  // Configure Dropzone
  const {
    getRootProps,
    getInputProps,
    isDragActive,
    open,
  } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    maxSize: MAX_FILE_SIZE,
    multiple: true,
    noClick: true,
    noKeyboard: true,
  });

  // Document statistics
  const completedCount = documents.filter(
    (doc) => doc.status === "completed",
  ).length;

  const processingCount = documents.filter(
    (doc) =>
      doc.status === "uploading" ||
      doc.status === "processing",
  ).length;

  // Clear completed documents
  const clearDocuments = () => {
    setDocuments((current) =>
      current.filter(
        (doc) =>
          doc.status === "uploading" ||
          doc.status === "processing",
      ),
    );

    setRejectionMessage("");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Header */}
      <section>
        <p className="text-sm text-blue-600 font-semibold mb-2">
          DOCUMENT MANAGEMENT
        </p>

        <h1 className="text-3xl font-bold text-slate-900">
          Upload Documents
        </h1>

        <p className="text-slate-500 mt-2">
          Upload your PDF files and let AI analyze your documents.
        </p>
      </section>

      {/* Upload Area */}
      <section
        {...getRootProps()}
        className={`bg-white border-2 border-dashed rounded-2xl p-10 md:p-16 text-center transition ${
          isDragActive
            ? "border-blue-500 bg-blue-50"
            : "border-slate-300 hover:border-blue-400"
        }`}
      >
        <input {...getInputProps()} />

        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
          <UploadCloud size={34} />
        </div>

        <h2 className="text-xl font-bold text-slate-900 mt-6">
          {isDragActive
            ? "Drop your PDF files here"
            : "Drag and drop your files here"}
        </h2>

        <p className="text-slate-500 mt-3 text-sm">
          Or select files from your computer
        </p>

        <button
          type="button"
          onClick={open}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold text-sm transition"
        >
          Browse Files
        </button>

        <p className="text-xs text-slate-400 mt-5">
          Supported format: PDF · Maximum size: 10 MB per file
        </p>
      </section>

      {/* Rejection Message */}
      {rejectionMessage && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex gap-3">
          <X size={20} className="shrink-0" />

          <p className="text-sm">
            {rejectionMessage}
          </p>
        </div>
      )}

      {/* Information */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-sm text-slate-500">
            Total Documents
          </p>

          <h3 className="text-2xl font-bold mt-2">
            {documents.length}
          </h3>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-sm text-slate-500">
            Completed
          </p>

          <h3 className="text-2xl font-bold text-emerald-600 mt-2">
            {completedCount}
          </h3>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-sm text-slate-500">
            Processing
          </p>

          <h3 className="text-2xl font-bold text-amber-600 mt-2">
            {processingCount}
          </h3>
        </div>

      </section>

      {/* Documents List */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

        <div className="p-6 border-b border-slate-100 flex justify-between items-center">

          <div>
            <h2 className="font-bold text-lg">
              Uploaded Documents
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Manage your uploaded files
            </p>
          </div>

          {documents.length > 0 && (
            <button
              onClick={clearDocuments}
              className="text-sm text-red-500 hover:text-red-700 font-medium"
            >
              Clear completed
            </button>
          )}

        </div>

        <div className="p-5 space-y-4">

          {documents.length === 0 ? (
            <div className="text-center py-12">

              <FileText
                size={42}
                className="mx-auto text-slate-300"
              />

              <h3 className="font-semibold text-slate-700 mt-4">
                No documents uploaded
              </h3>

              <p className="text-sm text-slate-400 mt-2">
                Your documents will appear here.
              </p>

            </div>
          ) : (
            documents.map((document) => (
              <DocumentCard
                key={document.id}
                document={document}
                onRemove={removeDocument}
              />
            ))
          )}

        </div>
      </section>

      {/* Security */}
      <div className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4">

        <ShieldCheck
          className="text-blue-600 shrink-0"
          size={23}
        />

        <p className="text-sm text-blue-800">
          Your PDF documents are uploaded to the backend
          and processed for text extraction.
        </p>

        <CheckCircle2
          className="text-blue-600 ml-auto shrink-0"
          size={20}
        />

      </div>

    </div>
  );
}

export default UploadDocuments;
