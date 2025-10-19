
import { FaShopware } from "react-icons/fa";
function Logo()
{
  
   function handleclick()
   {
        window.location.reload();
   }
    return(
        <>
       <button type="button" onClick={handleclick}><FaShopware size={30} className="flex items-center ml-6 w-[20px] h-[20px] text-white"/>
             <span className="text-xl font-semibold tracking-wide text-white ml-2">MyShop</span></button> 
        </>
    )
}
export default Logo;