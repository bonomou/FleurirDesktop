import { useSyncExternalStore } from 'react'
import { getStoredTheme, changeTheme, subscribeTheme } from '../../lib/theme'

export function AppearancePanel(): React.JSX.Element {
  const light = useSyncExternalStore(subscribeTheme, getStoredTheme, () => 'dark') === 'light'

  return (
    <div className="settings-section">
      <div className="switch-row">
        <label className="switch-label" htmlFor="theme-light-toggle">
          <span>Thème clair</span>
          <span className="switch-warning">
            Fond vert très pâle avec la lumière radiale (équivalent du thème sombre).
          </span>
        </label>
        <input
          id="theme-light-toggle"
          type="checkbox"
          checked={light}
          onChange={() => changeTheme()}
        />
      </div>
    </div>
  )
}
