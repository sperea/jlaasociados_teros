import { useRouter } from "expo-router"
import { useTranslation } from "react-i18next"
import { AuthBanner, AuthBrand, AuthShell, AuthTitle } from "../../../src/components/auth/AuthShell"
import { Btn } from "../../../src/components/ui/ds"

/** Public sign-up is closed; administrators create accounts from Users. */
export default function SignUp() {
  const router = useRouter()
  const { t } = useTranslation()

  return (
    <AuthShell footer testID="signup-disabled-card">
      <AuthBrand />
      <AuthTitle
        title={t("auth.registrationDisabledTitle", {
          defaultValue: "El registro está desactivado",
        })}
        lead={t("auth.registrationDisabledLead", {
          defaultValue: "Pide a un administrador que cree una cuenta para ti.",
        })}
      />
      <AuthBanner tone="lock" icon="lock" testID="signup-disabled-notice">
        {t("auth.registrationDisabledNotice", {
          defaultValue: "Esta instalación solo admite cuentas creadas por un administrador.",
        })}
      </AuthBanner>
      <Btn
        variant="primary"
        size="lg"
        full
        icon="arrow-right"
        onPress={() => router.replace("/(auth)/login")}
        testID="signup-signin-link"
      >
        {t("auth.signIn")}
      </Btn>
    </AuthShell>
  )
}
