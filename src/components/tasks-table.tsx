"use client"

import { useMemo, useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import {
  filterTasksByTab,
  getProjectName,
  type Task,
} from "@/lib/data"
import { priorityLabel, taskStatusLabel } from "@/lib/labels"

type TabKey = "all" | "completed" | "in_progress"

export function TasksTable() {
  const [tab, setTab] = useState<TabKey>("all")

  const filtered = useMemo(() => filterTasksByTab(tab), [tab])

  return (
    <div className="space-y-4">
      <Tabs
        value={tab}
        onValueChange={(v) => setTab(v as TabKey)}
        className="w-full gap-4"
      >
        <TabsList className="flex-wrap justify-start">
          <TabsTrigger value="all">הכל</TabsTrigger>
          <TabsTrigger value="completed">הושלם</TabsTrigger>
          <TabsTrigger value="in_progress">בביצוע</TabsTrigger>
        </TabsList>
      </Tabs>

      <TasksTableBody tasks={filtered} />
    </div>
  )
}

function TasksTableBody({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="text-muted-foreground flex flex-col items-center justify-center gap-2 py-16 text-center text-sm">
          <p className="text-foreground text-base font-medium">
            אין משימות להצגה
          </p>
          <p>נסו לבחור כרטיסייה אחרת או הוסיפו משימה חדשה.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="shadow-sm">
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-right">שם משימה</TableHead>
              <TableHead className="text-right">פרויקט</TableHead>
              <TableHead className="text-right">סטטוס</TableHead>
              <TableHead className="text-right">עדיפות</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell className="text-right font-medium">
                  {task.name}
                </TableCell>
                <TableCell className="text-right">
                  {getProjectName(task.projectId)}
                </TableCell>
                <TableCell className="text-right">
                  <Badge
                    variant={
                      task.status === "completed" ? "default" : "secondary"
                    }
                  >
                    {taskStatusLabel(task.status)}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  {priorityLabel(task.priority)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
