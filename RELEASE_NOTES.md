# Release Notes

Release notes are maintained here and tagged in Git (`v1.0.0`, `v1.1.0`, …).  
Google Cloud Run revisions are labeled with `version=vX-X-X` (e.g. `v1-1-0` for v1.1.0).

---

## v1.1.0 (Current)

**Git tag:** `v1.1.0`  
**Deployed:** Google Cloud Run, region `asia-south1` (Mumbai, India). Service label: `version=v1-1-0`

### Changes

- **Pratyantardasha grid:** Current Pratyantardasha number is always shown in green in the grid, even when the same digit already appears (e.g. when Antardasha and Pratyantardasha are both 8). Server now adds one digit per dasha level (Mahadasha, Antardasha, Pratyantardasha) so each can be coloured correctly.
- **Deployment:** Default region changed from `us-central1` to `asia-south1` (Mumbai, India) for lower latency in India. Removed us-central1 deployment; all deploys use Mumbai.
- **Docs:** `DEPLOY.md` and `cloudbuild.yaml` updated to use `asia-south1`. Added this release notes file.

---

## v1.0.0

**Git tag:** `v1.0.0` (optional; initial commit was before tagging)  
**Deployed:** Google Cloud Run (initial deploy)

### Features

- Date of birth and full name input; Birth, Destiny, and Name numbers (Chaldean).
- Base Vedic grid with Birth/Destiny/Name number highlighting (amber for Name, one digit per cell).
- Mahadasha and Antardasha tables with selection.
- Pratyantardasha cards with dasha-highlighted grids (Mahadasha / Antardasha / Pratyantardasha colours); Name number in amber where applicable.
- Grid Analysis section: planes, yogas, combinations, interpretation, remedies.
- PDF export support.
- Docker and Cloud Build config for deployment.
