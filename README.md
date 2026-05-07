# Storage Management Platform

![Hero Banner](./public/readme/hero.png)

A file storage and sharing web app built with Next.js 15, TypeScript, Tailwind CSS, and Appwrite.

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Appwrite (Auth, Database, Storage)

## Features

- User authentication (sign up / sign in / sign out)
- File upload and file listing
- Thumbnail previews for uploaded files
- File metadata storage in Appwrite database
- Search and filtering

## Project Structure

```text
app/                # Next.js app routes and layouts
components/         # Reusable UI components
constants/          # App constants and configs
hooks/              # Custom React hooks
lib/                # Utilities, Appwrite config/actions
public/             # Static assets
types/              # TypeScript types/interfaces
```

## Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm
- Appwrite project (Cloud or self-hosted)

## Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_APPWRITE_ENDPOINT="https://<your-region>.cloud.appwrite.io/v1"
NEXT_PUBLIC_APPWRITE_PROJECT="<your_project_id>"
NEXT_PUBLIC_APPWRITE_DATABASE="<your_database_id>"
NEXT_PUBLIC_APPWRITE_USERS_COLLECTION="<users_collection_id>"
NEXT_PUBLIC_APPWRITE_FILES_COLLECTION="<files_collection_id>"
NEXT_PUBLIC_APPWRITE_BUCKET="<bucket_id>"
NEXT_APPWRITE_KEY="<appwrite_api_key>"
```

Notes:
- Use your **region-specific endpoint** (example: `sgp.cloud.appwrite.io`), not a different region.
- Keep `NEXT_APPWRITE_KEY` private and never commit it.

## Installation and Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm run start
```

## Appwrite Setup Checklist

1. Create an Appwrite project.
2. Create a database.
3. Create:
   - users collection
   - files collection
4. Ensure file document attributes match what the app writes (for example `bucketFileId`).
5. Create a storage bucket.
6. Set proper read permissions so uploaded files/thumbnails can be fetched.

## Common Issues

### 1) `Project is not accessible in this region`

Your endpoint region does not match your project region.  
Fix `NEXT_PUBLIC_APPWRITE_ENDPOINT` to the correct region.

### 2) `next/image hostname is not configured`

Add your Appwrite hostname (for example `sgp.cloud.appwrite.io`) to `images.remotePatterns` in `next.config.ts`.

### 3) Thumbnails not loading (`401` or timeout)

- Bucket/file permissions may block read access.
- For Appwrite image URLs, this project can render with plain `<img>` fallback in thumbnails to avoid optimizer fetch failures.

### 4) `Invalid document structure: Missing required attribute`

Your Appwrite collection schema does not match the document payload.  
Update schema attributes or align field names in code.

## Git Ignore

Local and sensitive files are ignored in `.gitignore`, including:
- `.env*` local variants
- `.next`, `node_modules`, caches
- IDE folders (`.idea`, `.vscode`)

## License

This project is for learning and development purposes.
