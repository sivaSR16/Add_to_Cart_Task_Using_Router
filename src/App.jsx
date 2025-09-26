import { createContext, useState } from 'react'
import './App.css' 
import Button from '@mui/material/Button';
// import { use } from 'react';
import { Box, List, ListItem, Paper, TextField, Typography } from '@mui/material';
import TaskProvider, { useTaskContext } from './context/TaskProvider';

//step 1
const ottCtx=createContext(null)


function App() {
  const [netFlix, setNetFlix] = useState("Wednesday episode 1")

  return (
   <div id="app">
    {/* step 2 */}
    {/* Provider */}
    {/* <ottCtx.Provider value={{data:netFlix,setData:setNetFlix}}>
      subscriber */}
    {/* <User />
    </ottCtx.Provider> */}
     <TaskApp/>
   </div>
  );
}

export default App;
const styleobj={
   display:"flex",
   gap:"1rem",
   justifyContent:"center",
   alignItems:"center",
   width:"80vw",
   padding:"10px",
};

function TaskApp(){
  return(
    <TaskProvider>
   <Box sx={{...styleobj,flexDirection:"column"}}>
        <AddTask/>
        <ListTask/>
       <TasStats/>
      </Box>
    </TaskProvider>
  );
}

function AddTask(){
  const {dispatch}=useTaskContext();
  const [TaskText,setTaskText]= useState("");
  const handleAddTask=()=>{
if(TaskText.trim()==="")return;
dispatch({type:"Add_TASK",payload: TaskText});
setTaskText("")
// console.log(TaskText);

  }
  return(
<Box sx={styleobj}>
<TextField id="outlined-basic" label="Enter Text" variant="outlined" onChange={(e)=>setTaskText(e.target.value)} />
<Button variant="contained" onClick={handleAddTask}>Add Task</Button>
</Box>
  );
}
function ListTask(){
  const {tasks,dispatch}=useTaskContext();
  const handleToggle=(id)=>{
    dispatch({type:"TOGGLE_TASK",payload:id})
  };
  const handleRemove=(id)=>{
    dispatch({type:"REMOVE_TASK",payload:id})
  };
  return(
<Box sx={styleobj}>
<List>
  <Paper>
    {tasks?.map((task)=>(
        <ListItem key={task.id} sx={styleobj}>
        <Typography sx={{
          textDecoration:task.completed?"Line-through":"None",
          }}>
       {task.text}
        </Typography>
        <Button variant="contained" color="success"
         onClick={()=>handleToggle(task.id)}>
        {!task.completed ? "Done":"Redo"}
        </Button>
        <Button variant="contained" color="error" onClick={()=>handleRemove(task.id)}>Remove</Button>
       </ListItem>

    ))}

  </Paper>
</List>
</Box>
  );
}

function TasStats(){
  const {tasks}=useTaskContext();
  const stats=()=>{
    const completedTask=tasks.filter((tk,id)=>tk.completed==true).length
    const totalTask=tasks.length
    return {completedTask,totalTask }
  }
  return(
    <Paper>
       <Box sx={{...styleobj,flexDirection:"column"}}>
       <Typography variant="h4">Task Stats</Typography>
           <Typography>Completed Task:{stats().completedTask}</Typography>
           <Typography>Overall Task: {stats().totalTask}</Typography>
    </Box>
    </Paper>
   
  );
}

// function User(){
//   return(
// <>
// <UserArea/>
// </>
//   );
// }
// function UserArea(){
//   return <>
//   <div>
//     <Home/>
//     <Office/>
//   </div>
//   </>
// }
// function Home(){
// return<>
// <HomeWorkArea/>
// <Hall/>
// </>
// }

// function Office(){
//   return<>
//   <div>Office</div>
//   </>
//   }

//   function HomeWorkArea(){
//     return<>
//     <Laptop/>
//     <Tablet/>
//     </>
//     }

//     function Hall(){
//       return<>
//     <Tv/>
//       </>
//       }

//  function Laptop(){
//   //step 3
//   const{data,setData}=useContext(ottCtx)
//         return(<>
//         <h1>Laptop {`latest view : ${data}`}</h1>
//         <Button 
//         onClick={()=>setData("Wednesday episode 4")}
//         variant="contained">Laptop Watch</Button>
//         </>);
//         }

//  function Tablet(){
//   const{data,setData}=useContext(ottCtx)
//           return(<>
//           <h1>Tablet {`latest view : ${data}`}</h1>
//           <Button
//           onClick={()=>setData("Wednesday episode 2")}
//            variant="contained">Tablet Watch</Button>
//           </>);
//           }

//   function Tv(){
//     const{data,setData}=useContext(ottCtx)
//             return(<>
//             <h1>Tv {`latest view : ${data}`}</h1>
//             <Button 
//             onClick={()=>setData("Wednesday episode 3")}
//             variant="contained">TV Watch</Button>
//             </>);
//             }



