# TradedU (Next.js + Supabase starter)

Beginner-friendly starter for TradedU: login/signup with Supabase, pick Homeowner or Contractor, AI chat, project form, leads, licensing coach, and a grading directory.

## Quickstart (follow these steps in order)

### 1) Install the free tools
- **Node.js 18+**: https://nodejs.org (click the LTS installer and finish with defaults).
- **Git**: https://git-scm.com/downloads (Windows: keep defaults so Git goes on PATH).
- **VS Code** (optional editor): https://code.visualstudio.com.

### 2) Confirm the tools work
Open **PowerShell** (Windows) or **Terminal** (Mac) and run:
```powershell
git --version
node -v
```
Both should print a version number. If PowerShell says `git is not recognized`:
- Close and reopen PowerShell, or reboot once.
- Try the full path: `"C:\\Program Files\\Git\\bin\\git.exe" --version`.
- If that works, reinstall Git and keep the PATH option checked, or add `C:\\Program Files\\Git\\bin` to PATH.

### 3) Get the project onto your computer
- **Best (Git clone):**
  ```powershell
  # In the folder where you want the project (e.g., Desktop)
  git clone https://github.com/wdocustom/tradedu
  cd tradedu
  ```
- **If Git still isn’t working (ZIP download):** go to https://github.com/wdocustom/tradedu → green **Code** button → **Download ZIP** → unzip → open PowerShell/Terminal **inside** the extracted `tradedu` folder. You must see `package.json` when you run `dir` (Windows) or `ls` (Mac/Linux).

### 4) Add your Supabase keys
Copy the example env file, then edit the new file:
```powershell
copy .env.example .env.local   # Windows
# or
cp .env.example .env.local     # Mac/Linux
```
Open `.env.local` in any editor and paste your Supabase **Project URL** and **anon key**.

### 5) Install dependencies (must be inside the `tradedu` folder)
```bash
npm install
```

### 6) Run the site locally
```bash
npm run dev
```
Then open http://localhost:3000 in your browser. Login should work once your Supabase keys are in place.

### If you see errors
- **`npm error Missing script: "dev"`**: you are in the wrong folder. Run `dir` (Windows) or `ls` (Mac/Linux) and make sure `package.json` is listed. If not, `cd tradedu` first.
- **`git not recognized after install`**: use the full path once (`"C:\\Program Files\\Git\\bin\\git.exe" --version`), then reopen PowerShell or reinstall Git with PATH enabled.
- **Still stuck?** Delete the folder, redo steps 1–3, and try again.

## Supabase keys reminder
Go to https://supabase.com/dashboard → create a project → Project Settings → API → copy **Project URL** + **anon public key** → place in `.env.local`.

## Supabase tables
Create these tables in Supabase (SQL editor works great):

```sql
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  role text
);

create table projects (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users on delete cascade,
  project_type text,
  zip text,
  budget text,
  inserted_at timestamptz default now()
);
```

## Scripts
- `npm run dev` — start the Next.js app.
- `npm run lint` — run ESLint.
- `npm run build` — create a production build.
- `npm start` — run the production server.
