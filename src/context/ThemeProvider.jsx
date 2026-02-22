import { createContext, useState } from "react";


//step1: create the context
const ThemeContext = createContext();


//step2: warp all children inside the provider
export const ThemeProvider = ({children}) =>{

    //step3: pass value
    const [theme, setTheme] = useState("light")

    return(
        <ThemeContext.Provider value={{theme, setTheme}}>
            <div className="min-h-screen flex justify-center items-center">
            <div
        className={`
          h-[400px] 
          w-[400px]
          border-2 border-black 
          flex flex-col 
          justify-center 
          items-center
          ${theme === "light" ? "bg-yellow-100" : "bg-black text-white"}
        `}
      >
            {children}
            </div>
            </div>
        </ThemeContext.Provider>
    );
};
export default ThemeProvider;   //default export

export {ThemeContext}   //named export









