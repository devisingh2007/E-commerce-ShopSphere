import { Suspense } from "react";

interface ShopCatchAllProps{
    params:Promise<{slug:string[]}>;
}
export default async function ShopCatchAllPage({params}:ShopCatchAllProps) {

return(
     <div className="p-8">
         <h1 className="text-2xl font-bold">Shop Hierarchy</h1>
      <p className="mt-2 text-slate-600">Active Path Segments:</p>
       <Suspense fallback={<div className="mt-4 text-sm text-slate-500">Loading filters...</div>}>
       <ShopCatchAlldetails params={params}/></Suspense>

    </div>
)

}
async function ShopCatchAlldetails({params}:ShopCatchAllProps) {
    const {slug}=await params;
    console.log(slug)

    return (
       
     
      <ul className="list-disc ml-6 mt-2 space-y-1">
       {slug.map((segment,index)=>(
        <li key={index} className="capitalize font-medium">{segment}</li>
       ))}
      </ul>
    
    )
    
}