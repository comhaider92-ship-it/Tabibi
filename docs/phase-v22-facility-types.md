# Phase V22 — Expanded medical facilities and department grouping

- Keep the existing 38 doctor specialties unchanged as the current catalog baseline; later catalog organization can be handled separately.
- Facility registration and profile editing support hospitals, clinics, medical centers, laboratories, radiology centers, diagnostic centers, imaging centers, and pharmacies.
- Existing facility type values remain valid; new values are added by migration `1734700000000-ExpandMedicalFacilityTypes`.
- Public visibility remains approval-gated. New facilities remain pending until owner review.
- Facility owners can assign each service an optional department name, for example pediatrics, emergency, laboratory, or radiology.
- Patient facility details group available services under their department headings. For hospitals, the page is explicitly labeled as departments and services inside the hospital.
- Departments are currently represented as named groups of bookable services, not as separate independently registered facilities. This keeps booking attached to the actual facility and service.
- Run the database migration before using the new facility types or department grouping. A TypeScript build, migration integration test, and end-to-end booking test are still required.
