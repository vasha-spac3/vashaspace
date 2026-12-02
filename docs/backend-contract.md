# Backend integration boundary

The shipped application is a local prototype. No Supabase project, credential, authorization boundary or payment endpoint is configured.

## Domain relationships

`users → landlords → buildings → rental_units → listings`

Each unit has an availability record and append-only availability history; media belongs to a building or unit. Saved properties, saved searches, viewing appointments and enquiries belong to a tenant. Verification belongs to a unit and moderator. Audit events require a server-authenticated actor.

## PostGIS search

Use a `geography(Point, 4326)` column on units, GiST indexes, and a validated polygon converted with `ST_GeomFromGeoJSON`. Query polygon containment using `ST_Covers` to match Turf's inclusive boundary behaviour. Use `ST_DWithin` for distance constraints and viewport envelopes for visible-area search. Apply availability and ownership policy before returning rows. Never accept arbitrary SQL or an actor ID from the client as proof of identity.

## Repository migration

Implement `PropertyRepository` and the service interfaces in `src/services/contracts.ts`. Fetch authenticated server state into TanStack Query, hydrate normalized store records, and replace local mutations with optimistic repository operations that invalidate queries and roll back on errors. The current store is the local adapter's persistence mechanism. Do not use both the local seed and server records as authorities at once. Add explicit network loading, empty and failure states before switching the adapter.

## Availability consistency

Use a database transaction for status, confirmation timestamp, responsible actor and history. Occupied and reserved units must be excluded from available queries. Store timestamps in UTC; render them for the user locale. A server scheduler flags confirmations older than the reconfirmation window. Realtime events invalidate or patch active discovery queries; expired records leave recently-confirmed results automatically. Local date checks are presentation only, not enforcement.

## Security and operations

- Supabase Auth sessions; RLS policies scoped through landlord/caretaker relationships. Administrator status must be server controlled.
- Public reads return only published and approved listings with approximate coordinates. Keep precise addresses and landlord contacts private unless consented.
- Storage policies restrict writes by ownership. Validate content, size, MIME type and image dimensions. Generate optimized derivatives.
- Viewing and enquiry requests require validation, rate limits and server delivery with explicit consent. Keep contact details out of public audit output.
- Daraja requests execute on a backend only. Verify callbacks, deduplicate by transaction ID and use an idempotent ledger. Never trust a browser payment-success flag.
- Real analytics require event consent, aggregation and retention policies. Audit history must be tamper resistant, unlike the current local demonstration log.
- Verification requires human/operational checks; a prototype checkbox is not evidence of a verified property.
