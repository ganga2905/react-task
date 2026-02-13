// import { useState } from "react";

import { useEffect, useState } from "react"

// const Todo=()=>{
//   const[input,setInput]=useState('');
//   const[todoList,setTodoList]=useState([
//   ])

//   const handleAdd=()=>{

//     if(input.trim()=='') return;
//     const data={
//       id: todoList.length+1,
//       text:input.trim(),
//       completed:false,
//     }
//     setTodoList(pre=>[...pre,data])
//     setInput('')

//   }

//   const toggleCompleted=(id)=>{
//     setTodoList(
//       todoList.map((t)=>{
//         if(t.id===id){
//           return{
//             ...t,
//             completed:!t.completed
//           }
//         }
//         else{
//           return  t

//         }
//       })
//     )
//   }

//   const handleDelete=(id)=>{
//     setTodoList(
//       todoList.filter((t)=>(
//         t.id!== id
//       ))
//     )
//   }
//   console.log(todoList);
  
//   return(
//     <div>
//       <input type="text"
//        placeholder="Enter todo"
//        value={input} 
//        onChange={(e)=>setInput(e.target.value)} />
//       <button onClick={()=>handleAdd()}>Add</button>
//       <ul>
//         {
//           todoList.map((item)=>(
//             <li key={item.id}>
//               <input type="checkbox"  checked={item.completed}
//               onChange={()=>toggleCompleted(item.id)}/>
//               <span
//   style={{
//     textDecoration: item.completed ? "line-through" : "none"
//   }}
// >
//   {item.text}
// </span>

//               <button onClick={()=>handleDelete( item.id)}>Delete</button>
//             </li>

//           ))
//         }
//       </ul>

//     </div>
//   )
// }
//  export default Todo;

const Todo=()=>{

  const[input,setInput]=useState('');
  const[todoList,setTodoList]=useState([])


  useEffect(()=>{
    localStorage.setItem('todo',JSON.stringify(todoList))
  },[todoList])
  const handleAdd=()=>{
    if(input.trim()=='')return;
    const data={
      id:todoList.length+1,
      text:input,
      completed:false
    }
    
    setTodoList([...todoList,data])
    setInput('')
  }

  const handleChecked=(id)=>{
    setTodoList(todoList.map((t)=>{
         if(t.id==id){
          return{
            ...t,
            completed: !t.completed
          }
         }
         else{
          return t
         }
    }
    ))
  }
  const handleDelete=(id)=>{
    setTodoList(todoList.filter((t)=>(
      t.id!==id
    )))
  }

  return(
    <div>
      <h1>Todo-List</h1>
      <input type="text"
       placeholder="enter Todo"
        value={input}
         onChange={(e)=>setInput(e.target.value)}/>
      <button onClick={handleAdd}>add</button>
      <ul>
        {
          todoList.map((item)=>(
            <li key={item.id}>
              <input type="checkbox"
               checked={item.completed} 
               onChange={()=>handleChecked(item.id)}/>
              <span style={{textDecoration:item.completed?"line-through":"none"}}>{item.text}</span>
              <button onClick={()=>handleDelete(item.id)}>Delete</button>
            </li>
          ))
        }
      </ul>

    </div>
  )
}
export default Todo























