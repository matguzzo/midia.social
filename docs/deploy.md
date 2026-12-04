# Deploy

Produção roda com Docker Compose num servidor próprio. O servidor só lê o repositório público; nenhuma credencial do GitHub fica nele.

## Primeira vez

```bash
git clone https://github.com/matguzzo/midia.social.git /srv/midia.social
cd /srv/midia.social
cp .env.example .env        # preencha com as chaves de produção
chmod 600 .env
./scripts/deploy.sh
```

## Atualizar

```bash
cd /srv/midia.social
./scripts/deploy.sh           # última versão de main
./scripts/deploy.sh v1.2.0    # uma tag ou commit específico
```

Se o build falhar ou o site não responder, o script volta sozinho para a versão anterior. O histórico fica em `deploy.log`.

Migrações SQL em `supabase/migrations/` não rodam automaticamente: aplique-as manualmente antes do deploy que depende delas.
