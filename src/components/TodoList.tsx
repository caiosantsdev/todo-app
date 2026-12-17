import { useState } from 'react';
import type { FormEvent } from 'react';
import { useTodos } from '../hooks/useTodos';
import type { Todo } from '../types/todo';

function TodoItem({
  todo,
  onToggle,
  onDelete,
}: {
  todo: Todo;
  onToggle: (id: string, done: boolean) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <li style={styles.item}>
      <label style={styles.label}>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={(e) => onToggle(todo.id, e.target.checked)}
          style={styles.checkbox}
        />
        <span style={{ ...styles.text, textDecoration: todo.done ? 'line-through' : 'none' }}>
          {todo.title}
        </span>
      </label>
      {todo.description && <p style={styles.description}>{todo.description}</p>}
      <button onClick={() => onDelete(todo.id)} style={styles.deleteBtn}>
        Excluir
      </button>
    </li>
  );
}

function TodoForm({ onAdd }: { onAdd: (title: string, description?: string) => void }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim(), description.trim() || undefined);
    setTitle('');
    setDescription('');
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Título do todo"
        style={styles.input}
      />
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Descrição (opcional)"
        style={styles.input}
      />
      <button type="submit" style={styles.addBtn}>
        Adicionar
      </button>
    </form>
  );
}

export function TodoList() {
  const { todos, loading, error, add, toggle, remove } = useTodos();

  if (loading) return <p style={styles.loading}>Carregando...</p>;
  if (error) return <p style={styles.error}>Erro: {error}</p>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Meus Todos</h1>
      <TodoForm onAdd={add} />
      <ul style={styles.list}>
        {todos.length === 0 ? (
          <li style={styles.empty}>Nenhum todo ainda. Adicione um acima!</li>
        ) : (
          todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={toggle} onDelete={remove} />
          ))
        )}
      </ul>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '24px',
    fontFamily: 'system-ui, sans-serif',
  },
  title: { textAlign: 'center', marginBottom: '24px' },
  form: { display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' },
  input: {
    flex: 1,
    minWidth: '200px',
    padding: '8px 12px',
    fontSize: '16px',
    border: '1px solid #ccc',
    borderRadius: '4px',
  },
  addBtn: {
    padding: '8px 16px',
    fontSize: '16px',
    background: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  list: { listStyle: 'none', padding: 0, margin: 0 },
  item: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px',
    borderBottom: '1px solid #eee',
    gap: '12px',
  },
  label: { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', flex: 1 },
  checkbox: { width: '18px', height: '18px', cursor: 'pointer' },
  text: { fontSize: '16px' },
  description: { margin: '4px 0 0', fontSize: '14px', color: '#666' },
  deleteBtn: {
    padding: '6px 12px',
    background: '#dc2626',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  empty: { textAlign: 'center', color: '#999', padding: '24px' },
  loading: { textAlign: 'center', padding: '24px' },
  error: { textAlign: 'center', color: '#dc2626', padding: '24px' },
};
