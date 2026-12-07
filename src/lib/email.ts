/**
 * Email sending over SMTP.
 * Only used in Server Actions and API routes — never import in client components.
 */

import nodemailer from "nodemailer";

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT ?? 587);
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const FROM_EMAIL = process.env.EMAIL_FROM ?? `Midialogia.social <${SMTP_USER}>`;
const REPLY_TO = process.env.EMAIL_REPLY_TO;

function getTransport() {
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    requireTLS: SMTP_PORT !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

interface ApprovalEmailParams {
  to: string;
  memberName: string;
}

/**
 * Send an approval confirmation email to a newly approved member.
 */
export async function sendApprovalEmail({ to, memberName }: ApprovalEmailParams) {
  const transport = getTransport();

  if (!transport) {
    console.warn("[sendApprovalEmail] SMTP not configured, skipping email");
    return null;
  }

  try {
    return await transport.sendMail({
    from: FROM_EMAIL,
    replyTo: REPLY_TO,
    to,
    subject: "🎉 Seu cadastro no Midialogia.social foi aprovado!",
    html: `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Cadastro aprovado — Midialogia.social</title>
</head>
<body style="margin:0;padding:0;background:#09090b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#09090b;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#18181b;border:1px solid #27272a;border-radius:12px;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="background:#312e81;padding:32px 32px 28px;text-align:center;">
              <p style="margin:0;font-size:28px;font-weight:700;color:#e0e7ff;letter-spacing:-0.5px;">
                mídia social
              </p>
              <p style="margin:6px 0 0;font-size:12px;color:#a5b4fc;letter-spacing:0.05em;text-transform:uppercase;">
                Rede de Ex-Alunos · UNICAMP
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:36px 32px 32px;">
              <p style="margin:0 0 8px;font-size:22px;font-weight:600;color:#fafafa;line-height:1.3;">
                Olá, ${escapeHtml(memberName)}! 👋
              </p>
              <p style="margin:16px 0;font-size:15px;color:#a1a1aa;line-height:1.6;">
                Ótima notícia! Seu cadastro na plataforma <strong style="color:#e0e7ff;">Midialogia.social</strong> foi <strong style="color:#22c55e;">aprovado</strong>.
              </p>
              <p style="margin:0 0 28px;font-size:15px;color:#a1a1aa;line-height:1.6;">
                Agora você tem acesso completo à rede de ex-alunos da Comunicação Social/UNICAMP. Aproveite para explorar perfis, contribuir com a biblioteca e se reconectar com antigos colegas.
              </p>

              <!-- CTA -->
              <table cellpadding="0" cellspacing="0" style="margin:0 0 32px;">
                <tr>
                  <td style="background:#4f46e5;border-radius:8px;">
                    <a href="https://midialogia.social/feed"
                       style="display:inline-block;padding:12px 28px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:8px;">
                      Acessar a plataforma →
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Info box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#1c1c1e;border:1px solid #27272a;border-radius:8px;margin-bottom:28px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:#71717a;text-transform:uppercase;letter-spacing:0.06em;">
                      O que você pode fazer agora
                    </p>
                    <ul style="margin:0;padding:0 0 0 18px;font-size:14px;color:#a1a1aa;line-height:1.8;">
                      <li>Explorar a <a href="https://midialogia.social/roster" style="color:#818cf8;">rede de membros</a></li>
                      <li>Publicar seus <a href="https://midialogia.social/trabalhos" style="color:#818cf8;">trabalhos e projetos</a></li>
                      <li>Consultar <a href="https://midialogia.social/disciplinas" style="color:#818cf8;">disciplinas</a> e <a href="https://midialogia.social/professores" style="color:#818cf8;">professores</a></li>
                      <li>Contribuir para a <a href="https://midialogia.social/library" style="color:#818cf8;">biblioteca colaborativa</a></li>
                    </ul>
                  </td>
                </tr>
              </table>

              <p style="margin:0;font-size:13px;color:#52525b;line-height:1.6;">
                Se tiver dúvidas, responda a este e-mail ou entre em contato pela plataforma.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px;border-top:1px solid #27272a;">
              <p style="margin:0;font-size:11px;color:#3f3f46;line-height:1.6;">
                Midialogia.social — Rede Comunitária de Ex-Alunos da Comunicação Social/UNICAMP<br/>
                Feito por <a href="https://cult.tools" style="color:#52525b;">cult.tools</a>. Dúvidas? Responda este e-mail.<br/>
                <a href="https://midialogia.social/privacidade" style="color:#52525b;">Política de Privacidade</a>
                ·
                <a href="https://midialogia.social/termos" style="color:#52525b;">Termos de Uso</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `.trim(),
    text: `
Olá, ${memberName}!

Seu cadastro no Midialogia.social foi APROVADO.

Agora você tem acesso completo à rede de ex-alunos da Comunicação Social/UNICAMP. Aproveite para explorar perfis, contribuir com a biblioteca e se reconectar com antigos colegas.

Acesse a plataforma: https://midialogia.social/feed

O que você pode fazer agora:
- Explorar a rede de membros: https://midialogia.social/roster
- Publicar seus trabalhos e projetos: https://midialogia.social/trabalhos
- Consultar disciplinas e professores: https://midialogia.social/disciplinas
- Contribuir para a biblioteca colaborativa: https://midialogia.social/library

Se tiver dúvidas, responda a este e-mail ou entre em contato pela plataforma.

---
Midialogia.social — Rede Comunitária de Ex-Alunos da Comunicação Social/UNICAMP
Feito por cult.tools — https://cult.tools
Política de Privacidade: https://midialogia.social/privacidade
Termos de Uso: https://midialogia.social/termos
    `.trim(),
    });
  } catch (error) {
    console.error("[sendApprovalEmail] SMTP error:", error);
    return null;
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
