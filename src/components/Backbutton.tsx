"use Client";

import { useRouter } from "next/navigation";

export function NackButton()
{
    const router=useRouter();
    return (
        <button 
        onClick={()=>router.back()} className="px-4 py-2 bg-slate-200 text-slate-800 rounded hover:bg-slate-400 transition">
            &larr; Back to previous page
        </button>
    )
}