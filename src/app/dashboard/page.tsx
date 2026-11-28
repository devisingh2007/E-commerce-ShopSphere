import { redirect } from "next/navigation";

export default async function DashboardPage() {
    const isLoggedIn=false;

    if(!isLoggedIn)
    {
        redirect("/login");
    }
    return <div className=" p-8">Dashboard Page</div>;
    
}