"use client"
import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";

const UserContext = createContext();

export const UserProvider = ({children}) => {
  const { data: session, status } = useSession();
  const [profile, setProfile] = useState(null);
  const user = profile?.user;
  useEffect(()=> {
    if(status === "authenticated") {
      fetch("/api/profile")
      .then(res => res.json())
      .then(data => setProfile(data))
      .catch(err => console.log(err));
    }
  }, [status]);
  
  return (
    <UserContext.Provider value={{session, status, profile, user}}>
      {children}
    </UserContext.Provider>
    )
}

export const useUser = () => useContext(UserContext);