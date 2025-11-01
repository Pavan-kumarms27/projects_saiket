import React from 'react'

function Todolist(prop) {
  return (
    <li className="list-item">
        {prop.item}
        <span><i className="fa-solid fa-trash"  id="delete" onClick={e=>{
            prop.deleteItem(prop.index)
        }}></i></span>
    </li>
  )
}

export default Todolist