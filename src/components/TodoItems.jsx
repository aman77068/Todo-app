
import { MdDelete } from 'react-icons/md';

function TodoItems({items, deleteItems}){

  return (

    <div className="todoItems">
      {items.map((item ,index) => (
        <div key={index} className="addTodo">
          <span>{item.name}</span>
          <span>{item.dueDate}</span>
          <button onClick={() => deleteItems(item.name)}><MdDelete/></button>
        </div>
      ))}
    </div>
  )
}

export default TodoItems;