import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeProvider'; // adjust path


const ChildC = () => {
    //step4: consume the value in the specific consumer/chlid
    const {theme, setTheme} = useContext(ThemeContext);     //using destructure to find data

    const handleClick=()=>{
        if(theme==="light")
            setTheme("dark")
        else
            setTheme("light")
    }

    return (
        <div>
            <button onClick={handleClick}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg transition duration-300 hover:bg-blue-700 hover:scale-105"> 
                Change me
            </button>
        </div>
    );
};

export default ChildC;