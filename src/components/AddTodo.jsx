import  { useState } from 'react';
import { BiMessageAdd} from 'react-icons/bi';

function AddTodo({addItems}){

  const [items, setItems] = useState([]); 
  const[date, setDate]= useState('');

  const handleinputChange = (e) => {
    setItems(e.target.value);
  }

  const handleDateChange = (e) => {
    setDate(e.target.value);
  }

  const handleAddBtn = () => {
    // calling the addItems function from App.jsx and passing the items and date to it
    addItems(items, date); 
    // after adding the item we are clearing the input fields
    setItems("");
    setDate("");
  }

  return (

  <div className="addTodo">
  
       <input
        type="text"
        placeholder="Add a new todo"
        // we are setting the value of the input field to items state  
        // if we don't do this then the input field will not be cleared after adding a todo
        // if we dont do this The input updates as you type, even if React state doesn’t change.
        value={items}
        
        onChange={handleinputChange}
        
      />
      <input
        type="date"
        value={date}
        onChange={handleDateChange}
      
      />
 {/* disabled ={!todos || !date} means if anyone of the input is impty then the button will not work */}
      <button onClick={handleAddBtn}    disabled={!items || !date} > <BiMessageAdd/>  </button>     
    
    </div>
  )
}

export default AddTodo;    



// now if we do not want to andle the input field by useState we can use useRef also
// as while using useRef we do not need to re-render the component on every keystroke  in previous method on each keystroke the component was re-rendering like if we type "a" in input field the component will re-render and if we type "b" the component will re-render again 


// import { useRef } from 'react';
// import { BiMessageAdd} from 'react-icons/bi';

// function AddTodo({addItems}){
//   const inputRef = useRef(null);
//   const dateRef = useRef(null);
//   const handleAddBtn = () => {
//     const itemName = inputRef.current.value;      it is storing the value what is typed in input field
//     const itemDueDate = dateRef.current.value;
//     addItems(itemName, itemDueDate);
//     inputRef.current.value = "";    now after adding the item we are clearing the input field
//     dateRef.current.value = "";
//   }
//   return (
//   <div className="addTodo">
//        <input
//         type="text"
//         placeholder="Add a new todo"
//         ref={inputRef}
//       />
//       <input
//         type="date"
//         ref={dateRef}
//       />
//       <button onClick={handleAddBtn}> <BiMessageAdd/>  </button>
//     </div>
//   )
// }
// export default AddTodo;
// In this code, we use useRef to create references to the input fields. When the button is clicked, we access the current values of the input fields using these references, pass them to the addItems function, and then clear the input fields by setting their values to an empty string.
