import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { tasks, getTaskStats } from "@/lib/data"
import { priorityLabel, taskStatusLabel } from "@/lib/labels"

export default function DashboardPage() {
  const { total, completed, inProgress } = getTaskStats()
  const recent = [...tasks].slice(-5).reverse()

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-t-4 border-t-slate-500 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-muted-foreground text-sm font-medium">
              סה״כ משימות
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold tabular-nums">{total}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-emerald-500 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-muted-foreground text-sm font-medium">
              הושלמו
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-emerald-600 tabular-nums dark:text-emerald-400">
              {completed}
            </p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-amber-500 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-muted-foreground text-sm font-medium">
              בביצוע
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-amber-600 tabular-nums dark:text-amber-400">
              {inProgress}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>משימות אחרונות</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">משימה</TableHead>
                <TableHead className="text-right">סטטוס</TableHead>
                <TableHead className="text-right">עדיפות</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recent.map((task) => (
                <TableRow key={task.id}>
                  <TableCell className="text-right font-medium">
                    {task.name}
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
    </div>
  )
}
