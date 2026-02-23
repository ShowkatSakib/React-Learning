import { createContext, useState, useEffect } from "react";


//step1: create the context
const TodoContext = createContext();


//step2: warp all children inside the provider
export const TodoProvider = ({children}) =>{

    //step3: pass value
    const [task, setTask] = useState();

    
    const [list, setlist] = useState(() => {
        const storedTasks = localStorage.getItem("todos");  // get saved data from browser
        return storedTasks ? JSON.parse(storedTasks) : [];  // if data exists convert to array else empty array
    });

    
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(list));  // convert array to string before saving
    }, [list]);  // dependency array- runs when list updates


    const getInput = (event) =>{
        console.log(event.target.value);   //get input value
        setTask(event.target.value);     // go value to updated state setTask
    }

    const getData = () =>{
            if (!task || task.trim() === "") {
        return;   // stop if task is empty
    }
        console.log(task);   // then value comes to initial state called task
        let store = [...list, task]   // store previous list of task and new task
        setlist(store)
        setTask("")  //clear input section after press add button
    }

    const deleteTask = (index) =>{
        console.log(index);
        let filterData= list.filter((curElem, id)=>{     //built in method to flter the data
            return id !== index   // show task id and index does not match
        })

        setlist(filterData)

    }

    return(
        <TodoContext.Provider value={{task, setTask, list, setlist, getInput, getData , deleteTask }}>
            {children}

        </TodoContext.Provider>
    );
};
export default TodoProvider;   //default export

export {TodoContext}   //named export









