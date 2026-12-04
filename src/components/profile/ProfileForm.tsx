"use client";

import { useState, useRef } from "react";
import { createClient } from "@/lib/supabase";
import type { Member } from "@/lib/types";

type FormState = Pick<
  Member,
  | "display_name"
  | "bio"
  | "current_role"
  | "current_location"
  | "portfolio_url"
  | "contact_email"
  | "linkedin_url"
  | "pronouns"
  | "current_organization"
  | "notify_on_update"
  | "accept_news"
>;

export default function ProfileForm({ member }: { member: Member }) {
  const [form, setForm] = useState<FormState>({
    display_name: member.display_name ?? "",
    bio: member.bio ?? "",
    current_role: member.current_role ?? "",
    current_location: member.current_location ?? "",
    portfolio_url: member.portfolio_url ?? "",
    contact_email: member.contact_email ?? "",
    linkedin_url: member.linkedin_url ?? "",
    pronouns: member.pronouns ?? "",
    current_organization: member.current_organization ?? "",
    notify_on_update: member.notify_on_update,
    accept_news: member.accept_news,
  });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(
    member.avatar_url
  );
  const fileRef = useRef<HTMLInputElement>(null);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setToast(null);

    const supabase = createClient();
    let avatar_url = member.avatar_url;

    // Upload avatar if a new file was selected
    const file = fileRef.current?.files?.[0];
    if (file) {
      const ext = file.name.split(".").pop();
      const path = `${member.id}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(path, file, { upsert: true });

      if (uploadError) {
        setToast("Erro ao enviar imagem.");
        setSaving(false);
        return;
      }

      const { data: urlData } = supabase.storage
        .from("avatars")
        .getPublicUrl(path);
      avatar_url = urlData.publicUrl;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updatePayload: any = {
      ...form,
      display_name: form.display_name || null,
      bio: form.bio || null,
      current_role: form.current_role || null,
      current_location: form.current_location || null,
      portfolio_url: form.portfolio_url || null,
      contact_email: form.contact_email || null,
      linkedin_url: form.linkedin_url || null,
      pronouns: form.pronouns || null,
      current_organization: form.current_organization || null,
      avatar_url,
      last_profile_update: new Date().toISOString(),
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const db = supabase as any;
    const { error } = await db
      .from("members")
      .update(updatePayload)
      .eq("id", member.id);

    setSaving(false);
    if (error) {
      setToast("Erro ao salvar. Tente novamente.");
    } else {
      setToast("Perfil atualizado com sucesso.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Avatar upload */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
          Foto de perfil
        </label>
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 overflow-hidden shrink-0"
            style={{ backgroundColor: "var(--nokia-primary)", borderRadius: "50%" }}
          >
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center text-white text-lg font-bold"
                style={{ backgroundColor: "var(--nokia-primary)" }}
              >
                {(member.display_name ?? member.full_name)[0]?.toUpperCase()}
              </div>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setAvatarPreview(URL.createObjectURL(f));
            }}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="text-sm text-nokia-accent"
            style={{ textDecoration: "underline" }}
          >
            Alterar foto
          </button>
        </div>
      </div>

      {/* Text fields */}
      <Field
        label="Nome de exibição"
        value={form.display_name ?? ""}
        onChange={(v) => set("display_name", v)}
        placeholder={member.full_name}
      />
      <Field
        label="Pronomes"
        value={form.pronouns ?? ""}
        onChange={(v) => set("pronouns", v)}
        placeholder="ela/dela, ele/dele…"
      />
      <Field
        label="Cargo atual"
        value={form.current_role ?? ""}
        onChange={(v) => set("current_role", v)}
        placeholder="Diretora de Criação"
      />
      <Field
        label="Organização atual"
        value={form.current_organization ?? ""}
        onChange={(v) => set("current_organization", v)}
        placeholder="Nome da empresa ou projeto"
      />
      <Field
        label="Cidade"
        value={form.current_location ?? ""}
        onChange={(v) => set("current_location", v)}
        placeholder="Campinas, SP"
      />
      <TextArea
        label="Bio"
        value={form.bio ?? ""}
        onChange={(v) => set("bio", v)}
        placeholder="Conte um pouco sobre você…"
        rows={4}
      />
      <Field
        label="Portfólio (URL)"
        value={form.portfolio_url ?? ""}
        onChange={(v) => set("portfolio_url", v)}
        placeholder="https://…"
        type="url"
      />
      <Field
        label="LinkedIn (URL)"
        value={form.linkedin_url ?? ""}
        onChange={(v) => set("linkedin_url", v)}
        placeholder="https://linkedin.com/in/…"
        type="url"
      />
      <Field
        label="E-mail de contato"
        value={form.contact_email ?? ""}
        onChange={(v) => set("contact_email", v)}
        placeholder="contato@exemplo.com"
        type="email"
      />
      {/* Checkboxes */}
      <div className="flex flex-col gap-3">
        <CheckField
          label="Notificar quando alguém atualizar o perfil"
          checked={form.notify_on_update}
          onChange={(v) => set("notify_on_update", v)}
        />
        <CheckField
          label="Aceito receber novidades da rede"
          checked={form.accept_news}
          onChange={(v) => set("accept_news", v)}
        />
      </div>

      {/* Toast */}
      {toast && (
        <p
          className="text-sm px-4 py-3"
          style={
            toast.startsWith("Erro")
              ? {
                  backgroundColor: "var(--nokia-error-dim)",
                  border: "4px solid var(--nokia-error)",
                  color: "var(--nokia-error)",
                }
              : {
                  backgroundColor: "rgba(0, 204, 68, 0.15)",
                  border: "4px solid var(--nokia-success)",
                  color: "var(--nokia-success)",
                }
          }
        >
          {toast}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="nokia-btn-primary disabled:opacity-50 disabled:cursor-not-allowed self-start"
      >
        {saving ? "Salvando…" : "Salvar perfil"}
      </button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="nokia-input"
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="nokia-input resize-none"
      />
    </div>
  );
}

function CheckField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4"
        style={{ accentColor: "var(--nokia-accent)" }}
      />
      <span className="text-sm text-nokia-text-secondary">{label}</span>
    </label>
  );
}
