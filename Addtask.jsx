import { useState } from "react"

function AddTask({addTask}){
    const [value,setValue]=useState("")
    function additem(){
        addTask(value)
        setValue("")
    }
    return(
        <>
            <div className="input-container">
                <input 
                type="text"
                className="input"
                placeholder="Add a new task"
                value={value}
                onChange={(e)=>setValue(e.target.value)
                }/>
                <button onClick={additem} className="add-btn">ADD</button>
            </div>
        </>
    )
}
export default AddTask