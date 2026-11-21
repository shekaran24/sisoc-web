# SiSoC Web

Company website built with TanStack Start, React, TypeScript, and Tailwind CSS.

## Requirements

- Node.js 22.12 or newer
- npm

## Local Development

```sh
npm install
npm run dev
```

The development command applies pending SQLite migrations before starting Vite. The database is created at `data/sisoc.sqlite` when the contact form is first used. Set `DATABASE_PATH` to choose another location.

## Database

SQLite schema is defined in `drizzle/schema.ts`; migrations are stored in `drizzle/sqlite/`.

```sh
npm run db:generate
npm run db:migrate
```

After changing the schema, generate a migration, review its SQL, then apply it. Database files and local environment files are ignored by Git.

## Production

```sh
npm run build
npm start
```

The app runs as a Node.js server. Production hosting must provide persistent storage for the SQLite file. Set `DATABASE_PATH` to a file on that persistent volume; do not use ephemeral deployment storage for the database.

## Contact Form Security

Contact submissions are validated and stored by a server function. Same-origin CSRF checks, bounded input fields, a honeypot, and a per-email submission limit are enabled. Treat the database and its backups as sensitive because they contain contact details, and keep production secrets out of the repository.
