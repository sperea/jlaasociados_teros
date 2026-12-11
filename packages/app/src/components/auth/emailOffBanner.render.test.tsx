import "../../i18n"
import { act, render } from "@testing-library/react"
import { TamaguiProvider } from "tamagui"
import { beforeEach, describe, expect, it, vi } from "vitest"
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

import Forgot from "../../../app/(auth)/login/forgot"

async function renderPage(Page: () => any) {
  let utils!: ReturnType<typeof render>
  await act(async () => {
    utils = render(
      <TamaguiProvider config={config} defaultTheme="dark">
        <Page />
      </TamaguiProvider>,
    )
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return utils
}

function look(el: HTMLElement) {
  const leaf = Array.from(el.querySelectorAll("*")).find(
    (n) => n.childElementCount === 0 && (n.textContent ?? "").trim().length > 10,
  ) as HTMLElement
  return {
    bg: getComputedStyle(el).backgroundColor,
    border: getComputedStyle(el).borderTopColor,
    text: getComputedStyle(leaf).color,
  }
}

beforeEach(() => {
  ;(window as any).__TEROS_CONFIG__ = { backendUrl: "", wsUrl: "", edition: "self-hosted" }
  useAuthStore.setState({
    user: null,
    sessionToken: null,
    isAuthenticated: false,
    isHydrated: true,
  } as any)
})

describe("this Teros cannot send email", () => {
  it("shows the amber banner on forgot-password", async () => {
    const forgot = await renderPage(Forgot)
    const off = forgot.getByTestId("forgot-password-no-email")
    const forgotLook = look(off)
    forgot.unmount()

    expect(off.textContent).toMatch(/email|correo/)
    expect(forgotLook.bg).not.toBe("")
    expect(forgotLook.border).not.toBe("")
  })
})
