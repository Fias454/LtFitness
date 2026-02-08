interface PricingBoxData{
    tierName:string,
    title:string,
    description:string,
    beneiftes:string[]    
}
export const PricingBoxComp = ({tierName, title, description, beneiftes}:PricingBoxData)=>{
    return(
        <>
            <div className="">
                        <p className="text-center text-3xl font-semibold">{tierName}</p>
                    </div>
                    <div className="p-2">
                        <p className="text-center text-sm ">{title}</p>
                    </div>
                    <div className="">
                        <p className="text-center text-3xl font-semibold">{description}</p>
                    </div>
                    <div className="p-2 text-center grid gap-3">
                        <p className="text-2xl">What do you get with this teir?</p>
                        {beneiftes.map((index,key)=>(
                            <p key={key}>{index}</p>
                        ))}
                    </div>
        </>
    )
}