interface RatingsBoxData{
    image:string,
    atlImage:string,
    name:string,
    description:string
}
export const RatingsBoxComp = ({image,atlImage,name,description}:RatingsBoxData)=>{
    return(
        <>
            <div className="w-full h-fit   bg-[#222121] rounded-md p-4">
                <div className="flex gap-3  h-10 flex-nowrap">
                    <img className="rounded-[50%]" src={image} alt={atlImage}></img>
                    <div className="flex items-center">
                        <p>{name}</p>
                    </div>
                </div>
                <div>
                    <p className="text-md">"{description}"</p>
                </div>
            </div>
        </>
    )
}