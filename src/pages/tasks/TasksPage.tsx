import { Chip, Spinner, Button, Checkbox } from '@heroui/react';
import { Icon } from '@iconify/react';
import { useTasks } from '@hooks/useTasks';
import { AppIcon } from '@components/AppIcon';
import { GenericCard } from '@components/GenericCard';
import { GenericRenderTitle } from '@components/GenericRenderTitle';
import { GenericDrawer } from '@components/GenericDrawer';
import { ConfirmActionModal } from '@components/ConfirmActionModal';
import { ActionButton } from '@components/ActionButton';
import { Input } from '@components/Input';
import type { Task } from '@api/endpoints/task.service';

export const TasksPage = () => {
  const {
    tasks, loading, saving, selected, form, setForm, formErrors,
    drawer, deleteModal,
    openCreate, openEdit, openConfirmDelete, handleSave, handleDelete,
  } = useTasks();

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <GenericRenderTitle title="Mis Tareas" subtitle="Administra y organiza tus tareas" icon={<AppIcon name="notebook" color="white" />} boxColor="sky" />
        <Button size="sm" className="bg-gradient-to-r from-sky-600 to-pink-500 text-white font-semibold w-full sm:w-auto" onPress={openCreate} startContent={<Icon icon="mdi:plus" width={16} />}>
          Nueva tarea
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-16"><Spinner color="primary" size="sm" /></div>
      ) : tasks.length === 0 ? (
        <GenericCard>
          <div className="flex flex-col items-center justify-center py-12 gap-2 text-default-400">
            <AppIcon name="inbox" size={36} className="opacity-50" />
            <p className="text-sm">No tienes tareas aún. ¡Crea una!</p>
          </div>
        </GenericCard>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tasks.map((task: Task) => (
            <div key={task.id} className="rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-200 border border-gray-200 dark:border-zinc-800">
              <div className="bg-gradient-to-r from-sky-600/50 to-indigo-500/50 px-5 py-4 flex items-center gap-3">
                <AppIcon name="task" size={22} color="white" />
                <h3 className="text-white font-bold text-lg leading-snug line-clamp-1">{task.name}</h3>
              </div>
              <div className="bg-white dark:bg-zinc-900 px-5 py-4 flex flex-col gap-3">
                <p className="text-default-500 text-sm leading-relaxed line-clamp-3">{task.description}</p>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-zinc-800">
                  <Chip size="sm" variant="flat" classNames={{
                    base: task.priority ? 'bg-orange-100 dark:bg-orange-500/15' : 'bg-sky-100 dark:bg-sky-500/15',
                    content: task.priority ? 'text-orange-600 dark:text-orange-400 font-semibold' : 'text-sky-600 dark:text-sky-400 font-semibold',
                  }}>
                    {task.priority ? 'Prioritaria' : 'Normal'}
                  </Chip>
                  <div className="flex gap-1">
                    <ActionButton typeButton="edit" onPress={() => openEdit(task)} />
                    <ActionButton typeButton="delete" onPress={() => openConfirmDelete(task)} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <GenericDrawer
        isOpen={drawer.isOpen} onClose={drawer.onClose}
        title={selected ? 'Editar tarea' : 'Nueva tarea'}
        subtitle="Completa la información de la tarea"
        icon={<AppIcon name="task" size={24} color="white" />}
        body={
          <div className="flex flex-col gap-4 pt-2">
            <Input id="task-name" label="Nombre" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} error={formErrors.name} maxLength={100} required />
            <Input id="task-desc" label="Descripción" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} error={formErrors.description} maxLength={250} required />
            <Checkbox isSelected={form.priority} onValueChange={v => setForm(p => ({ ...p, priority: v }))} color="primary">Alta prioridad</Checkbox>
          </div>
        }
        footer={
          <div className="flex gap-2 justify-end w-full">
            <Button variant="flat" onPress={drawer.onClose}>Cancelar</Button>
            <Button color="primary" className="text-white" isLoading={saving} onPress={handleSave}>{saving ? 'Guardando...' : 'Guardar'}</Button>
          </div>
        }
      />

      <ConfirmActionModal
        isOpen={deleteModal.isOpen} onOpenChange={deleteModal.onOpenChange}
        title={
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 shadow-lg"><AppIcon name="delete" size={20} color="white" /></div>
            <h3 className="text-xl font-bold">Eliminar tarea</h3>
          </div>
        }
        description={<p>¿Estás seguro de eliminar la tarea <strong>{selected?.name}</strong>?</p>}
        onConfirm={handleDelete} onCancel={() => { }}
      />
    </div>
  );
};
