from pathlib import Path

root = Path(__file__).resolve().parent
otp = (root / "src/auth/otp.service.ts").read_text()
appointments = (root / "src/appointments/appointments.service.ts").read_text()
workflow = (root / ".github/workflows/tabibi-build.yml").read_text()
main = (root / "src/main.ts").read_text()
catalog = (root / "src/medical-directory/medical-directory.controller.ts").read_text()
preview = (root / "mobile/src/PreviewApp.tsx").read_text()
doctor_profile = (root / "mobile/src/screens/DoctorProfileScreen.tsx").read_text()
facility_create_dto = (root / "src/facilities/dto/create-facility.dto.ts").read_text()
facility_update_dto = (root / "src/facilities/dto/update-facility-profile.dto.ts").read_text()
facility_create_screen = (root / "mobile/src/screens/OwnerFacilityCreateScreen.tsx").read_text()
facility_edit_screen = (root / "mobile/src/screens/OwnerFacilitiesScreen.tsx").read_text()
facility_types_migration = (root / "src/database/migrations/1734700000000-ExpandMedicalFacilityTypes.ts").read_text()

new_facility_types = ["clinic", "medical_center", "pharmacy"]
checks = {
    "OTP attempt counter uses conditional atomic increment": 'attempts < :max' in otp and '"attempts" + 1' in otp,
    "OTP consume is single-use and expiry-bound": "consumeOnce" in otp and r'\"consumedAt\" IS NULL' in otp,
    "new OTP invalidates older active codes": otp.count("set({consumedAt:new Date()})") >= 2,
    "booking actor must be active patient": "booker.role !== UserRole.PATIENT" in appointments and "!booker.isActive" in appointments,
    "registered beneficiary cannot be another account": "dto.beneficiaryId !== bookerId" in appointments,
    "CI default repository permission is read-only": "permissions:\n  contents: read" in workflow,
    "CI uses committed lockfiles": workflow.count("npm ci --no-audit --no-fund") >= 2,
    "response security headers are enabled": all(x in main for x in ("nosniff", "Referrer-Policy", "X-Frame-Options")),
    "patient home exposes hospitals, clinics, labs and imaging services": all(x in (root / "mobile/src/screens/HomeScreen.tsx").read_text() for x in ("المستشفيات", "العيادات", "المختبرات", "الأشعة", "الرنين المغناطيسي", "المفراس CT", "السونار")),
    "patient home uses accessible service actions": 'accessibilityRole="button"' in (root / "mobile/src/screens/HomeScreen.tsx").read_text(),
    "medical directory contains at least 35 doctor specialties": catalog.count("group:'doctors'") >= 35,
    "medical directory includes key missing subspecialties": all(x in catalog for x in ("neonatology", "pediatric-cardiology", "reproductive-medicine", "gastroenterology", "nephrology", "rheumatology", "hematology", "emergency-medicine", "anesthesiology", "neurosurgery", "vascular-surgery")),
    "preview exposes searchable full specialties page": "page==='specialties'" in preview and "عرض الكل ({specialties.length})" in preview and "ابحث باسم الاختصاص" in preview,
    "preview specialty catalog matches expanded directory": all(x in preview for x in ("حديثو الولادة والخدّج", "عقم وأطفال الأنابيب", "أمراض الكلى", "أمراض الدم", "طب الطوارئ", "التخدير والعناية المركزة", "جراحة الأوعية الدموية")),
    "doctor profile loads specialty options from public catalog": "api.categories().then(data=>setSpecialties(data.doctors||[]))" in doctor_profile,
    "medical directory contains exactly 38 doctor specialties": catalog.count("group:'doctors'") == 38,
    "preview doctor registration uses searchable specialty catalog": "showDoctorSpecialties" in preview and "doctorSpecialtyQuery" in preview and "اختر اختصاصك من القائمة" in preview,
    "doctor can manually enter a custom specialty in profile": '"أو اكتب اختصاصك الطبي هنا"' in doctor_profile and "onChangeText={setSpecialty}" in doctor_profile,
    "preview doctor can manually enter a custom specialty": "أو اكتب اختصاصك الطبي بنفسك" in preview and "onChangeText={setDoctorSpec}" in preview,
    "facility creation DTO accepts clinic center and pharmacy": all(x in facility_create_dto for x in new_facility_types),
    "facility profile update DTO accepts clinic center and pharmacy": all(x in facility_update_dto for x in new_facility_types),
    "owner facility registration offers all eight facility types": all(x in facility_create_screen for x in new_facility_types + ["hospital", "laboratory", "radiology", "diagnostics", "imaging"]),
    "owner facility editor offers all eight facility types": all(x in facility_edit_screen for x in new_facility_types + ["hospital", "laboratory", "radiology", "diagnostics", "imaging"]),
    "database migration expands and safely rolls back facility type constraint": all(x in facility_types_migration for x in ["DROP CONSTRAINT", "ADD CONSTRAINT", "clinic", "medical_center", "pharmacy", "UPDATE medical_facilities"]),
}
    "facility services store an optional department name": 'departmentName' in (root / "src/facilities/facility-service.entity.ts").read_text() and 'departmentName?:string' in (root / "src/facilities/dto/create-facility-service.dto.ts").read_text(),
    "owners can assign a facility service to a named department": 'departmentName={departmentName}' in (root / "mobile/src/screens/FacilityServicesScreen.tsx").read_text() and 'departmentName:departmentName.trim()' in (root / "mobile/src/screens/FacilityServicesScreen.tsx").read_text(),
    "patient facility details group services under their department": "groupedServices" in (root / "mobile/src/screens/DetailScreen.tsx").read_text() and "الأقسام والخدمات داخل المستشفى" in (root / "mobile/src/screens/DetailScreen.tsx").read_text(),
    "facility migration adds and rolls back department grouping": 'ADD COLUMN "departmentName"' in facility_types_migration and 'DROP COLUMN IF EXISTS "departmentName"' in facility_types_migration,
for name, passed in checks.items():
    print(("PASS" if passed else "FAIL") + " - " + name)
print(f"RESULT: {sum(checks.values())}/{len(checks)}")
raise SystemExit(0 if all(checks.values()) else 1)
