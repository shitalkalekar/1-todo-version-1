import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItem1 from "./components/TodoItem1";
import TodoItem2 from "./components/TodoItem2";
import TodoItem3 from "./components/TodoItem3";
import TodoItem4 from "./components/TodoItem4";
import TodoItem5 from "./components/TodoItem5";
import './App.css';

function App() {
  return (
    <center className="todo-container">
      <AppName />
      <AddTodo />
      <div className="items-container">
        <TodoItem1 />
        <TodoItem2 />
        <TodoItem3 />
        <TodoItem4 />
        <TodoItem5 />
      </div>
    </center>
  );
}

export default App;
