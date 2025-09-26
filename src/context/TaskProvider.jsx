import React, { createContext, useContext, useState } from 'react'
import { useReducer } from 'react';

//crete context
const TaskContext=createContext();

//task reducer have state access and action access
const taskReducer =(state,action)=>{
  switch(action.type){
    case "Add_TASK":
      return[...state,{
        is:Date.now(),
        text: action.payload,
        completed:false,
      },];
    case "TOGGLE_TASK":
    return state.map((task)=> task.id ===action.payload? {...task,completed: !task.completed}:task);
    case "REMOVE_TASK":
      return state.filter(task=>task.id !== action.payload);
    default:
      return state;
  }
}

//provider component children everythig append automatically
const TaskProvider = ({children}) => {
// const[task,setTask]=useState([
//     {
//         id: Date.now(),
//         text: "task text",
//         completed: false,
//     },
//     ]);
const initialData =[
      {
          id: Date.now(),
          text: "task text",
          completed: false,
      },
      ]
const [tasks,dispatch]=useReducer(taskReducer,initialData)
  return (
    <TaskContext.Provider
    value={{tasks,dispatch}}>
        {children}
    </TaskContext.Provider>
  )
}

export default TaskProvider;

export function useTaskContext(){
    return useContext(TaskContext);
}


