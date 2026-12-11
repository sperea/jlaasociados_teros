import { JlaLogo } from "./JlaLogo"

interface TerosLogoProps {
  size?: number
  color?: string
  animated?: boolean
}

/**
 * Compatibility alias for existing square-logo consumers. The product brand is
 * JLA Asociados; new code should use JlaLogo directly.
 */
export function TerosLogo({ size = 32 }: TerosLogoProps) {
  return <JlaLogo variant="symbol" size={size} />
}
