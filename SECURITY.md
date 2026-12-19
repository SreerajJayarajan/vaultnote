# Security Policy

## Reporting a vulnerability

Please do not disclose security vulnerabilities in public issues. Contact the repository owner privately through GitHub's security advisory reporting flow.

## Security notes

- Never commit Supabase service-role keys or other secrets.
- Browser builds may contain only the Supabase anon/publishable key; enforce Row Level Security.
- Treat local device compromise and malicious browser extensions as outside the protection of cloud encryption.
- The project is not independently audited. Do not use it as a high-assurance password manager or sole archive for critical information.
