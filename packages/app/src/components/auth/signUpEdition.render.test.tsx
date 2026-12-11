import "../../i18n"
import { act, render } from "@testing-library/react"
import { TamaguiProvider } from "tamagui"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import config from "../../../tamagui.config"
import { useAuthStore } from "../../store/authStore"

const h = vi.hoisted(() => ({
  client: {
    connected: true,
    isConnected: () => true,
    isConnectedOrConnecting: () => true,
    connect: () => {},
    on: () => {},
    off: () => {},
  },
}))

vi.mock("expo-router", () => ({
  useRouter: () => ({ replace: vi.fn(), push: vi.fn(), back: vi.fn() }),
}))
vi.mock("../../services/terosClientSingleton", () => ({ getTerosClient: () => h.client }))
vi.mock("./useSocialAuth", () => ({
  useSocialAuth: () => ({ google: vi.fn(), github: vi.fn(), microsoft: vi.fn() }),
}))
vi.mock("./useSignInMethods", () => ({
  useSignInMethods: () => ({ email: true, google: false, github: false, microsoft: false }),
}))
vi.mock("../setup/useSignUpStatus", () => ({ useEmailSignUpAvailable: () => false }))

import SignUp from "../../../app/(auth)/login/signup"

async function renderSignUp() {
  let utils!: ReturnType<typeof render>
  await act(async () => {
    utils = render(
      <TamaguiProvider config={config} defaultTheme="dark">
        <SignUp />
      </TamaguiProvider>,
    )
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return utils
}

beforeEach(() => {
  window.localStorage.clear()
  delete (window as any).__TEROS_CONFIG__
  useAuthStore.setState({
    user: null,
    sessionToken: null,
    isAuthenticated: false,
    isHydrated: true,
  } as any)
})

afterEach(() => {
  window.localStorage.clear()
  delete (window as any).__TEROS_CONFIG__
})

describe("closed registration", () => {
  it("self-hosted shows the administrator-only notice instead of a form", async () => {
    ;(window as any).__TEROS_CONFIG__ = { backendUrl: "", wsUrl: "", edition: "self-hosted" }
    const { getByTestId, queryByTestId } = await renderSignUp()
    expect(getByTestId("signup-disabled-notice")).toBeTruthy()
    expect(getByTestId("signup-signin-link")).toBeTruthy()
    expect(queryByTestId("signup-submit")).toBeNull()
    expect(queryByTestId("signup-terms")).toBeNull()
  })

  it("cloud closes registration too", async () => {
    ;(window as any).__TEROS_CONFIG__ = { backendUrl: "", wsUrl: "", edition: "cloud" }
    const { getByTestId, queryByTestId } = await renderSignUp()
    expect(getByTestId("signup-disabled-card")).toBeTruthy()
    expect(queryByTestId("signup-name-input")).toBeNull()
  })
})
