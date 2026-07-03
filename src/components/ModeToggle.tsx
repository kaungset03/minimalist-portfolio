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
    <div className="flex items-center gap-2">
      <Button
        variant={theme === "system" ? "default" : "outline"}
        size="icon"
        onClick={() => setTheme("system")}
      >
        <Computer />
      </Button>
      <Button
        variant={theme === "theme-light" ? "default" : "outline"}
        size="icon"
        onClick={() => setTheme("theme-light")}
      >
        <Sun />
      </Button>
      <Button
        variant={theme === "dark" ? "default" : "outline"}
        size="icon"
        onClick={() => setTheme("dark")}
      >
        <Moon />
      </Button>
    </div>
  )
}
export default ModeToggle
