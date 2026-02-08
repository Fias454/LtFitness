import FooterComp from "../FooterComp/FooterComp";
import { BenefitsComp } from "./BodyComp/BenefitsComp";
import { PricingComp } from "./BodyComp/PricingComp";
import { RatingsComp } from "./BodyComp/RatingsComp";
import { HeaderComp } from "./HeaderComp/HeaderComp";

const MainPage = ()=>{
    return(
        <>
            <HeaderComp/>
            <main>
                
                <BenefitsComp/>
               
                <RatingsComp/>
                <PricingComp/>
            </main>
            <FooterComp/>
        </>
    )
}
export default MainPage;