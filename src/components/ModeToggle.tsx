import { useEffect, useState } from "react"
import { Button } from "./ui/button"
import { Computer, Moon, Sun } from "lucide-react"

const ModeToggle = () => {
  const [theme, setTheme] = useState<"dark" | "system" | "theme-light">(() => {
    if (typeof document === "undefined") return "system"
    return document.documentElement.classList.contains("dark")
      ? "dark"
      : "theme-light"
  })

  useEffect(() => {
    const isDark =
      theme === "dark" ||
      (theme === "system" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    document.documentElement.classList[isDark ? "add" : "remove"]("dark")
  }, [theme])

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Theme selection">
      <Button
        variant={theme === "system" ? "default" : "outline"}
        size="icon"
        onClick={() => setTheme("system")}
        aria-label="Use system theme"
        aria-pressed={theme === "system"}
        title="Use system theme"
      >
        <Computer aria-hidden="true" focusable="false" />
      </Button>
      <Button
        variant={theme === "theme-light" ? "default" : "outline"}
        size="icon"
        onClick={() => setTheme("theme-light")}
        aria-label="Use light theme"
        aria-pressed={theme === "theme-light"}
        title="Use light theme"
      >
        <Sun aria-hidden="true" focusable="false" />
      </Button>
      <Button
        variant={theme === "dark" ? "default" : "outline"}
        size="icon"
        onClick={() => setTheme("dark")}
        aria-label="Use dark theme"
        aria-pressed={theme === "dark"}
        title="Use dark theme"
      >
        <Moon aria-hidden="true" focusable="false" />
      </Button>
    </div>
  )
}
export default ModeToggle
