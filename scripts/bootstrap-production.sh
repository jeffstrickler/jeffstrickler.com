#!/usr/bin/env bash
#
# One-time production bootstrap for jeffstrickler.com.
#
# RUN THIS IN THE RENDER SHELL (Dashboard -> jeffstrickler-web -> Shell), not on
# your laptop. The seed uploads images through Payload, which writes them to the
# filesystem of whatever machine runs it. Run it locally against the production
# database and you get DB rows pointing at files that only exist on your Mac —
# every image on the live site 404s. Running it on Render writes them to the
# persistent disk mounted at MEDIA_DIR (/var/data/media).
#
#   ./scripts/bootstrap-production.sh
#
# This is a BOOTSTRAP, not a sync. It never duplicates rows (media upserts by
# filename, projects by slug, the admin user is only created when none exists),
# but it does rewrite every global with the values in src/seed/index.ts.
#
# So: safe to re-run while production content still matches the seed. Once you
# start editing pages in /admin, re-running REVERTS those edits. After that,
# make content changes in /admin and schema changes via migrations instead.

set -euo pipefail

fail() { echo "❌ $1" >&2; exit 1; }

echo "── preflight ──"

[ -n "${DATABASE_URL:-}" ] || fail "DATABASE_URL is not set."

DB_HOST="$(node -e 'process.stdout.write(new URL(process.env.DATABASE_URL).host)')"
echo "   database : $DB_HOST"

# Guard against pointing production tooling at a local database by mistake.
case "$DB_HOST" in
  localhost*|127.0.0.1*|*.local*)
    fail "DATABASE_URL points at '$DB_HOST' — that's a local database, not production."
    ;;
esac

# The whole reason this script exists: media must land on the persistent disk.
[ -n "${MEDIA_DIR:-}" ] || fail "MEDIA_DIR is not set. Run this in the Render Shell, where render.yaml sets MEDIA_DIR=/var/data/media."

echo "   mediaDir : $MEDIA_DIR"
mkdir -p "$MEDIA_DIR"
[ -w "$MEDIA_DIR" ] || fail "MEDIA_DIR ($MEDIA_DIR) is not writable."

# Seed images ship in the repo; without them the seed cannot create media.
[ -d "src/seed/assets" ] || fail "src/seed/assets is missing — run from the repo root."
ASSETS=$(find src/seed/assets -type f -name '*.jpg' | wc -l | tr -d ' ')
echo "   assets   : $ASSETS images"
[ "$ASSETS" -gt 0 ] || fail "No seed images found in src/seed/assets."

echo
echo "── applying migrations ──"
npm run payload migrate

echo
echo "── seeding content ──"
npm run seed

echo
echo "── verifying ──"
npm run seed:verify

echo
echo "✅ Production bootstrap complete."
echo "   Next: log in at /admin and change the seeded admin password immediately."
