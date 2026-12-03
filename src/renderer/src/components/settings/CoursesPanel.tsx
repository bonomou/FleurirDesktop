import { getCourses } from '@renderer/services/api'
import type { Course } from '../../../../shared/types'
import { useEffect, useState } from 'react'
import { patchReviewConfig } from '@renderer/lib/reviewConfig'
import { useReviewConfig } from '@renderer/hooks/useReviewConfig'

export function CoursesPanel(): React.JSX.Element {
  const config = useReviewConfig()
  const [courses, setCourses] = useState<Course[]>([])

  useEffect(() => {
    getCourses()
      .then(setCourses)
      .catch((error) => {
        console.error('Error loading courses', error)
      })
  }, [])

  const useList = config?.useList ?? false
  const hasCoursesInList = courses.some((c) => c.inList)
  const switchDisabled = !hasCoursesInList && !useList

  const handleToggleList = async (checked: boolean): Promise<void> => {
    try {
      await patchReviewConfig({ useList: checked })
    } catch (error) {
      console.error('Error updating useList', error)
    }
  }

  return (
    <div className="courses-panel">
      <label className="switch-row">
        <span className="switch-label">
          Filtrer par cours
          {!hasCoursesInList && <span className="switch-warning">Aucun cours dans la liste</span>}
        </span>
        <input
          type="checkbox"
          role="switch"
          checked={useList}
          disabled={switchDisabled}
          onChange={(e) => handleToggleList(e.target.checked)}
        />
      </label>
    </div>
  )
}
