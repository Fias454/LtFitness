import { RatingsBoxComp } from "./RatingsBox/RatingsBoxComp"
const ratingOneData = {
    image:"https://randomuser.me/api/portraits/women/32.jpg",
    name:"jane doe II",
    description:"Further more, with an LT teir two fitness subscription i could finally get a workout done"
}
const ratingTwoData = {
    image:"https://randomuser.me/api/portraits/women/34.jpg",
    name:"jane doe III",
    description:"I really loved the experience of lifting weights in that place"
}
const ratingThreeData = {
    image:"https://randomuser.me/api/portraits/men/30.jpg",
    name:"joe doe IV",
    description:"I struggled with building muscle due to machines but when i stumbled onto LT fintess i really had hope that those machines are the ones to eh whatever"
}
const ratingFourData = {
    image:"https://randomuser.me/api/portraits/women/40.jpg",
    name:"jane doe I",
    description:"Further more, with an LT teir two fitness subscription i could finally get a workout done"
}
export const RatingsComp = ()=>{
    return(
        <>
            <div>
                <p className="text-2xl p-2 text-white font-bold">Ratings do really shows that our gym is the best:</p>
            </div>
            <section className="h-fit w-full grid text-white p-2 grid-cols-1 lg:grid-cols-4  gap-4">
                    
                    <RatingsBoxComp image={ratingOneData.image} atlImage={ratingOneData.name} name={ratingOneData.name} description={ratingOneData.description}/>
                    <RatingsBoxComp image={ratingTwoData.image} atlImage={ratingTwoData.name} name={ratingTwoData.name}  description={ratingTwoData.description}/>
                    <RatingsBoxComp image={ratingThreeData.image} atlImage={ratingThreeData.name} name={ratingThreeData.name}  description={ratingThreeData.description}/>
                    <RatingsBoxComp image={ratingFourData.image} atlImage={ratingFourData.name} name={ratingFourData.name}  description={ratingFourData.description}/>
            </section>
        </>
    )
}