"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, User, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase";

export default function ProfileEditPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) return;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: member } = await (supabase as any)
        .from("members")
        .select("avatar_url")
        .eq("auth_user_id", user.id)
        .maybeSingle();
      if (member?.avatar_url) setPreview(member.avatar_url);
    });
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setSelectedFile(file);
    setError(null);
    setSuccess(false);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setError("Selecione uma imagem primeiro.");
      return;
    }

    setUploading(true);
    setError(null);
    setSuccess(false);

    const fd = new FormData();
    fd.append("avatar", selectedFile);

    try {
      const res = await fetch("/api/members/avatar", { method: "POST", body: fd });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Erro ao carregar avatar.");
        return;
      }

      setSuccess(true);
      setSelectedFile(null);
      // Update preview with actual uploaded URL
      if (data.avatar_url) setPreview(data.avatar_url);
    } catch {
      setError("Erro de rede. Tente novamente.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-1">
        <Link
          href="/profile"
          className="text-nokia-text-secondary hover:text-nokia-text"
          aria-label="Voltar"
        >
          <ArrowLeft size={20} />
        </Link>
        <h1 style={{ fontFamily: "'VT323', monospace", fontSize: "24px" }}>
          Editar perfil
        </h1>
      </div>
      <span className="nokia-heading-line mb-6" />

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Avatar upload */}
        <div className="bg-nokia-surface border-4 border-nokia-border p-6 flex flex-col items-center gap-4">
          <h2 className="nokia-section-label">Foto de perfil</h2>

          {/* Current / preview avatar */}
          <div className="relative">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img
              <img
                src={preview}
                alt="Avatar"
                className="nokia-avatar nokia-avatar-xl object-cover"
                style={{ width: "96px", height: "96px", fontSize: "36px" }}
              />
            ) : (
              <div className="nokia-avatar nokia-avatar-xl" style={{ fontSize: "36px" }}>
                <User size={40} strokeWidth={1.5} />
              </div>
            )}
          </div>

          <p
            className="text-nokia-text-secondary text-center"
            style={{ fontFamily: "'VT323', monospace", fontSize: "16px" }}
          >
            JPEG, PNG, WebP ou GIF · Máx. 2 MB
          </p>

          {/* Hidden file input + trigger button */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFileChange}
            className="hidden"
            id="avatar-input"
          />
          <label
            htmlFor="avatar-input"
            className="nokia-btn-ghost cursor-pointer flex items-center gap-2"
          >
            <Upload size={16} strokeWidth={2} />
            {selectedFile ? "Mudar imagem" : "Escolher imagem"}
          </label>

          {selectedFile && (
            <p
              className="text-nokia-text-secondary"
              style={{ fontFamily: "'VT323', monospace", fontSize: "16px" }}
            >
              {selectedFile.name}
            </p>
          )}

          {/* Status messages */}
          {error && (
            <p
              className="text-red-500"
              style={{ fontFamily: "'VT323', monospace", fontSize: "16px" }}
            >
              {error}
            </p>
          )}
          {success && (
            <p
              className="text-green-500"
              style={{ fontFamily: "'VT323', monospace", fontSize: "16px" }}
            >
              Avatar atualizado!
            </p>
          )}
        </div>

        {/* Save button */}
        <button
          type="submit"
          disabled={!selectedFile || uploading}
          className="nokia-btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              A carregar...
            </>
          ) : (
            <>
              <Upload size={16} />
              Guardar avatar
            </>
          )}
        </button>

        {/* Back link */}
        <Link href="/profile" className="text-center text-nokia-text-secondary hover:text-nokia-text"
          style={{ fontFamily: "'VT323', monospace", fontSize: "16px" }}>
          ← Voltar ao perfil
        </Link>
      </form>
    </div>
  );
}
