import { PricingBoxComp } from "./PricingBox/PricingBoxComp"

const teirOne:string[]=[
    "Access to all of the machines",
    "12/5 access to the gym",
    "Another something",
]
const teirThree:string[]=[
    "Access to all of the machines",
    "24/6 access to the gym",
    "Free food",
    "Personal trainer"
]
const teirTwo:string[]=[
    "Access to all of the machines",
    "24/7 access to the gym",
    "Free food",
    "Personal trainer",
    "Access to the sauna and powerlifting section"
]
export const PricingComp = ()=>{
    return(
        <>
            <div>
                <p className="text-2xl p-2 text-white font-bold">Explore our aforable prices:</p>
            </div>
            <section className="h-fit w-full grid-cols-1 lg:grid-cols-3 lg:bg-[#464646] sm:bg-black md:grid-cols-1 md:grid md:justify-items-center md:bg-gradient-to-b from-[#464646] to-black gap-3 p-3  text-white grid ">
                <div className="h-[500px] gap-3 mt-10 sm:w-full md:w-1/2 p-2 lg:w-full bg-[#444] rounded-md">
                    <PricingBoxComp tierName="Teir one" title="titlePlaceHolder" description="$499/Month" beneiftes={teirOne}/>
                </div>
                <div className="h-[500px] mt-4 p-2 md:w-1/2 lg:w-full bg-[#353434]">
                    <PricingBoxComp tierName="tier three" title="titlePlaceHolder" description="$5999/Month" beneiftes={teirTwo}/>

                </div>
                <div className="h-[500px] mt-10 p-2 md:w-1/2 lg:w-full bg-[#222121]">
                    <PricingBoxComp tierName="teir two" title="titlePlaceHolder" description="$1999/Month" beneiftes={teirThree}/>
                </div>
            </section>
        </>
    )
}
