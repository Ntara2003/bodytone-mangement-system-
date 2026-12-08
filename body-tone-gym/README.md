# Body Tone Gym Management System

Local-first gym management application for Body Tone Gym (South Africa). Money is stored as integer cents and displayed in ZAR. Dates and business-day decisions use `Africa/Johannesburg`.

## Current implementation status

This repository is a runnable foundation, not a completed production gym platform. Implemented in this initial build: Next.js App Router shell, SQLite schema, schema bootstrap migration, owner seed, bcrypt password verification, signed httpOnly JWT cookie session, basic role guard, dashboard counts, member/plan/payment/access read pages, pure membership access decision helper with Vitest tests, simulator scan endpoint, per-device-secret verify endpoint, and isolated ZKTeco ADMS parsing/poll endpoint skeleton.

Not yet complete: member create/edit/freeze/cancel actions, membership purchase/renewal transactions, payment recording and printable receipts, full check-in workflow, financial charts and CSV exports, staff CRUD, device CRUD/secret generation UI, biometric consent/enrolment actions, access block/unblock and device command reconciliation, 15-minute expiry job, request rate limiting, full Zod validation on every mutation, real ZKTeco command dialect/acknowledgements, and hardware commissioning. Do not deploy this initial foundation for real gate control or real member data until these are completed and independently tested.

## Requirements

- Node.js 22 LTS recommended
- npm
- No paid services or external APIs required

## Setup

```bash
cp .env.example .env
# Set SESSION_SECRET to a random secret of at least 32 characters.
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Open http://localhost:3000/login.

Initial owner login:

- Email: `owner@bodytone.co.za`
- Password: `ChangeMe123!`

**Change this password immediately before using the application.** Set a strong `SESSION_SECRET`; never use the development fallback in production.

## Environment

- `SESSION_SECRET`: random secret used to sign sessions (minimum 32 random characters).
- `DATABASE_PATH`: SQLite database path; defaults to `./data/gym.db`.
- `APP_URL`: application base URL for deployment configuration.

## Database

SQLite is stored at `./data/gym.db` and is gitignored. `npm run db:migrate` applies the checked-in SQL bootstrap schema. Drizzle schema definitions live in `src/db/schema.ts`; use `npm run db:generate` when evolving schema and commit generated migration files with the code change. Before applying generated migrations in a future release, update the migration runner to consume the generated migration journal.

Back up `./data/gym.db` daily. For a consistent SQLite backup, use SQLite's `.backup` command or stop the app before copying the database. Also retain a separate encrypted backup off the host.

## Biometric access architecture

Fingerprint matching is intended to happen on the terminal. The application stores only a numeric `biometricUserId` mapping and consent/enrolment timestamps; it must never ingest fingerprint images or templates. The app is the membership authorisation source of truth. `src/lib/access/adapter.ts` defines the adapter boundary; `SimulatorAdapter` and `ZktecoPushAdapter` are separate implementations.

The simulator route accepts a staff-authenticated test scan. The verify endpoint accepts `{ deviceSerial, biometricUserId }` and expects `x-device-secret`; the secret hash is SHA-256. Real device provisioning is not complete. ZKTeco ADMS payload formats and command dialects vary by model/firmware. The parser here supports one common tab-delimited attendance shape only; **it has not been tested against a real ZKTeco terminal**. The `/iclock/getrequest` endpoint is only a command-queue skeleton and does not yet implement full device acknowledgement semantics. No Hikvision or Suprema adapter is included yet.

The verify endpoint is a software decision interface; it cannot guarantee a sub-500ms response under every host/network condition. Use a local controller cache/allow-list for offline operation. A server outage must not prevent a safe exit.

### Gate safety

The gate must always allow free exit and must unlock on a fire alarm independently of this application. The app must never be the only means of opening or releasing the gate. Preserve manufacturer safety beams, emergency release, manual release and fire-system interfaces. Have a qualified access-control technician wire an isolated relay to the gate controller's designated low-voltage access input. Never wire Raspberry Pi GPIO directly to mains or motor terminals. Server failure must fall back to the controller's locally stored allow-list, with a documented expiry/reconciliation policy. Test all fail-safe and emergency behaviours before live operation.

### POPIA and biometric privacy

Fingerprint information is special personal information under POPIA. Obtain and record an appropriate lawful authorisation before enrolment; explain the purpose and retention period; use the data only for access control; restrict access to enrolment and access logs; encrypt secrets and protect the device/network; define deletion and incident-response procedures; and provide a reasonable alternative access method. Store no fingerprint image/template in this app. Access logs should be visible only to authorised owner/staff roles according to their duties and retained only as long as necessary for the stated purpose and legal obligations. Obtain South African privacy/legal advice before production deployment.

## Docker

```bash
cp .env.example .env
# Edit SESSION_SECRET before deployment
docker compose up --build -d
```

SQLite persists in the mounted `./data` directory. Use HTTPS at the reverse proxy and keep the database volume backed up. Do not expose the SQLite file or device secret values publicly.

## Scripts

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run db:generate`
- `npm run db:migrate`
- `npm run db:seed`

## Sensible defaults / decisions

- One gym/site and one local SQLite database.
- Currency is ZAR; amounts are integer cents.
- The default grace period is zero days.
- Device serial numbers are unique.
- Simulator device serial is `BTG-SIM-001`; register a simulator device and its secret before using authenticated device verification. The staff simulator page uses the local staff session.
- No online payment gateway, member app, class booking, trainer scheduling, messaging automation or live gate hardware commissioning in this MVP foundation.
