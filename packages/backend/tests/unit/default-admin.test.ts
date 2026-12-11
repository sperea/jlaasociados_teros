import { describe, expect, it, mock } from "bun:test"

import { DEFAULT_ADMIN_EMAIL, ensureBootstrapAdmin } from "../../src/auth/default-admin"
import type { IdentityService } from "../../src/auth/identity-service"
import type { UserService } from "../../src/auth/user-service"

const admin = {
  userId: "usr_admin",
  role: "admin",
  status: "active",
  emailVerified: true,
  accessGranted: true,
  profile: { email: DEFAULT_ADMIN_EMAIL, displayName: "Administrador" },
}

function services(existing: unknown = null, hasPassword = true) {
  const users = {
    getByEmail: mock(() => Promise.resolve(existing)),
    createUser: mock(() => Promise.resolve(admin)),
    updateRole: mock(() => Promise.resolve(admin)),
    updateStatus: mock(() => Promise.resolve()),
    markEmailVerified: mock(() => Promise.resolve()),
    grantAccess: mock(() => Promise.resolve(admin)),
  }
  const identities = {
    hasPasswordIdentity: mock(() => Promise.resolve(hasPassword)),
    createPasswordIdentity: mock(() => Promise.resolve({})),
  }
  return {
    users: users as unknown as UserService,
    identities: identities as unknown as IdentityService,
    userMocks: users,
    identityMocks: identities,
  }
}

const env = { TEROS_ADMIN_PASSWORD: "a-secure-password" }

describe("ensureBootstrapAdmin", () => {
  it("creates a verified admin with immediate access on first boot", async () => {
    const s = services()

    await expect(ensureBootstrapAdmin(s.users, s.identities, env)).resolves.toEqual({
      status: "created",
      email: DEFAULT_ADMIN_EMAIL,
    })
    expect(s.userMocks.createUser).toHaveBeenCalledWith({
      email: DEFAULT_ADMIN_EMAIL,
      displayName: "Administrador",
      emailVerified: true,
      accessGranted: true,
      role: "admin",
    })
    expect(s.identityMocks.createPasswordIdentity).toHaveBeenCalledWith({
      userId: "usr_admin",
      email: DEFAULT_ADMIN_EMAIL,
      password: "a-secure-password",
    })
  })

  it("does not reset an existing password on restart", async () => {
    const s = services(admin, true)

    await expect(ensureBootstrapAdmin(s.users, s.identities, env)).resolves.toEqual({
      status: "exists",
      email: DEFAULT_ADMIN_EMAIL,
    })
    expect(s.userMocks.createUser).not.toHaveBeenCalled()
    expect(s.identityMocks.createPasswordIdentity).not.toHaveBeenCalled()
  })

  it("recovers a partial first boot without a password identity", async () => {
    const s = services(admin, false)

    await ensureBootstrapAdmin(s.users, s.identities, env)

    expect(s.identityMocks.createPasswordIdentity).toHaveBeenCalledTimes(1)
    expect(s.userMocks.createUser).not.toHaveBeenCalled()
  })

  it("repairs access to an existing configured account and preserves super", async () => {
    const existing = {
      ...admin,
      role: "super",
      status: "suspended",
      emailVerified: false,
      accessGranted: false,
    }
    const s = services(existing)

    await ensureBootstrapAdmin(s.users, s.identities, env)

    expect(s.userMocks.updateRole).not.toHaveBeenCalled()
    expect(s.userMocks.updateStatus).toHaveBeenCalledWith("usr_admin", "active")
    expect(s.userMocks.markEmailVerified).toHaveBeenCalledWith("usr_admin")
    expect(s.userMocks.grantAccess).toHaveBeenCalledWith("usr_admin")
  })

  it("does nothing without an initial password", async () => {
    const s = services()

    await expect(ensureBootstrapAdmin(s.users, s.identities, {})).resolves.toEqual({
      status: "disabled",
    })
    expect(s.userMocks.getByEmail).not.toHaveBeenCalled()
  })

  it("rejects an insecure initial password", async () => {
    const s = services()

    await expect(
      ensureBootstrapAdmin(s.users, s.identities, { TEROS_ADMIN_PASSWORD: "short" }),
    ).rejects.toThrow("at least 8 characters")
  })
})
