import { useState, useEffect, useCallback } from 'react';
import { useDisclosure, addToast } from '@heroui/react';
import { useAuth } from '@context/AuthContext';
import { userService, roleService, type User, type CreateUserPayload, type UpdateUserPayload, type Role } from '@api/endpoints/user.service';
import { validateCreateUser, validateUpdateUser, trimCreateUser, trimUpdateUser } from '@utils/validators/user.validators';
import { parseApiErrors } from '@utils/apiErrors';

const EMPTY_CREATE: CreateUserPayload = { name: '', lastName: '', username: '', password: '', confirmPassword: '', roleName: '' };

export const useUsers = () => {
  const { user: authUser } = useAuth();

  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selected, setSelected] = useState<User | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [createForm, setCreateForm] = useState<CreateUserPayload>(EMPTY_CREATE);
  const [editForm, setEditForm] = useState<UpdateUserPayload>({});
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const drawer = useDisclosure();
  const deleteModal = useDisclosure();

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const [u, r] = await Promise.all([userService.getAll(), roleService.getAll()]);
      setUsers(u);
      setRoles(r);
    } catch (err) {
      addToast({ title: 'Error', description: err instanceof Error ? err.message : 'Error al cargar usuarios.', color: 'danger' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadUsers(); }, [loadUsers]);

  const openCreate = () => { setIsCreating(true); setCreateForm(EMPTY_CREATE); setFormErrors({}); drawer.onOpen(); };
  const openEdit = (u: User) => { setIsCreating(false); setSelected(u); setEditForm({ name: u.name, lastName: u.lastName, username: u.username }); setFormErrors({}); drawer.onOpen(); };
  const openConfirmDelete = (u: User) => { setSelected(u); deleteModal.onOpen(); };

  const handleSave = async () => {
    const errors = isCreating ? validateCreateUser(createForm) : validateUpdateUser(editForm);
    if (Object.keys(errors).length > 0) { setFormErrors(errors); return; }

    setSaving(true);
    try {
      if (isCreating) {
        const trimmed = trimCreateUser(createForm);
        const { confirmPassword: _, ...payload } = trimmed;
        await userService.create(payload as any);
        addToast({ title: 'Usuario creado', description: `"${trimmed.username}" fue creado.`, color: 'success' });
      } else {
        const trimmed = trimUpdateUser(editForm);
        await userService.update(selected!.id, trimmed);
        addToast({ title: 'Usuario actualizado', description: 'Datos actualizados.', color: 'success' });
      }
      drawer.onClose();
      await loadUsers();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al guardar.';
      const mapped = parseApiErrors(msg);
      const fieldErrors = Object.fromEntries(Object.entries(mapped).filter(([k]) => k !== '_general'));
      if (Object.keys(fieldErrors).length > 0) setFormErrors(fieldErrors);
      else addToast({ title: 'Error', description: mapped['_general'] ?? msg, color: 'danger' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!authUser || !selected) return;
    if (selected.id === authUser.id) {
      addToast({ title: 'Acción no permitida', description: 'No puedes eliminarte a ti mismo.', color: 'warning' });
      return;
    }
    try {
      await userService.remove(selected.id);
      addToast({ title: 'Usuario eliminado', description: `"${selected.username}" fue eliminado.`, color: 'success' });
      await loadUsers();
    } catch (err) {
      addToast({ title: 'Error', description: err instanceof Error ? err.message : 'Error al eliminar.', color: 'danger' });
    }
  };

  return {
    users, roles, loading, saving, selected, isCreating,
    createForm, setCreateForm, editForm, setEditForm, formErrors,
    authUser, drawer, deleteModal,
    openCreate, openEdit, openConfirmDelete, handleSave, handleDelete,
  };
};
