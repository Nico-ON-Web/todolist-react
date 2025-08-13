import {  useEffect, useState } from "react"
import uniqid from "uniqid"
import Task from "./components/Task"
// format de une tache : 
/*task={
    id:""
    title: "" (string)
    isDone: false (booleen)
    priority (optional , string - haute moyenne basse ou number 1,2,3)
}*/

function App() {

  const [tasks, setTasks] = useState([])
  const [currentTaskTitle, setCurrentTaskTitle] = useState("")
  const [len, setLen] = useState(tasks.length)

  useEffect(()=>{
    console.log(tasks)
    setLen(tasks.length)
  },[tasks])

  function addTask(){
    if(currentTaskTitle !=""){
      // je creer un objet tache
      let taskToAdd = {
        id: uniqid(),
        title: currentTaskTitle ,
        isDone : false
      }
      // je recrée un tableau a partir de l'etat exitant auquel je rajoute la tache que je viens de creer
      setTasks([...tasks, taskToAdd])
      setCurrentTaskTitle("")
    }
    
  }

  function handleToggleDone(id){
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, isDone: !task.isDone } : task
    ));
  };

  function removeTask(id){
    setTasks(tasks.filter(elt=>{return elt.id !== id}))
  }

  return (
    <>
    <div className="container">
      <div className="heading">
        <h1>Mes tâches à faire</h1> <span>{len}</span>
      </div>
      
      <div className="liste">
        {
          tasks.map((elt)=>{
            return <Task key={elt.id} desc={elt.title} checked={elt.isDone} onCheck={()=>{handleToggleDone(elt.id)}} onDelete={()=>{removeTask(elt.id)}}/>
          })
        }
      </div>
      <div className="editor">
        <input type="text" name="tache" id="tache" value={currentTaskTitle} onChange={(e)=>{setCurrentTaskTitle(e.target.value)}}/>
        <div className="btn" onClick={addTask}>
          +
        </div>
      </div>
    </div>
    </>
  )
}

export default App





