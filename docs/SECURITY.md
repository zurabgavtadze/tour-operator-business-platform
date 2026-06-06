# Public Repository Safety Notes

This repository is designed for public review and recruitment.

## Excluded From Public Version

- `.env` files
- credentials
- API keys
- admin dashboard code
- backend data stores
- customer records
- private media
- business-specific payment logic
- production email templates
- admin URLs and private route names

## Before Publishing Changes

Run a local audit:

```bash
grep -RInE "(@gmail|@icloud|@yahoo|\\+995|api[_-]?key|secret|token|password|reservation-leads|dashboard|studio)" .
```

Review every match before pushing.

## Git History Policy

This repository should be created with a fresh first commit. Do not copy private
repository history into this public repository.
