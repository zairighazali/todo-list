import { useState } from "react";
import { Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [todos, setTodos] = useState([]); 
  const [newTodo, setNewTodo] = useState(""); 

  function addTodo() {
    setTodos([...todos, newTodo]); 
    setNewTodo(""); 
  }

 function resetTodos() {
    setTodos([]); // kosongkan semua todo
  }

  function Item({item}){
    return <li key={item}>{item}</li>
  }

  return (
    <div className="m-3">
      <input
        type="text"
        value={newTodo}
        onChange={(event) => setNewTodo(event.target.value)}
      />

      <Button variant="primary" className="ms-3" onClick={addTodo}>
        Add
      </Button>

        <Button variant="danger" className="ms-3" onClick={resetTodos}>
        Reset
      </Button>

      {/* Display as a list */}
      <ul className="mt-3">
        {todos.map((todo) => (
          <Item item={todo} />
        ))}
      </ul>
    </div>
  );
}

export default App;
