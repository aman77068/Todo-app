import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import './App.css';
import { useState } from 'react';


// const items=[
//   { name:"Todo 1", dueDate:"2023-10-01"},
//   { name:"Todo 2", dueDate:"2023-10-02"},
// ]

function App(){

  const [todos, setTodos] = useState([]);

  const handleAddButton = (itemName, itemDueDate) => {
    const newTodo = [...todos,{ name: itemName, dueDate: itemDueDate }];
    setTodos( newTodo);
  }

  // on the place of above 2 lines we can also write like this  which is preffered when the new state depends on the previous state known as functional update  just to be safe  wrapping it in an anonymous function
  
  // setTodos( (currentTodos) => [...currentTodos, { name: itemName, dueDate: itemDueDate }]);
   
  const handleDeleteButton=(itemName) => {
    const newItems= todos.filter((item) => item.name !== itemName);
    setTodos(newItems);
  }




  return (
    <div className="App">
      <h1>TODO APP</h1>
      <AddTodo addItems={handleAddButton} />
      {/* we are exporting the todos to TodoItems component */}
      {todos.length === 0 && <p>Enjoy your Day no todo's left</p>}
      <TodoItems items={todos}  deleteItems={handleDeleteButton} />

    </div>
  )
}

export default App;