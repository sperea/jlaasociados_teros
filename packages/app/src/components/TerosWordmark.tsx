import { JlaLogo } from "./JlaLogo"

interface TerosWordmarkProps {
  height?: number
  color?: string
  dots?: string
}

/** Compatibility alias for the former sidebar wordmark. */
export function TerosWordmark({ height = 24 }: TerosWordmarkProps) {
  return <JlaLogo size={Math.max(height, 24)} />
}
