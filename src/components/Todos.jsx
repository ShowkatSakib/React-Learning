import React, { useState,  useEffect} from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';


const Todos = () => {
    
    const [task, setTask] = useState();

    // initialize list from localStorage 
    const [list, setlist] = useState(() => {
        const storedTasks = localStorage.getItem("todos");  // get saved data from browser
        return storedTasks ? JSON.parse(storedTasks) : [];  // if data exists convert to array else empty array
    });

    // save list to localStorage whenever list changes
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(list));  // convert array to string before saving
    }, [list]);  // dependency array → runs when list updates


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
            return id != index   // show task id and index does not match
        })

        setlist(filterData)

    }

    return (
        <div className="min-h-screen flex flex-col items-center bg-gray-100 pt-16">
            <h1 className="text-6xl font-bold mb-6 text-center"> Basic TODO UI using React</h1>
            
            <div className="bg-white p-8 w-[600px] rounded-xl shadow-md ">
                <div className="flex gap-3 mb-5">
                    <input 
                    type="text" placeholder="Enter Your Task" value={task} onChange={getInput}
                    className="flex-1 p-2 rounded-md border border-gray-300  focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                    <button 
                    className="px-5 py-2 bg-green-500 text-white rounded-md hover:bg-green-400 transition duration-300"
                    onClick={getData}> Add </button>
                </div>
            

            {list.map((element, index)=>{    //index wise print like loop 
                return(
                    <div>
                        <div className="flex bg-gray-100 px-4 py-2 rounded-md mb-3">
                            <p className="flex-1 break-words pr-4">{index + 1}. {element}</p>
                            <i onClick={()=>deleteTask(index)} 
                               className="fa-solid fa-trash text-red-500  cursor-pointer hover:text-red-700 hover:scale-110 transition duration-200"></i>
                          
                        </div>
                    </div>

                )
            })}
            </div>
        </div>
    );
};

export default Todos;