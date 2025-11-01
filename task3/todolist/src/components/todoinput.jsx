import React, { useState } from 'react';

function TodoInput(prop) {
  const [inputText,setInputText] =useState('');
  return (
    <div className="input-sec">
       <h1>todo</h1>
        <hr />
      <input type="text" className="input-text" placeholder='enter you work' value={inputText}  onChange={e=>{
        setInputText(e.target.value)
      }}/>
      <button type="button" onClick={()=>{
        prop.addList(inputText)
        setInputText("")
      }}>+</button>
    </div>
  );
}

export default TodoInput;