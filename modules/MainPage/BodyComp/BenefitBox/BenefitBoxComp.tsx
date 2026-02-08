interface BenefitBoxData{
    icon:string,
    altIcon:string,
    title:string,
    description:string,
}
export const BenefitBoxComp = ({icon,altIcon, title, description}:BenefitBoxData)=>{
    return(
        <>
        <div className="bg-[#222121] flex p-3 flex-wrap h-full w-full rounded-md">
                    <div className="basis-1/3 p-2 flex flex-nowrap items-center justify-center ">
                        <img className="" src={icon} alt={altIcon}></img>
                    </div>
                    <div className="basis-2/3 p-2 text-white">
                        <p className="text-xl font-semibold text-center">{title}</p>
                        <p>{description}</p>
                    </div>
                </div>
        </>
    )
}