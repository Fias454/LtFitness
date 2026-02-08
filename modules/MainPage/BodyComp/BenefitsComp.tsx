import { BenefitBoxComp } from "./BenefitBox/BenefitBoxComp"
import dumbbell from "/src/assets/gym.svg"
import manLifting from "/src/assets/dumbbell-weightlifting.svg"
export const BenefitsComp = ()=>{
    return(
        <>
            <section className="w-full h-fit p-3 grid gap-3 lg:grid-cols-3">
                <BenefitBoxComp icon={dumbbell} altIcon="dumbbell" title="Machines" description="Access our high quilty machines to your liking"/>
                <BenefitBoxComp icon={manLifting} altIcon="dumbbell" title="Freedom" description="Freedom and access to all the gym sections "/>
                <BenefitBoxComp icon={dumbbell} altIcon="dumbbell" title="Machines" description="Access our high quilty machines to your liking"/>
            </section>  
        </>
    )
}