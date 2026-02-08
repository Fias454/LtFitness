const githubLink = "https://github.com/Fias454";
const FooterComp = ()=>{
    return(
        <>
            <footer className="w-full bg-black text-white items-center grid  h-20  ">
                <p className="text-center">Made by fias454 </p>
                <a className="text-center hover:text-blue-700" href={githubLink}>My github profile</a>
            </footer>
        </>
    )
}
export default FooterComp;