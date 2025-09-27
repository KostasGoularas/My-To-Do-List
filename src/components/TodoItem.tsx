import React, { useState, useEffect } from 'react';
import * as Checkbox from '@radix-ui/react-checkbox';
import { Todo } from '../types';
import { clsx } from 'clsx';

type Props = {
  todo: Todo;
  onToggle: (id:string)=>void;
  onDelete: (id:string)=>void;
  onEdit: (id:string,text:string)=>void;
  dragHandleProps?: any;
  isDragging?: boolean;
};

/**
 * TodoItem component
 * - Checkbox is larger and fills with color when checked (inline style fallback)
 * - Buttons have colored backgrounds and rounded corners
 * - Component includes comments to explain behavior
 */
export default function TodoItem({todo,onToggle,onDelete,onEdit, dragHandleProps, isDragging}:Props){
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.text);

  useEffect(()=> setValue(todo.text), [todo.text]);

  function save(){
    const trimmed = value.trim();
    if (!trimmed) return;
    onEdit(todo.id, trimmed);
    setEditing(false);
  }

  // Inline styles for the checkbox so it's very visible to users
  const checkboxStyle: React.CSSProperties = {
    width: 28,
    height: 28,
    borderRadius: 8,
    border: '2px solid ' + (todo.completed ? '#0ea5e9' : '#cbd5e1'),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: todo.completed ? '#0ea5e9' : 'transparent',
    cursor: 'pointer',
    transition: 'all 160ms ease'
  };

  const saveBtnStyle: React.CSSProperties = {
    padding: '6px 10px',
    borderRadius: 10,
    background: '#0ea5e9',
    color: 'white',
    border: 'none',
    fontWeight: 600,
    cursor: 'pointer'
  };

  const editBtnStyle: React.CSSProperties = {
    padding: '6px 10px',
    borderRadius: 10,
    background: '#f3f4f6',
    color: '#111827',
    border: 'none',
    cursor: 'pointer'
  };

  const deleteBtnStyle: React.CSSProperties = {
    padding: '6px 10px',
    borderRadius: 10,
    background: '#fee2e2',
    color: '#b91c1c',
    border: 'none',
    cursor: 'pointer'
  };

  return (
    <div
      className={clsx(
        "flex items-center gap-4 p-4 rounded-xl border transition bg-white shadow-sm transform will-change-transform",
        todo.completed ? "opacity-70" : "opacity-100",
        isDragging && "ring-2 ring-sky-200"
      )}
      style={{borderRadius: 14, border: '1px solid rgba(2,6,23,0.06)', background: '#ffffff'}}
    >
      {/* Drag handle (visual only) */}
      <div className="shrink-0 cursor-grab" {...dragHandleProps} aria-hidden>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="opacity-60">
          <path d="M10 6h6M10 12h6M10 18h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      </div>

      {/* Checkbox + text */}
      <div className="flex items-start gap-3 flex-1 min-w-0" style={{display: 'flex', alignItems: 'flex-start', gap: 12}}>
        {/* Visible checkbox: uses onToggle to keep logic unchanged */}
        <div role="button" aria-pressed={todo.completed} onClick={() => onToggle(todo.id)} style={checkboxStyle}>
          {todo.completed ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : null}
        </div>

        <div style={{flex: '1 1 auto', minWidth: 0}}>
          {editing ? (
            <input
              value={value}
              onChange={e=>setValue(e.target.value)}
              onKeyDown={e=> e.key === 'Enter' && save()}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring"
              style={{padding: '8px 10px', borderRadius: 10, border: '1px solid #e6eef8'}}
            />
          ) : (
            <div className={clsx("text-sm truncate", todo.completed && "line-through text-gray-400")} style={{fontSize: 14}}>
              {todo.text}
            </div>
          )}
        </div>
      </div>

      {/* Edit/Delete buttons */}
      <div style={{display: 'flex', gap: 8}}>
        {editing ? (
          <>
            <button onClick={save} style={saveBtnStyle}>Save</button>
            <button onClick={()=>{ setEditing(false); setValue(todo.text); }} style={editBtnStyle}>Cancel</button>
          </>
        ) : (
          <>
            <button onClick={()=>setEditing(true)} style={editBtnStyle}>Edit</button>
            <button onClick={()=>onDelete(todo.id)} style={deleteBtnStyle}>Delete</button>
          </>
        )}
      </div>
    </div>
  )
}
