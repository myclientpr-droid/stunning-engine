import SignIn from "@/components/auth/sign-in";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function SignInPage() {
  const session = await auth();
  if(session?.user) {
    redirect("/");
  }
  
  return <div className="py-12 flex items-center justify-center sm:mt-[3.3rem] sm:py-5 bg-gradient-to-br from-gray-50 to-gray-200">
    <SignIn />
  </div>
}