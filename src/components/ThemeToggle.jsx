import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'
import { Button } from './ui/Button'

export function ThemeToggle({ className }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={className}
      aria-label="Toggle theme"
      onClick={toggleTheme}
    >
      {theme === 'dark' ? <FiSun /> : <FiMoon />}
      <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
    </Button>
  )
}
