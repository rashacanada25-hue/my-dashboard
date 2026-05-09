import type { Priority, ProjectOverallStatus, TaskStatus } from "@/lib/data"

export function taskStatusLabel(status: TaskStatus) {
  const map: Record<TaskStatus, string> = {
    completed: "הושלם",
    in_progress: "בביצוע",
  }
  return map[status]
}

export function priorityLabel(priority: Priority) {
  const map: Record<Priority, string> = {
    high: "גבוהה",
    medium: "בינונית",
    low: "נמוכה",
  }
  return map[priority]
}

export function projectStatusLabel(status: ProjectOverallStatus) {
  const map: Record<ProjectOverallStatus, string> = {
    active: "פעיל",
    on_hold: "בהקפאה",
    completed: "הושלם",
  }
  return map[status]
}
