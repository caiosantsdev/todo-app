import { useState, useEffect } from 'react';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from '../services/api';
import type { Todo } from '../types/todo';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      setLoading(true);
      const data = await fetchTodos();
      setTodos(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  async function add(title: string, description?: string) {
    const newTodo = await createTodo({ title, description });
    setTodos((prev) => [newTodo, ...prev]);
  }

  async function toggle(id: string, done: boolean) {
    const updated = await updateTodo(id, { done });
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function remove(id: string) {
    await deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return { todos, loading, error, add, toggle, remove, reload: load };
}
