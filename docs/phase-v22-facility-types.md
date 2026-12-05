# Phase V22 — Expanded medical facility types

- Keep the existing 38 doctor specialties unchanged as the current catalog baseline.
- Facility registration and profile editing now accept hospitals, clinics, medical centers, laboratories, radiology centers, diagnostic centers, imaging centers, and pharmacies.
- Existing facility type values remain valid; new values are added by migration `1734700000000-ExpandMedicalFacilityTypes`.
- Public visibility remains approval-gated. New facilities remain pending until owner review.
- Facility services remain separately managed under each facility and retain their existing booking and schedule rules.
- This phase does not yet add a dedicated hospital-department hierarchy; that requires a separate data model and patient navigation work rather than misrepresenting departments as independent facilities.
- Run the database migration before using the new types. A TypeScript build, migration integration test, and end-to-end registration test are still required.
