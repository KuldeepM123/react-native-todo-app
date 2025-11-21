// todoSlice.ts
import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";


interface Todo {
  id: string;
  title: string;
}
// interface ORDER {
//   id: string;
//   title: string;
// }

interface TodoState {
  todos: Todo[];
  // orders: ORDER[];
}

const initialState: TodoState = {
  todos: [],
  // orders: []
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      state.todos.push({ id: nanoid(), title: action.payload });
    },
    updateTodo: (state, action: PayloadAction<{ id: string; text: string }>) => {
      const todo = state.todos.find((t) => t.id === action.payload.id);
      if (todo) {
        todo.title = action.payload.text;
      }
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter((t) => t.id !== action.payload);
    }
  }
});

export const { addTodo, updateTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
