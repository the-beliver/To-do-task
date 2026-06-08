import { useState } from "react";
import {v4 as uuidv4} from "uuid";

export default function TodoList() {

    let [todos, setTodos] = useState([{task: "simple task" , id: uuidv4(), isDone: false}]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        setTodos((preTodos) => {
          return [...preTodos, {task: newTodo , id: uuidv4(), isDone: false }]
    });
        setNewTodo("")
    }
    
    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    }

    let deleteTodos = (id) => {
       setTodos(todos.filter((todo) => todo.id != id));
    } 

    let MarkAllAsDone = () => {
        setTodos((preTodos) =>
            preTodos.map((todo) => {
                return {
                    ...todo,
                    isDone: true,
                };  
              })
            );
           };
    
    let MarkAsDone = (id) => {
        setTodos((preTodos) =>
            preTodos.map((todo) => {
                if(todo.id === id){
                     return {
                    ...todo,
                    isDone: true,
                }; 
             } else {
                  return todo;
             }
                
              })
            );
          };

    return(
        <div>
            <input placeholder="add a task" value={newTodo} onChange={updateTodoValue} />
            <br /> <br />
            <button onClick={addNewTask}>Add Task</button>
            <br /> 
            <br />
            <br />
            <hr /> 

            <h4>Tasks Todo</h4>
            <ul>
             {
                todos.map((todo) => (
                    <li key={todo.id}>
                      <span style={todo.isDone ? { textDecorationLine: "line-through"} : {}}>
                              {todo.task}
                      </span>
                                                  
                        &nbsp; &nbsp;
                       <button onClick={()=>{deleteTodos(todo.id)}}>delete</button>
                        <button onClick={()=>{MarkAsDone(todo.id)}}>MarkAsDone</button>
                    </li>
                ))
              }
            </ul>
            <br />
            <button onClick={MarkAllAsDone}>MarkAllAsDone</button>
        </div>
    );
}