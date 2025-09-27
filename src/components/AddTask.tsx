import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Todo } from '../types';

type Props = {
  onAdd: (t: Todo) => void;
};

/**
 * AddTask component
 * - Uses inline styles to ensure a compact input even if Tailwind isn't processed
 * - The input has a max-width so it no longer stretches across the whole page
 * - The Add button has a colorful, modern look
 */
export default function AddTask({ onAdd }: Props) {
  const [text, setText] = useState('');

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd({ id: uuidv4(), text: trimmed, completed: false });
    setText('');
  }

  const formStyle: React.CSSProperties = {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    alignItems: 'center'
  };

  const inputStyle: React.CSSProperties = {
    flex: '1 1 auto',
    maxWidth: '520px',
    padding: '10px 14px',
    borderRadius: 12,
    border: '1px solid #e6eef8',
    boxShadow: 'inset 0 -1px 0 rgba(2,6,23,0.02)',
    outline: 'none',
    fontSize: 14,
  };

  const buttonStyle: React.CSSProperties = {
    padding: '10px 14px',
    borderRadius: 12,
    background: 'linear-gradient(90deg,#0ea5e9,#6366f1)',
    color: 'white',
    fontWeight: 600,
    border: 'none',
    boxShadow: '0 8px 18px rgba(14,165,233,0.12)',
    cursor: 'pointer'
  };

  return (
    <form onSubmit={submit} className="flex gap-2 justify-center" style={formStyle}>
      <input
        style={inputStyle}
        className="flex-1 max-w-md px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sky-300 bg-white shadow-sm"
        placeholder="Add a new task..."
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button
        type="submit"
        style={buttonStyle}
        className="px-4 py-2 rounded-lg bg-sky-500 text-white font-semibold shadow hover:bg-sky-600 transition"
      >
        Add
      </button>
    </form>
  );
}
