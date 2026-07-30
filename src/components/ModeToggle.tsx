import { useEffect, useState } from "react"
import { Button } from "./ui/button"
import { Computer, Moon, Sun } from "lucide-react"

type Theme = "dark" | "light" | "system"

const ModeToggle = () => {
  const [theme, setTheme] = useState<Theme>("system")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)

    const storedTheme = localStorage.getItem("theme") as Theme | null

    if (
      storedTheme === "dark" ||
      storedTheme === "light" ||
      storedTheme === "system"
    ) {
      setTheme(storedTheme)
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark")
    } else {
      setTheme("light")
    }
  }, [])

  useEffect(() => {
    if (!mounted) return

    const isDark =
      theme === "dark" ||
      (theme === "system" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)

    document.documentElement.classList.toggle("dark", isDark)

    localStorage.setItem("theme", theme)
  }, [theme, mounted])

  return (
    <div
      className="flex items-center gap-2"
      role="group"
      aria-label="Theme selection"
    >
      <Button
        variant={mounted && theme === "system" ? "default" : "outline"}
        size="icon"
        onClick={() => setTheme("system")}
        aria-label="Use system theme"
        aria-pressed={theme === "system"}
        title="Use system theme"
      >
        <Computer aria-hidden="true" focusable="false" />
      </Button>
      <Button
        variant={mounted && theme === "light" ? "default" : "outline"}
        size="icon"
        onClick={() => setTheme("light")}
        aria-label="Use light theme"
        aria-pressed={theme === "light"}
        title="Use light theme"
      >
        <Sun aria-hidden="true" focusable="false" />
      </Button>
      <Button
        variant={mounted && theme === "dark" ? "default" : "outline"}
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
