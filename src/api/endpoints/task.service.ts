import { http } from '@api/http';

export interface Task { id: number; name: string; description: string; priority: boolean; user_id: number; createdAt: string; }
export interface CreateTaskPayload { name: string; description: string; priority: boolean; }
export type UpdateTaskPayload = Partial<CreateTaskPayload>;

export const taskService = {
  async getMyTasks(): Promise<Task[]> {
    const { data } = await http.get<Task[]>('/api/task');
    return data;
  },

  async create(payload: CreateTaskPayload): Promise<Task> {
    const { data } = await http.post<Task>('/api/task', payload);
    return data;
  },

  async update(id: number, payload: UpdateTaskPayload): Promise<Task> {
    const { data } = await http.put<Task>(`/api/task/${id}`, payload);
    return data;
  },

  async remove(id: number): Promise<void> {
    await http.delete(`/api/task/${id}`);
  },
};
