#!/usr/bin/env bash
# Run ONCE after the is-a.dev pull request is merged and DNS for shreepatil.is-a.dev resolves.
# What it does:
#   1. Sets the GitHub Pages custom domain and waits for the HTTPS certificate
#   2. Enforces HTTPS on the Pages site
#   3. Adds a 301 from the old Netlify URL to the new domain (netlify.toml)
#   4. Updates the portfolio URL in the CV source files used by the job-search workspace
# Usage: bash scripts/finalize-domain.sh
set -euo pipefail

DOMAIN="shreepatil.is-a.dev"
REPO="ShreePatil19/portfolio_ShreePatil19"
CV_DIR="/d/Job search/career-ops"
OLD_URL="chipper-pavlova-3d9478.netlify.app"

cd "$(dirname "$0")/.."

echo "== 1. Checking DNS for $DOMAIN"
if ! nslookup -type=CNAME "$DOMAIN" 2>/dev/null | grep -qi "github.io"; then
  echo "DNS for $DOMAIN does not point at GitHub Pages yet."
  echo "Check the pull request at https://github.com/is-a-dev/register/pulls?q=is%3Apr+author%3AShreePatil19 and re-run once it is merged."
  exit 1
fi
echo "DNS ok"

echo "== 2. Setting the Pages custom domain"
gh api -X PUT "repos/$REPO/pages" -f cname="$DOMAIN" >/dev/null
echo "custom domain set to $DOMAIN"

echo "== 3. Waiting for the HTTPS certificate (can take a few minutes)"
for i in $(seq 1 30); do
  state=$(gh api "repos/$REPO/pages" --jq '.https_certificate.state // "unknown"')
  echo "   certificate state: $state"
  if [ "$state" = "approved" ]; then break; fi
  sleep 20
done
if gh api -X PUT "repos/$REPO/pages" -F https_enforced=true >/dev/null 2>&1; then
  echo "HTTPS enforced"
else
  echo "Could not enforce HTTPS yet; re-run this script in a few minutes (certificate still provisioning)."
fi

echo "== 3b. Pointing canonical, Open Graph, sitemap and robots at the new domain"
OLD_PAGES="https://shreepatil19.github.io/portfolio_ShreePatil19/"
sed -i "s#$OLD_PAGES#https://$DOMAIN/#g" index.html public/sitemap.xml public/robots.txt
gh repo edit "$REPO" --homepage "https://$DOMAIN" --description "Personal portfolio: React 19 + Vite, tested with Vitest, deployed to GitHub Pages at $DOMAIN" >/dev/null || true
git add index.html public/sitemap.xml public/robots.txt
git commit -m "chore: canonical and social URLs now point at $DOMAIN" || true

echo "== 4. Redirecting the old Netlify URL"
if ! grep -q "$DOMAIN" netlify.toml; then
  cat > netlify.toml <<EOF
# Legacy host. The portfolio now lives at https://$DOMAIN
[[redirects]]
  from = "https://$OLD_URL/*"
  to = "https://$DOMAIN/:splat"
  status = 301
  force = true

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
EOF
  git add netlify.toml
  git commit -m "chore: redirect legacy Netlify URL to $DOMAIN"
  git push
  echo "netlify.toml updated and pushed"
else
  echo "netlify.toml already redirects"
fi

echo "== 5. Updating the portfolio URL in the CV workspace"
for f in "$CV_DIR/cv.md" "$CV_DIR/config/profile.yml" "$CV_DIR/CV_FACTS.md"; do
  if [ -f "$f" ] && grep -q "$OLD_URL" "$f"; then
    sed -i "s#https://$OLD_URL/\\?#https://$DOMAIN#g; s#$OLD_URL#$DOMAIN#g" "$f"
    echo "updated $f"
  fi
done
echo "Rebuild the resume PDF afterwards so the embedded portfolio link points at the new domain:"
echo "  node \"C:/Users/Admin/.claude/skills/resume-builder/build.mjs\" --cv \"$CV_DIR/cv.md\" --role-brief <brief.json> --out public/resume/Shreeshailya_Patil_AI_ML_Engineer_CV.pdf --pages 2"

echo "== done. Verify: curl -sI https://$DOMAIN | head -1"
