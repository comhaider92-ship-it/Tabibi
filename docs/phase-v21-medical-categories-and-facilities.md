# Phase V21 — Medical specialties and diagnostic facilities

## Patient navigation
- Added a public grouped catalog endpoint: `GET /api/v1/medical-directory/categories`.
- The catalog separates doctor specialties from diagnostic services and includes Arabic display names and stable codes.
- Doctor specialty choices now include 38 selectable entries, covering the original core specialties plus neonatology, pediatric cardiology, infertility/IVF, gastroenterology, hepatology, nephrology, rheumatology, hematology, infectious diseases, allergy/immunology, emergency medicine, anesthesiology/intensive care, diagnostic/interventional radiology, laboratory medicine, rehabilitation, vascular surgery, neurosurgery, plastic/reconstructive surgery, and pediatric surgery. The catalog keeps stable codes and Arabic display names.
- Diagnostic choices include laboratories, MRI, x-ray, ultrasound, CT, mammography, ECG, echocardiography, bone density, and endoscopy.
- Existing doctor directory remains the source for doctor results; a selected specialty can be passed as the existing `specialty` filter. City remains the location filter; no district/area filter is introduced.

## Expanded patient preview
- The standalone preview now shows a searchable full-specialties page and a count shortcut from the patient home screen.
- The production patient home screen continues to load the grouped catalog from the public API, so the expanded backend list is the source of truth.
- Doctor profile editing now provides a searchable, scrollable specialty picker backed by the same public catalog; doctors select a standardized specialty rather than entering the main specialty as free text.
- The standalone preview's doctor registration uses the same 38-item catalog with in-list search, keeping the test journey aligned with the actual profile screen.

## Diagnostic facilities
- Added facility profiles, facility services, and patient facility booking requests.
- Public facility directory: `GET /api/v1/facilities?city=Basra&type=laboratory`.
- Active services for a facility: `GET /api/v1/facilities/:id/services`.
- Owner creates facilities and services; facilities remain pending until owner review approves them.
- Patient submits a booking request with facility, service, patient name, and requested date/time using `POST /api/v1/facilities/bookings` and an `Idempotency-Key` header.
- Patient can list their requests using `GET /api/v1/facilities/bookings/mine`.
- Booking requests are `requested`, not automatically confirmed. This avoids promising a live slot before the center's schedule/confirmation workflow is implemented. Database uniqueness prevents two active requests for the same service at the same facility and time.

## Database
Run migration `1732200000000-AddMedicalCategoriesAndFacilities` after the existing V20 migrations. TypeORM synchronize remains disabled.

## Verification
Run `python3 scripts_verify_v20.py` and `python3 scripts_verify_v21.py`. Static checks do not replace a TypeScript build, PostgreSQL migration test, or end-to-end booking test; those require installed dependencies and a running database.
