import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
//import Todoitem from './Todoitem';


function App() {
  let [todolist,settodo]=useState([])
  //let []
  



  let saveTodolist=(event)=>{


    let toname=event.target.toname.value;
    if(!todolist.includes(toname)){
      let finaltodo=[...todolist,toname]    // spreading = ...
      settodo(finaltodo)
    }
    else{
      alert("ToDo Already exists")
    }

    event.preventDefault();
  }

  let list=todolist.map((value,index)=>{
    return(
        
      <Todoitem value={value} key={index} indexno={index} 
      todolist={todolist}
      settodo={settodo}/>
    )
  })
  return (
    <div className="App">
      <h1>To-Do List</h1>
      <form onSubmit={saveTodolist}>
        <input type='text' name='toname'/> <button>Save</button>
      </form>

      <div className='outer'>
      <ul>
        {list}
      </ul>
      </div>
    </div>
  );
}

export default App;

 function Todoitem({value,indexno,todolist,settodo}){       //we created a function bcz it was running in loop 
  let [status,setstatus]=useState(false)
  const deleterow = () => {
    // Filter the todolist based on the indexno passed to this specific TodoItem
    const finallist = todolist.filter((_, i) => i !== indexno);
    settodo(finallist); // Update the state in the parent
  };
  
  let checkstatus=()=>{
setstatus(!status)
  }
  return(
      <li className={(status)? 'completetodo' : '' } onClick={checkstatus}> {indexno + 1} {value} <span onClick={deleterow}>&times;</span></li>
  )
 }



