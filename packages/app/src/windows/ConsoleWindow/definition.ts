/**
 * Console Window Type Definition
 */

import { Terminal } from "@tamagui/lucide-icons"
import i18n from "../../i18n"
import { lazyWithRetry } from "../../lib/lazyWithRetry"
import type { WindowTypeDefinition } from "../../services/windowRegistry"

const ConsoleWindowContent = lazyWithRetry(() =>
  import("./ConsoleWindowContent").then((m) => ({ default: m.ConsoleWindowContent })),
)

export type ConsoleWindowProps = {}

export const consoleWindowDefinition: WindowTypeDefinition<ConsoleWindowProps> = {
  type: "console",
  audience: "admin",
  displayName: "Console",
  icon: Terminal,
  phIcon: "terminal-window",
  color: "#D42129",
  component: ConsoleWindowContent,

  defaultSize: { width: 600, height: 400 },
  minSize: { width: 300, height: 200 },

  isLauncher: true,

  getTitle: () => i18n.t("windows.console"),

  serialize: () => ({}),
  deserialize: () => ({}),
}
