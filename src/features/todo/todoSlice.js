import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{ id: 1, text: "Hello World!"}],
}
export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers:{
        addTodo: (state, action)=>{
            const newTodo = {
                id: nanoid(),
                text: action.payload
            }
            console.log("adding todo in slice", state.todos);
            state.todos.push(newTodo);
        },
        removeTodo: (state, action)=>{
            const id = action.payload;
            state.todos = state.todos.filter((todo)=> todo.id !== id);
        },
        updateTodo: (state, action)=>{
            const {id, text} = action.payload;
            console.log("checking payload", action.payload, id, text);
            const todo = state.todos.find((todo)=> todo.id === id);
            if (todo) {
                todo.text = text;
            }
        }
    }
})

export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer;