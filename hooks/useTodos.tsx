import { useReducer, useEffect, useCallback } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

export type TodoItemData = {
  id: string;
  title: string;
  done: boolean;
};

type TodosState = {
  todos: TodoItemData[];
  isLoaded: boolean;
};

const STORAGE_KEY = '@todo_list_items';

type TodosAction =
  | { type: 'LOADED'; todos: TodoItemData[] }
  | { type: 'ADD'; title: string }
  | { type: 'TOGGLE'; id: string };

function todosReducer(state: TodosState, action: TodosAction): TodosState {
  switch (action.type) {
    case 'LOADED':
      return { todos: action.todos, isLoaded: true };
    case 'ADD':
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            title: action.title,
            done: false,
          },
        ],
      };
    case 'TOGGLE':
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.id ? { ...todo, done: !todo.done } : todo
        ),
      };
  }
}

export function useTodos() {
  const [state, dispatch] = useReducer(todosReducer, { todos: [], isLoaded: false });

  useEffect(() => {
    const loadTodos = async () => {
      let todos: TodoItemData[] = [];
      try {
        const storedValue = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedValue !== null) {
          todos = JSON.parse(storedValue) as TodoItemData[];
        }
      } catch (error) {
        console.error('Failed to load todos:', error);
      } finally {
        dispatch({ type: 'LOADED', todos });
      }
    };
    loadTodos();
  }, []);

  useEffect(() => {
    if (!state.isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state.todos)).catch(
      (error) => console.error('Failed to save todos:', error)
    );
  }, [state.todos, state.isLoaded]);

  const addTodo = useCallback((rawTitle: string) => {
    const title = rawTitle.trim();
    if (!title) return;
    dispatch({ type: 'ADD', title });
  }, []);

  const handleToggleTodo = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE', id });
  }, []);

  return {
    todos: state.todos,
    isLoaded: state.isLoaded,
    addTodo,
    handleToggleTodo,
  };
}