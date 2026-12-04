"use client";

import { useState, useRef } from "react";
import { createClient } from "@/lib/supabase";
import { Upload, X, CheckCircle, AlertCircle } from "lucide-react";

export type UploadBucket = "avatars" | "thumbnails";

export interface ImageUploadProps {
  bucket: UploadBucket;
  /** Path within the bucket, e.g. "{user_id}.jpg" or "{trabalho_id}.jpg" */
  path: string;
  /** Initial public URL to show as current value */
  value?: string | null;
  /** Max file size in bytes (default 5MB) */
  maxSizeBytes?: number;
  /** Accepted MIME types */
  accept?: string;
  /** Display label */
  label?: string;
  /** Called with the public URL on successful upload */
  onUpload?: (url: string) => void;
  /** Show a compact preview when there's an existing value */
  compact?: boolean;
}

type UploadState = "idle" | "preview" | "uploading" | "done" | "error";

export default function ImageUpload({
  bucket,
  path,
  value,
  maxSizeBytes = 5 * 1024 * 1024, // 5MB default
  accept = "image/jpeg,image/png,image/webp",
  label,
  onUpload,
  compact = false,
}: ImageUploadProps) {
  const [state, setState] = useState<UploadState>(value ? "idle" : "idle");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size
    if (file.size > maxSizeBytes) {
      setErrorMsg(`Ficheiro demasiado grande. Máximo ${Math.round(maxSizeBytes / 1024 / 1024)}MB.`);
      setState("error");
      return;
    }

    // Validate type
    const allowed = accept.split(",").map((t) => t.trim());
    if (!allowed.includes(file.type)) {
      setErrorMsg("Tipo de ficheiro não suportado. Usa JPG, PNG ou WebP.");
      setState("error");
      return;
    }

    // Client-side preview
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreviewUrl(ev.target?.result as string);
      setState("preview");
      setErrorMsg(null);
    };
    reader.readAsDataURL(file);
  }

  async function handleUpload() {
    const file = fileInputRef.current?.files?.[0];
    if (!file) return;

    setState("uploading");
    setUploadProgress(10);

    try {
      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(path, file, {
          cacheControl: "3600",
          upsert: true,
        });

      setUploadProgress(80);

      if (error) {
        // Try to extract a user-friendly message
        let msg = error.message;
        if (msg.includes("row-level security")) {
          msg = "Não tens permissão para carregar nesta pasta.";
        } else if (msg.includes("duplicate")) {
          msg = "Já existe um ficheiro com este nome.";
        }
        setErrorMsg(msg);
        setState("error");
        return;
      }

      // Get public URL
      const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(path);
      const publicUrl = urlData.publicUrl;

      setUploadProgress(100);
      setState("done");
      onUpload?.(publicUrl);

      // Reset to idle after a moment so user can upload again
      setTimeout(() => setState("idle"), 2000);
    } catch (err) {
      console.error("Upload error:", err);
      setErrorMsg("Erro ao carregar. Tenta novamente.");
      setState("error");
    }
  }

  function handleCancel() {
    if (fileInputRef.current) fileInputRef.current.value = "";
    setPreviewUrl(null);
    setErrorMsg(null);
    setState(value ? "idle" : "idle");
  }

  const currentUrl = state === "done" || state === "preview" ? previewUrl : value;

  return (
    <div className="flex flex-col gap-3">
      {label && (
        <p
          className="text-nokia-text-secondary"
          style={{ fontFamily: "'VT323', monospace", fontSize: "16px" }}
        >
          {label}
        </p>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileSelect}
        className="hidden"
        id={`upload-${bucket}-${path}`}
      />

      {/* Preview / current image */}
      {(currentUrl || previewUrl) && (
        <div className="relative inline-block">
          <img
            src={previewUrl ?? (value ?? "")}
            alt="Preview"
            className={compact ? "nokia-avatar nokia-avatar-md" : "nokia-avatar nokia-avatar-lg"}
            style={compact ? undefined : { width: "120px", height: "120px" }}
          />
          {state === "uploading" && (
            <div
              className="absolute inset-0 flex items-center justify-center bg-nokia-bg/60"
              style={{ borderRadius: "50%" }}
            >
              <div
                className="w-3/4 h-1 bg-nokia-border overflow-hidden"
              >
                <div
                  className="h-full bg-nokia-primary"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Idle: show choose button */}
      {state === "idle" && !previewUrl && (
        <label
          htmlFor={`upload-${bucket}-${path}`}
          className="nokia-btn-ghost cursor-pointer inline-flex items-center gap-2"
        >
          <Upload size={16} strokeWidth={2} />
          {value ? "Alterar imagem" : "Escolher imagem"}
        </label>
      )}

      {/* Preview: show confirm + cancel */}
      {state === "preview" && previewUrl && (
        <div className="flex gap-3 items-center">
          <button
            onClick={handleUpload}
            className="nokia-btn-primary inline-flex items-center gap-2"
          >
            <CheckCircle size={16} strokeWidth={2} />
            Carregar
          </button>
          <button
            onClick={handleCancel}
            className="nokia-btn-ghost inline-flex items-center gap-2"
          >
            <X size={16} strokeWidth={2} />
            Cancelar
          </button>
        </div>
      )}

      {/* Uploading */}
      {state === "uploading" && (
        <div className="flex items-center gap-3">
          <div
            className="flex-1 h-2 bg-nokia-border overflow-hidden"
            style={{ height: "4px" }}
          >
            <div
              className="h-full bg-nokia-primary"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          <span
            className="text-nokia-text-secondary"
            style={{ fontFamily: "'VT323', monospace", fontSize: "16px" }}
          >
            A carregar…
          </span>
        </div>
      )}

      {/* Done */}
      {state === "done" && (
        <p
          className="text-nokia-success inline-flex items-center gap-2"
          style={{ fontFamily: "'VT323', monospace", fontSize: "16px" }}
        >
          <CheckCircle size={16} strokeWidth={2} />
         Imagem carregada!
        </p>
      )}

      {/* Error */}
      {state === "error" && errorMsg && (
        <p
          className="text-nokia-danger inline-flex items-center gap-2"
          style={{ fontFamily: "'VT323', monospace", fontSize: "16px" }}
        >
          <AlertCircle size={16} strokeWidth={2} />
          {errorMsg}
        </p>
      )}

      {/* Compact usage note */}
      {compact && value && state === "idle" && (
        <label
          htmlFor={`upload-${bucket}-${path}`}
          className="text-nokia-text-muted cursor-pointer"
          style={{ fontFamily: "'VT323', monospace", fontSize: "14px" }}
        >
          Clicar para alterar
        </label>
      )}
    </div>
  );
}
