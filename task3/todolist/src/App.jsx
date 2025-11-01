import React, { useState } from 'react';
import TodoInput from "./components/todoinput";
import Todolist from './components/todolist';

function App() {
    const [listTodo,setlistTodo]=useState([]);
    let addList= (inputText)=>{
      if(inputText!=='')
        setlistTodo([...listTodo,inputText]);
    }
    const deletListItem=(key)=>{
      let newListTodo=[...listTodo];
      newListTodo.splice(key,1)
      setlistTodo([...newListTodo])
    }
    return (
    <div className="main">
      <div className="center-container">
        <TodoInput addList={addList}/>
        {listTodo.map((listItem,i)=>{
          return ( <Todolist key={i} index={i} item={listItem} deleteItem={deletListItem}/> )
        }) }
        
      </div>
    </div>
  );
}

export default App;
