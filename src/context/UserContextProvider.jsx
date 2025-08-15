import { useState } from "react";
import userContext from "./userContext";
const UserContextProvider=({children})=>{
    const [user,setuser]=useState(null);
    console.log("User Data",user);
    return(
        <userContext.Provider value={{user,setuser}}>
        {children}
        </userContext.Provider>
    )
}

export default UserContextProvider;