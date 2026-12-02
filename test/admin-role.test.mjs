// Instructors (field staff) must never be treated as portal admins.
import assert from "node:assert/strict";
process.env.SESSION_SECRET ||= "test-secret";
const { isAdmin, effectiveAdminRole, isScopedStaffRole } = await import("../netlify/functions/_shared/auth.js");

assert.equal(effectiveAdminRole("Instructor"), null);
assert.equal(effectiveAdminRole(" instructor "), null);
assert.equal(effectiveAdminRole("Trip Leader"), null);
assert.equal(effectiveAdminRole(""), null);
assert.equal(effectiveAdminRole(null), null);
assert.equal(effectiveAdminRole("user"), null);
assert.equal(effectiveAdminRole("Admin"), "Admin");
assert.equal(effectiveAdminRole("School Support Manager"), "School Support Manager");
assert.equal(effectiveAdminRole("Expedition Planning Manager"), "Expedition Planning Manager");

assert.equal(isAdmin({ email: "a@b.c", role: "Instructor" }), false);
assert.equal(isAdmin({ email: "a@b.c", role: null }), false);
assert.equal(isAdmin({ email: "a@b.c", role: "Admin" }), true);
assert.equal(isScopedStaffRole("Instructor"), true);
assert.equal(isScopedStaffRole("Admin"), false);
console.log("admin-role tests passed");
