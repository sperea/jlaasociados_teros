const SPANISH_AUTH_ERRORS: Record<string, string> = {
  "Invalid email or password": "Email o contraseña incorrectos",
  "Account temporarily locked due to too many failed attempts":
    "Cuenta bloqueada temporalmente por demasiados intentos fallidos",
  "No account found with this email": "No existe ninguna cuenta con este email",
  "This login method has been disabled": "Este método de acceso está desactivado",
  "This sign-in method has been disabled for your account":
    "Este método de acceso está desactivado para tu cuenta",
  "Authentication failed": "No se pudo iniciar sesión",
  "Invalid or expired session": "La sesión no es válida o ha caducado",
  "Invalid session token": "La sesión no es válida o ha caducado",
  "Account suspended": "La cuenta está suspendida",
  "Public registration is disabled. Contact an administrator.":
    "El registro público está desactivado. Contacta con un administrador.",
  "Incorrect verification code": "El código de verificación es incorrecto",
  "Incorrect reset code": "El código de recuperación es incorrecto",
  "User not found": "No se encontró la cuenta",
  "Valid email required": "Introduce un email válido",
}

/** Converts backend authentication errors to safe, user-facing Spanish copy. */
export function authErrorMessage(error: unknown, fallback: string): string {
  const raw = error instanceof Error ? error.message : typeof error === "string" ? error : ""
  const message = raw.replace(/^Error:\s*/, "").trim()
  return SPANISH_AUTH_ERRORS[message] ?? fallback
}
