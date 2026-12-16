
import { Monitor, Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTheme } from "@/components/theme-provider"

interface ModeToggleProps {
  transparent?: boolean
}

export function ModeToggle({ transparent = false }: ModeToggleProps) {
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className={cn(
            "h-10 w-10 rounded-full border shadow-md transition-all duration-300",
            transparent
              ? "border-white/80 bg-white/90 backdrop-blur-md hover:bg-white hover:shadow-lg"
              : "border-border bg-background hover:bg-muted"
          )}
        >
          <Sun
            className={cn(
              "h-[1.25rem] w-[1.25rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90",
              transparent
                ? "text-amber-500 drop-shadow-[0_1px_2px_rgba(180,83,9,0.25)]"
                : "text-amber-500"
            )}
          />

          <Moon
            className={cn(
              "absolute h-[1.25rem] w-[1.25rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0",
              transparent
                ? "text-indigo-600 drop-shadow-[0_1px_2px_rgba(49,46,129,0.25)]"
                : "text-indigo-500 dark:text-indigo-300"
            )}
          />

          <span className="sr-only">
            Toggle theme
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="min-w-[150px] border-border bg-background font-semibold text-[color:var(--primary-navy)] shadow-lg dark:text-white"
      >
        <DropdownMenuItem
          onClick={() => setTheme("light")}
          className="cursor-pointer"
        >
          <Sun className="mr-2 h-4 w-4 text-amber-500" />
          Terang
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => setTheme("dark")}
          className="cursor-pointer"
        >
          <Moon className="mr-2 h-4 w-4 text-indigo-500 dark:text-indigo-300" />
          Gelap
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => setTheme("system")}
          className="cursor-pointer"
        >
          <Monitor className="mr-2 h-4 w-4 text-slate-500 dark:text-slate-300" />
          Sistem
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
