export class task {
  id: number | undefined;
  title: string| undefined;
  description: string| undefined;
  status: 'To Do' | 'In Progress' | 'Done'| undefined;
  priority: 'Low' | 'Medium' | 'High'| undefined;
  dueDate: string| undefined;
  createdAt: string| undefined;
}