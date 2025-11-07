import React from 'react'

export const AddTask = ({ tasklist, setTasklist, task, setTask}) => {

  const handleSubmit =(e)=> {
      e.preventDefault(); 

      if(task.id){
            const date = new Date();
            const updateTasklist = tasklist.map((todo)=> (todo.id===task.id ? {id: task.id, name: e.target.task.value, time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`}: todo))
            setTasklist(updateTasklist)
            // e.target.task.value="";
      }else{
        const date= new Date();
        const newtask = {
        id: date.getTime(),
        name: e.target.task.value,
        time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`
      }
      setTasklist([...tasklist, newtask ])  
     }
     setTask({ id: "", name: "" });
      }

     
  return (
    <section className='addTask'>
         <form  onSubmit={handleSubmit}>
           <input type="text" name="task" value={task.name } placeholder="Add Task" autoComplete='off' maxLength="25" onChange={(e) => setTask({...task, name:e.target.value})} />
           <button type='submit'>{task.id ? "Update":"Add" }</button>
         </form>
    </section>
  )
}

