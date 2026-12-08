# Security

Please report vulnerabilities privately via GitHub's **"Report a vulnerability"** (Security tab) instead of opening a public issue.

Design principles:

- Delegated permissions only – the app never acts with more rights than the signed-in person
- No app-only access, no `Sites.*` Graph scopes, no secrets in the package
- No inline script, no external script sources (SharePoint CSP compliant)
- The host bridge only forwards SharePoint REST calls to the tenant's own SharePoint host and Graph calls to `graph.microsoft.com/v1.0`

See [docs/PERMISSIONS.md](docs/PERMISSIONS.md) for the full permission model.
