export type TaskStatus = "completed" | "in_progress"

export type Priority = "high" | "medium" | "low"

export type ProjectOverallStatus = "active" | "on_hold" | "completed"

export interface Project {
  id: string
  name: string
  overallStatus: ProjectOverallStatus
}

export interface Task {
  id: string
  name: string
  projectId: string
  status: TaskStatus
  priority: Priority
}

export const projects: Project[] = [
  { id: "p1", name: "אתר השקה", overallStatus: "active" },
  { id: "p2", name: "אפליקציית מובייל", overallStatus: "active" },
  { id: "p3", name: "תשתית DevOps", overallStatus: "on_hold" },
]

export const tasks: Task[] = [
  {
    id: "t1",
    name: "עיצוב דף נחיתה",
    projectId: "p1",
    status: "in_progress",
    priority: "high",
  },
  {
    id: "t2",
    name: "חיבור בסיס נתונים",
    projectId: "p1",
    status: "completed",
    priority: "medium",
  },
  {
    id: "t3",
    name: "בדיקות QA",
    projectId: "p2",
    status: "in_progress",
    priority: "low",
  },
  {
    id: "t4",
    name: "אינטגרציה עם Stripe",
    projectId: "p2",
    status: "completed",
    priority: "high",
  },
  {
    id: "t5",
    name: "Pipeline CI/CD",
    projectId: "p3",
    status: "in_progress",
    priority: "medium",
  },
  {
    id: "t6",
    name: "תיעוד API",
    projectId: "p2",
    status: "completed",
    priority: "low",
  },
]

export function getProjectName(projectId: string) {
  return projects.find((p) => p.id === projectId)?.name ?? "—"
}

export function countTasksForProject(projectId: string) {
  return tasks.filter((t) => t.projectId === projectId).length
}

export function getTaskStats() {
  const total = tasks.length
  const completed = tasks.filter((t) => t.status === "completed").length
  const inProgress = tasks.filter((t) => t.status === "in_progress").length
  return { total, completed, inProgress }
}

export function filterTasksByTab(
  tab: "all" | "completed" | "in_progress"
): Task[] {
  if (tab === "all") return tasks
  return tasks.filter((t) => t.status === tab)
}
