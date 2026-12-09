# Backup do banco

Toda noite o servidor copia o banco, criptografa com [age](https://age-encryption.org) e guarda as últimas 14 cópias em `/var/backups/midia`. A chave privada fica só com quem administra; o servidor só tem a chave pública e não consegue ler os próprios backups.

Arquivos do Storage (avatares, PDFs) não entram neste backup.

## Instalação (uma vez)

No computador de quem administra:

```bash
brew install age
age-keygen -o ~/midia-backup.key     # guarde este arquivo com cuidado
grep 'public key' ~/midia-backup.key # copie a linha age1...
```

No servidor:

```bash
apt install -y age
cat > /etc/midia-backup.env <<'CONF'
DATABASE_URL=
AGE_RECIPIENT=
CONF
chmod 600 /etc/midia-backup.env
nano /etc/midia-backup.env           # cole a connection string e a chave pública

/srv/midia.social/scripts/backup-db.sh   # teste: deve terminar com "ok"

echo '17 3 * * * root /srv/midia.social/scripts/backup-db.sh >> /var/log/midia-backup.log 2>&1' > /etc/cron.d/midia-backup
```

`DATABASE_URL`: no Supabase, Connect → Session pooler.

## Restaurar

```bash
scp root@SERVIDOR:/var/backups/midia/db-AAAA-MM-DDTHHMMZ.dump.age .
age -d -i ~/midia-backup.key db-AAAA-MM-DDTHHMMZ.dump.age > db.dump
pg_restore --no-owner --no-privileges -d "postgresql://..." db.dump
```
