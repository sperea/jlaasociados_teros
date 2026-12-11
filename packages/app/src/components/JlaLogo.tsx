import { Image, type ImageStyle, Platform, type StyleProp } from "react-native"

const horizontalSource =
  Platform.OS === "web"
    ? { uri: "/logo-cabecera-360.webp" }
    : require("../../assets/jla-asociados-logo.webp")
const symbolSource =
  Platform.OS === "web" ? { uri: "/jla-symbol.png" } : require("../../assets/jla-symbol.png")

interface JlaLogoProps {
  variant?: "horizontal" | "symbol"
  /** Height of the horizontal logo, or both dimensions of the symbol. */
  size?: number
  style?: StyleProp<ImageStyle>
}

/** JLA Asociados brand assets, preserving their original aspect ratios. */
export function JlaLogo({ variant = "horizontal", size = 40, style }: JlaLogoProps) {
  const horizontal = variant === "horizontal"
  return (
    <Image
      source={horizontal ? horizontalSource : symbolSource}
      resizeMode="contain"
      accessibilityLabel="JLA Asociados"
      style={[
        {
          width: horizontal ? (size * 360) / 85 : size,
          height: size,
          backgroundColor: "#FFFFFF",
          borderRadius: horizontal ? 5 : size * 0.16,
        },
        style,
      ]}
    />
  )
}
