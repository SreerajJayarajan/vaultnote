# Contributing

Thanks for helping improve VaultNote.

## Development

1. Fork the repository and create a feature branch.
2. Install Node.js 20 or later.
3. Run `npm install` and `npm run dev`.
4. Before opening a pull request, run `npm run typecheck` and `npm run build`.

## Pull requests

- Keep changes focused and explain the user impact.
- Include screenshots for meaningful UI changes.
- Never commit credentials, personal data, database dumps or real vault contents.
- Do not introduce plaintext cloud storage for notes or tasks.
- Add or update tests when changing encryption, persistence or sync behaviour.

## Security-sensitive changes

Encryption and sync changes require careful review. Do not claim end-to-end security unless plaintext remains client-side throughout the complete data flow and the implementation has been tested.
