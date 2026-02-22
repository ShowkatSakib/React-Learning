import { createContext, useState } from "react";


//step1: create the context
export const UserContext = createContext();


//step2: warp all children inside the provider
export const UserProvider = ({children}) =>{

    //step3: pass value
    const [user, setUser] = useState({name:"Sakib"})

    return(
        <UserContext.Provider value={{user, setUser}}>
            {children}
        </UserContext.Provider>
    );
};
export default UserProvider;








