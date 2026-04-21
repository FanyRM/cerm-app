import { http } from '@api/http';

export interface User { id: number; name: string; lastName: string; username: string; createdAt: string; roles?: { role: { id: number; name: string } }[]; }
export interface Role { id: number; name: string; }
export type CreateUserPayload = { name: string; lastName: string; username: string; password: string; confirmPassword: string; roleName?: string; };
export type UpdateUserPayload = Partial<Pick<User, 'name' | 'lastName' | 'username'> & { password?: string }>;

export const userService = {
  async getAll(): Promise<User[]> {
    const { data } = await http.get<User[]>('/api/user');
    return data;
  },

  async create(payload: CreateUserPayload): Promise<User> {
    const { data } = await http.post<User>('/api/user', payload);
    return data;
  },

  async update(id: number, payload: UpdateUserPayload): Promise<User> {
    const { data } = await http.put<User>(`/api/user/${id}`, payload);
    return data;
  },

  async remove(id: number): Promise<void> {
    await http.delete(`/api/user/${id}`);
  },
};

export const roleService = {
  async getAll(): Promise<Role[]> {
    const { data } = await http.get<Role[]>('/api/role');
    return data;
  },
};
