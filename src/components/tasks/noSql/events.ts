/**
 * @path src/components/tasks/noSql/events.ts
 */

export interface Event {
  id: string
  title: string
  description?: string
  date?: Date
  start: Date
  end: Date
  teamMembers?: string[]
  color?: string
}

export const initialEvents = [
  {
    id: "1",
    title: "Project Meeting",
    start: new Date(2024, 10, 9, 9, 0), // November 9, 2024, 9:00 AM
    end: new Date(2024, 10, 9, 10, 0),
    color: "bg-blue-500",
  },
  {
    id: "2",
    title: "Code Review",
    start: new Date(2024, 10, 10, 13, 0), // November 10, 2024, 1:00 PM
    end: new Date(2024, 10, 10, 14, 30),
    color: "bg-green-500",
  },
  {
    id: "3",
    title: "Design Sync",
    start: new Date(2024, 10, 11, 15, 0), // November 11, 2024, 3:00 PM
    end: new Date(2024, 10, 11, 16, 0),
    color: "bg-purple-500",
  },
  {
    id: "4",
    title: "Demo Presentation",
    start: new Date(2024, 10, 2, 12, 0), // November 9, 2024, 11:00 AM
    end: new Date(2024, 10, 2, 12, 0),
    color: "bg-red-500",
  },
]
