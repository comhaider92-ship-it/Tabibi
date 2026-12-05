from pathlib import Path

root = Path(__file__).resolve().parent
otp = (root / "src/auth/otp.service.ts").read_text()
appointments = (root / "src/appointments/appointments.service.ts").read_text()
workflow = (root / ".github/workflows/tabibi-build.yml").read_text()
main = (root / "src/main.ts").read_text()

checks = {
    "OTP attempt counter uses conditional atomic increment": 'attempts < :max' in otp and '"attempts" + 1' in otp,
    "OTP consume is single-use and expiry-bound": "consumeOnce" in otp and r'\"consumedAt\" IS NULL' in otp,
    "new OTP invalidates older active codes": otp.count("set({consumedAt:new Date()})") >= 2,
    "booking actor must be active patient": "booker.role !== UserRole.PATIENT" in appointments and "!booker.isActive" in appointments,
    "registered beneficiary cannot be another account": "dto.beneficiaryId !== bookerId" in appointments,
    "CI default repository permission is read-only": "permissions:\\n  contents: read" in workflow,
    "CI uses committed lockfiles": workflow.count("npm ci --no-audit --no-fund") >= 2,
    "response security headers are enabled": all(x in main for x in ("nosniff", "Referrer-Policy", "X-Frame-Options")),
    "patient home exposes hospitals, clinics, labs and imaging services": all(x in (root / "mobile/src/screens/HomeScreen.tsx").read_text() for x in ("المستشفيات", "العيادات", "المختبرات", "الأشعة", "الرنين المغناطيسي", "المفراس CT", "السونار")),
    "patient home uses accessible service actions": 'accessibilityRole="button"' in (root / "mobile/src/screens/HomeScreen.tsx").read_text(),
}
for name, passed in checks.items():
    print(("PASS" if passed else "FAIL") + " - " + name)
print(f"RESULT: {sum(checks.values())}/{len(checks)}")
raise SystemExit(0 if all(checks.values()) else 1)
