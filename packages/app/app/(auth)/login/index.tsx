import { useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { View } from "react-native"
import { CloudLoginHelp } from "../../../src/cloud/AuthExtras"
import { AuthBrand, AuthHelp, AuthShell, AuthTitle } from "../../../src/components/auth/AuthShell"
import { SocialSignIn } from "../../../src/components/auth/SocialSignIn"
import { useDevAutologin } from "../../../src/components/auth/useDevAutologin"
import { useSignInMethods } from "../../../src/components/auth/useSignInMethods"
import { useSocialAuth } from "../../../src/components/auth/useSocialAuth"
import { useColors } from "../../../src/components/mca/primitives/useColors"
import { Btn, T } from "../../../src/components/ui/ds"
import { usePublicEdition } from "../../../src/config/edition"
import { wsUrl } from "../../../src/config/runtime"
import { getTerosClient } from "../../../src/services/terosClientSingleton"
import { useAuthStore } from "../../../src/store/authStore"

export default function Login() {
  const [checkingAuth, setCheckingAuth] = useState(true)

  const router = useRouter()
  const client = getTerosClient()
  const { isAuthenticated } = useAuthStore()
  const { t } = useTranslation()
  const c = useColors()
  const cloudEdition = usePublicEdition() === "cloud"

  // If already authenticated, go straight to workspace
  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/")
    } else {
      setCheckingAuth(false)
    }
  }, [isAuthenticated])

  // Ensure WebSocket is connected
  useEffect(() => {
    if (checkingAuth) return
    if (!client.isConnectedOrConnecting()) {
      const serverUrl = wsUrl()
      if (serverUrl) client.connect(serverUrl)
    }
  }, [client, checkingAuth])

  const social = useSocialAuth()
  const signInMethods = useSignInMethods()
  // Local dev backend with TEROS_DEV_AUTOLOGIN=1: straight in, no form. Inert in prod.
  const devAutologin = useDevAutologin(!checkingAuth)

  if (checkingAuth || devAutologin !== "off") {
    return <View style={{ flex: 1, backgroundColor: c.bgFrame }} />
  }

  return (
    <AuthShell footer testID="login-card">
      <AuthBrand />
      <AuthTitle
        title={t("auth.signInTitle", { defaultValue: "Accede a la IA de JLA Asociados" })}
        titleSize={22}
        singleLine
        lead={t("auth.signInLead", {
          defaultValue: "Tu equipo de agentes retoma el trabajo donde lo dejaste.",
        })}
      />

      {/* Providers the backend offers, then the divider; nothing when it offers none (SIGNM) */}
      <SocialSignIn
        methods={signInMethods}
        onPress={social}
        testIDPrefix="login"
        marginTop={24}
        emptyGap={24}
      />

      {/* Email path — the visible strings are pinned by the smoke tests */}
      <Btn
        variant="primary"
        size="lg"
        full
        icon="envelope-simple"
        onPress={() => router.push("/(auth)/login/email")}
        testID="login-email"
      >
        {t("auth.signInWithEmail")}
      </Btn>

      <AuthHelp>
        {(cloudEdition && CloudLoginHelp({ t })) || (
          <T step="12" tone="text2" testID="login-help-line">
            {t("auth.helpLineSelfHosted", {
              defaultValue:
                "¿No puedes entrar? Pide a quien gestiona esta plataforma que te devuelva el acceso.",
            })}
          </T>
        )}
      </AuthHelp>
    </AuthShell>
  )
}
