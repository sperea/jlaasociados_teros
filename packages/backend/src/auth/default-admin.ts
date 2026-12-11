/**
 * Bootstrap administrator for closed, self-hosted installations.
 *
 * TEROS_ADMIN_PASSWORD enables the one-time account provisioning. The email and
 * display name have safe defaults and can be overridden with TEROS_ADMIN_EMAIL
 * and TEROS_ADMIN_NAME. Existing passwords are never reset on restart.
 */

import type { IdentityService } from "./identity-service"
import type { UserService } from "./user-service"

export const DEFAULT_ADMIN_EMAIL = "admin@jlaasociados.local"

export type BootstrapAdminResult =
  | { status: "disabled" }
  | { status: "created" | "exists"; email: string }

export async function ensureBootstrapAdmin(
  users: UserService,
  identities: IdentityService,
  env: Record<string, string | undefined> = process.env,
): Promise<BootstrapAdminResult> {
  const password = env.TEROS_ADMIN_PASSWORD
  if (!password) return { status: "disabled" }
  if (password.length < 8) {
    throw new Error("TEROS_ADMIN_PASSWORD must be at least 8 characters long")
  }

  const email = (env.TEROS_ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("TEROS_ADMIN_EMAIL must be a valid email address")
  }
  const displayName = env.TEROS_ADMIN_NAME?.trim() || "Administrador"

  const existing = await users.getByEmail(email)
  if (existing) {
    // The configured account is the recovery path for a closed installation.
    // Keep an existing super role, but repair anything that would lock it out.
    if (existing.role === "user") await users.updateRole(existing.userId, "admin")
    if (existing.status !== "active") await users.updateStatus(existing.userId, "active")
    if (!existing.emailVerified) await users.markEmailVerified(existing.userId)
    if (!existing.accessGranted) await users.grantAccess(existing.userId)

    // Recover an interrupted first boot without changing a working password.
    if (!(await identities.hasPasswordIdentity(existing.userId))) {
      await identities.createPasswordIdentity({ userId: existing.userId, email, password })
    }
    return { status: "exists", email }
  }

  const user = await users.createUser({
    email,
    displayName,
    emailVerified: true,
    accessGranted: true,
    role: "admin",
  })
  await identities.createPasswordIdentity({ userId: user.userId, email, password })
  return { status: "created", email }
}
