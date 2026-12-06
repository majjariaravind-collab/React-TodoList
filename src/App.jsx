import { useState } from 'react'
import './App.css';



function App() {
  const [task,setTask] = useState('');
  const [todos, setTodos] = useState([]);

//Add task
  function addTask(){
    if(task.trim() === ''){
      return;
    }
    const newTodo={
      id:crypto.randomUUID(),
      text:task,
      completed:false
    }
    setTodos([...todos,newTodo]);
    setTask('');
  }

  // Delete Task
  function deleteTask(id){
    const updatedTodos= todos.filter((todo)=>{
      return todo.id !== id;
    });
    setTodos(updatedTodos);
  }

  //Mark task as completed

  function toggleComplete(id){
    const updatedTodos = todos.map((todo)=>{
      if(todo.id === id){
        return(
          {
            ...todo,
            completed: !todo.completed

          }

        );
      }
      return todo;

    });
    setTodos(updatedTodos);

  }



  return (
    <>

    <div className="todo-container">
      <h1>Todo List</h1>

      <div className='input-container'>
        <input  type='text' placeholder='Enter your task' value={task} onChange={function(event){
          setTask(event.target.value);
        }} />
        <button onClick={addTask}>Add Task</button>
      </div>

      <ul>
        {todos.map((todo)=>{
          return(
            <li key={todo.id}>
              <span className={todo.completed?'completed':''}>
                {todo.text}
              </span>

              <input type="checkbox" checked={todo.completed} onClick={()=>{
                toggleComplete(todo.id);
              }} />

              <button onClick={()=>{
                deleteTask(todo.id);
              }}>Delete</button>

            </li>
          );

        })}

      </ul>


    </div>






    </>
  )
}

export default App
