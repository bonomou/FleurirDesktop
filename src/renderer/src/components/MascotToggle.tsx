import { useEffect, useState } from 'react'
import mascotUp from '@renderer/assets/Mascot-up.svg?react'
import mascotDown from '@renderer/assets/Mascot-down.svg?react'

interface MascotToggleProps {
  size?: number
  color?: string
}

export default function MascotToggle({
  size = 120,
  color = 'var(--md-sys-color-primary)'
}: MascotToggleProps): React.JSX.Element {
  const [showUp, setShowUp] = useState(true)

  useEffect(() => {
    const id = setInterval(() => setShowUp((v) => !v), 500)
    return () => clearInterval(id)
  }, [])

  const Icon = showUp ? mascotUp : mascotDown

  return (
    <Icon
      width={size}
      height={size}
      style={{ color, background: 'transparent', display: 'block' }}
    />
  )
}
