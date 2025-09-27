import React, { useMemo, useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Todo } from './types';
import AddTask from './components/AddTask';
import FilterTabs from './components/FilterTabs';
import TodoItem from './components/TodoItem';
import { DndContext, DragOverlay, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { AnimatePresence, motion } from "framer-motion";

function SortableTodo({id, todo, onToggle, onDelete, onEdit}:{id:string; todo:Todo; onToggle:any; onDelete:any; onEdit:any;}){
  const {attributes, listeners, setNodeRef, transform, transition, isDragging} = useSortable({id});
  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
  };
  // pass drag handle props so the TodoItem can attach them to the visual handle
  const dragHandleProps = {...attributes, ...listeners};
  return (
    <motion.div
      ref={setNodeRef as any}
      layout
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.15 } }}
      style={style}
    >
      <TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} dragHandleProps={dragHandleProps} isDragging={isDragging} />
    </motion.div>
  );
}

export default function App(){
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos_v1', []);
  const [filter, setFilter] = useState<'all'|'completed'|'pending'>('all');
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6, delay: 80 } })
  );

  const visible = useMemo(()=>{
    if(filter === 'all') return todos;
    if(filter === 'completed') return todos.filter(t=>t.completed);
    return todos.filter(t=>!t.completed);
  }, [todos, filter]);

  function handleAdd(t:Todo){
    setTodos(prev => [t, ...prev]);
  }
  function handleToggle(id:string){
    setTodos(prev => prev.map(p => p.id === id ? {...p, completed: !p.completed} : p));
  }
  function handleDelete(id:string){
    setTodos(prev => prev.filter(p => p.id !== id));
  }
  function handleEdit(id:string, text:string){
    setTodos(prev => prev.map(p => p.id === id ? {...p, text} : p));
  }

  function handleDragStart(event:any){
    setActiveId(event.active?.id ?? null);
  }

  function handleDragEnd(event:any){
    const {active, over} = event;
    setActiveId(null);
    if(!over) return;
    if(active.id === over.id) return;

    const activeId = active.id;
    const overId = over.id;

    const oldIndex = todos.findIndex(t=>t.id === activeId);
    if(oldIndex === -1) return;
    const activeTodo = todos[oldIndex];

    // remove the active todo
    const withoutActive = todos.filter(t => t.id !== activeId);

    // find where to insert relative to the 'over' item
    let insertIndex = withoutActive.findIndex(t => t.id === overId);
    if(insertIndex === -1){
      // if not found, put at end
      insertIndex = withoutActive.length;
    }

    const newTodos = [...withoutActive.slice(0, insertIndex), activeTodo, ...withoutActive.slice(insertIndex)];
    setTodos(newTodos);
  }

  function handleDragCancel(){
    setActiveId(null);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-bold">My To-Do List</h1>
          {/* subtitle intentionally removed */}
        </header>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <AddTask onAdd={handleAdd} />
            <FilterTabs filter={filter} setFilter={setFilter} />
          </div>

          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            modifiers={[restrictToVerticalAxis]}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragCancel={handleDragCancel}
          >
            <SortableContext items={visible.map(t=>t.id)} strategy={verticalListSortingStrategy}>
              <div className="mt-6 space-y-3">
                <AnimatePresence initial={false}>
                  {visible.map(todo=>(
                    <SortableTodo key={todo.id} id={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} onEdit={handleEdit} />
                  ))}
                </AnimatePresence>
              </div>
            </SortableContext>

            <DragOverlay dropAnimation={{
              duration: 150,
              easing: 'cubic-bezier(.2,.8,.2,1)'
            }}>
              {activeId ? (() => {
                const act = todos.find(t => t.id === activeId);
                if(!act) return null;
                return (
                  <motion.div initial={{ scale: 0.98 }} animate={{ scale: 1.02 }} style={{ width: '100%' }}>
                    <TodoItem todo={act} onToggle={handleToggle} onDelete={handleDelete} onEdit={handleEdit} isDragging={true} />
                  </motion.div>
                );
              })() : null}
            </DragOverlay>

          </DndContext>

          {todos.length === 0 && <div className="mt-6 text-center text-gray-500">No tasks yet — add one!</div>}
        </div>
      </div>
    </div>
  );
}
