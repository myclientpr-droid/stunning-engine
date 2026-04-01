"use client"
import UserProfile from "@/components/auth/UserProfile";
import { useUser } from "@/contexts/UserContext";

export default function UserProfileLayout({ children }) {
  const { session, status, user } = useUser();
  
  return <div>
    <UserProfile session={session} status={status} user={user}/>
    {children}
  </div>
}