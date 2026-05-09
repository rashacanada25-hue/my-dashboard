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
import { countTasksForProject, projects } from "@/lib/data"
import { projectStatusLabel } from "@/lib/labels"

function statusVariant(
  s: (typeof projects)[number]["overallStatus"]
): "default" | "secondary" | "outline" {
  if (s === "active") return "default"
  if (s === "on_hold") return "secondary"
  return "outline"
}

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>רשימת פרויקטים</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">שם פרויקט</TableHead>
                <TableHead className="text-right">כמות משימות</TableHead>
                <TableHead className="text-right">סטטוס כללי</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell className="text-right font-medium">
                    {project.name}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {countTasksForProject(project.id)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={statusVariant(project.overallStatus)}>
                      {projectStatusLabel(project.overallStatus)}
                    </Badge>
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
