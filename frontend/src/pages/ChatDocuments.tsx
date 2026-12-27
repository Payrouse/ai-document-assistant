
import { useState, type FormEvent } from "react";

import {
  Bot,
  User,
  Send,
  FileText,
  Sparkles,
  Plus,
  MessageSquare,
  BookOpen,
  Clock,
  Loader2,
} from "lucide-react";

import { useDocuments } from "../contex/DocumentContext";
import type { DocumentFile } from "../types/document.types";
import { sendDocumentQuestion } from "../services/chat.service";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const suggestedQuestions = [
  "Summarize this document",
  "What are the main conclusions?",
  "What are the key points?",
];

function ChatDocuments() {
  const { documents } = useDocuments();

  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(
    null,
  );

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-message",
      role: "assistant",
      content:
        "Hello! Select one of your uploaded PDF documents and ask me a question about it.",
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const selectedDocument: DocumentFile | null =
    documents.find((doc) => doc.id === selectedDocumentId) ??
    documents.find((doc) => doc.status === "completed") ??
    documents[0] ??
    null;

  const canChat =
    selectedDocument?.status === "completed" &&
    Boolean(selectedDocument.serverId);

  const selectDocument = (document: DocumentFile) => {
    if (isLoading) return;

    setSelectedDocumentId(document.id);

    setMessages([
      {
        id: crypto.randomUUID(),
        role: "assistant",
        content: `I've selected ${document.name}. What would you like to know about this document?`,
      },
    ]);

    setInput("");
  };

  const sendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const question = input.trim();

    if (!question || !selectedDocument || !canChat || isLoading) return;

    const documentId = selectedDocument.serverId!;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: question,
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await sendDocumentQuestion(documentId, question);

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.answer,
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch (error: unknown) {
      console.error("Chat request error:", error);

      let errorMessage =
        "Something went wrong while generating the answer. Please try again.";

      if (
        typeof error === "object" &&
        error !== null &&
        "response" in error
      ) {
        const axiosError = error as {
          response?: {
            data?: {
              message?: string;
            };
            status?: number;
          };
        };

        if (axiosError.response?.data?.message) {
          errorMessage = axiosError.response.data.message;
        } else if (axiosError.response?.status === 429) {
          errorMessage =
            "The free AI request limit has been reached. Please try again later.";
        }
      }

      setMessages((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: errorMessage,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const startNewChat = () => {
    if (isLoading) return;

    setMessages([
      {
        id: crypto.randomUUID(),
        role: "assistant",
        content: selectedDocument
          ? `Let's start a new conversation about ${selectedDocument.name}. What would you like to know?`
          : "Select one of your uploaded PDF documents to get started.",
      },
    ]);

    setInput("");
  };

  const getStatusLabel = (document: DocumentFile) => {
    switch (document.status) {
      case "completed":
        return "Ready to chat";
      case "uploading":
        return "Uploading...";
      case "processing":
        return "Processing...";
      case "pending":
        return "Pending";
      case "error":
        return "Error";
      default:
        return document.status;
    }
  };

  const formatFileSize = (size: number) => {
    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="flex h-full min-h-[calc(100vh-100px)] flex-col gap-5">
      {/* Page header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
          <span>Workspace</span>
          <span>/</span>
          <span className="text-slate-900">Chat with Documents</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Chat with Documents
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Ask questions and get insights from your PDF documents.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-purple-50 px-3 py-2 text-sm font-medium text-purple-700">
            <Sparkles size={16} />
            AI Assistant
          </div>
        </div>
      </div>

      {/* Main chat layout */}
      <div className="grid min-h-[600px] flex-1 grid-cols-1 gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* Documents sidebar */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">My Documents</h2>

            <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-500">
              {documents.length}
            </span>
          </div>

          {documents.length === 0 ? (
            <div className="rounded-xl bg-slate-50 p-5 text-center">
              <FileText size={32} className="mx-auto text-slate-300" />

              <p className="mt-3 text-sm font-medium text-slate-700">
                No documents available
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-400">
                Upload a PDF document first to start a conversation.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {documents.map((document) => {
                const isSelected = selectedDocument?.id === document.id;

                return (
                  <button
                    key={document.id}
                    type="button"
                    onClick={() => selectDocument(document)}
                    disabled={isLoading}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? "border-purple-200 bg-purple-50"
                        : "border-transparent hover:bg-slate-50"
                    } disabled:cursor-not-allowed disabled:opacity-60`}
                  >
                    <div className="flex items-start gap-2">
                      <FileText
                        size={19}
                        className="mt-0.5 shrink-0 text-purple-600"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="break-words text-sm font-medium text-slate-800">
                          {document.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {formatFileSize(document.size)}
                        </p>

                        <p
                          className={`mt-2 text-xs font-medium ${
                            document.status === "completed"
                              ? "text-emerald-600"
                              : document.status === "error"
                                ? "text-red-500"
                                : "text-amber-600"
                          }`}
                        >
                          {getStatusLabel(document)}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Current document */}
          <div className="mt-5 border-t border-slate-100 pt-4">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Current document
            </h3>

            {selectedDocument ? (
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="flex items-center gap-2">
                  <FileText size={20} className="text-purple-600" />

                  <span className="text-sm font-medium text-slate-700">
                    Active PDF
                  </span>
                </div>

                <p className="mt-2 break-words text-sm text-slate-600">
                  {selectedDocument.name}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {getStatusLabel(selectedDocument)}
                </p>
              </div>
            ) : (
              <p className="text-sm text-slate-400">No document selected.</p>
            )}
          </div>

          {/* Tip */}
          <div className="mt-5 rounded-xl bg-purple-50 p-3">
            <div className="flex items-center gap-2 text-purple-700">
              <BookOpen size={17} />
              <span className="text-sm font-semibold">Tip</span>
            </div>

            <p className="mt-2 text-xs leading-5 text-purple-700">
              Select a completed document before asking questions.
            </p>
          </div>
        </aside>

        {/* Conversation area */}
        <section className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {/* Chat header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                <Bot size={22} />
              </div>

              <div className="min-w-0">
                <h2 className="font-semibold text-slate-800">
                  AI Document Assistant
                </h2>

                <p className="flex items-center gap-1 text-xs text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  OpenRouter AI
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={startNewChat}
              disabled={isLoading}
              className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              <Plus size={16} />
              New chat
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-6 overflow-y-auto p-4 sm:p-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    message.role === "assistant"
                      ? "bg-purple-100 text-purple-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {message.role === "assistant" ? (
                    <Bot size={19} />
                  ) : (
                    <User size={19} />
                  )}
                </div>

                <div
                  className={`max-w-[85%] sm:max-w-[75%] ${
                    message.role === "user" ? "text-right" : ""
                  }`}
                >
                  <p className="mb-1 text-xs font-medium text-slate-400">
                    {message.role === "assistant" ? "AI Assistant" : "You"}
                  </p>

                  <div
                    className={`whitespace-pre-wrap rounded-2xl p-4 text-left text-sm leading-6 ${
                      message.role === "assistant"
                        ? "rounded-tl-sm bg-slate-50 text-slate-700"
                        : "rounded-tr-sm bg-purple-600 text-white"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              </div>
            ))}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                  <Bot size={19} />
                </div>

                <div>
                  <p className="mb-1 text-xs font-medium text-slate-400">
                    AI Assistant
                  </p>

                  <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm bg-slate-50 p-4 text-sm text-slate-500">
                    <Loader2 size={16} className="animate-spin" />
                    Analyzing your document...
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Suggested questions */}
          {messages.length === 1 && canChat && (
            <div className="px-4 pb-4 sm:px-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Suggested questions
              </p>

              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => setInput(question)}
                    className="rounded-full border border-purple-200 px-3 py-2 text-xs text-purple-700 transition hover:bg-purple-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-slate-100 p-4 sm:p-6">
            {!selectedDocument ? (
              <p className="rounded-xl bg-slate-50 p-4 text-center text-sm text-slate-500">
                Upload a PDF to start chatting.
              </p>
            ) : !canChat ? (
              <p className="rounded-xl bg-amber-50 p-4 text-center text-sm text-amber-700">
                Your document is not ready yet or is missing its server ID.
                Please upload the PDF again if necessary.
              </p>
            ) : (
              <form onSubmit={sendMessage}>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 transition focus-within:border-purple-400 focus-within:ring-2 focus-within:ring-purple-100">
                  <MessageSquare
                    size={19}
                    className="ml-2 shrink-0 text-slate-400"
                  />

                  <input
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="Ask anything about your document..."
                    disabled={isLoading}
                    className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />

                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-600 text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Send message"
                  >
                    {isLoading ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Send size={18} />
                    )}
                  </button>
                </div>
              </form>
            )}

            <p className="mt-3 flex items-center justify-center gap-1 text-center text-xs text-slate-400">
              <Clock size={12} />
              Responses are generated from your document content.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ChatDocuments;
