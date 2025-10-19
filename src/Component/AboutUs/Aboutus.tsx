function Aboutus()
{
    return(
        <div className="w-full h-screen flex flex-col">
            <section className="justify-start w-full pt-14 text-center rounded-lg items-center flex flex-[0.8] flex-col bg-cover bg-no-repeat" style={{ backgroundImage:"linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/src/Picture/BannerE.jpg')",}}>
            <h2 className="text-white text-4xl font-bold border-blue-700"><u>About Us</u></h2>
            <p className="text-white font-semibold">Welcome<span className="text-semibold text-blue-800">MyShop</span>  your one-stop online shopping platform built to make life easier. 
          Explore electronics, fashion, and home essentials — all in one place.
          <br /><br /> This project is created by <span className="font-semibold">Subhradip Ghosh</span>   as part of a learning journey in full-stack development. It showcases 
          skills in <span className="font-semibold text-blue-700"> React, Tailwind CSS, and JavaScript</span>  focusing on responsive design and user-friendly interfaces.</p>
            </section>
           
            <section className=" h-[202px] flex flex-[0.2] flex-col items-center justify-around " style={{ backgroundImage:"linear-gradient(to right, #371d4eff, #345b99ff)",}}>
                <h2 className=" font-bold text-3xl  text-white"><u className="">Contact Us</u></h2>
                <div className=" w-[400px] h-[80px] mt-12 flex justify-center gap-8 items-center">
                <a href="tel:+917547972652" target="_blank" className="relative group">
                    <img src="/src/Picture/telephone-call.png " className="w-8 h-8 hover:scale-110 transition-transform duration-250" alt="Phone"/>
                <span className=" absolute left-1/2 -translate-x-1/2 mt-1 opacity-0 -b-6 px-1 text-xs bg-gray-600 rounded text-white  group-hover:opacity-100 transition-opacity ">Phone</span></a>
                <a href="mailto:subhrasv@gmail.com" className="relative group">
                    <img src="/src/Picture/gmail.png" className="w-8 h-8 hover:scale-110 transition-transform duration-250" alt="Gmail"/>
                    <span className=" absolute left-1/2 -translate-x-1/2 mt-1 opacity-0 px-1 text-xs bg-gray-600 rounded text-white group-hover:opacity-100 transition-opacity">Email</span>
                    </a>
                <a href="https://wa.me/917547972652" target="_blank" className="relative group">
                <img src="/src/Picture/whatsapp.png" alt="WhatsApp" className="w-8 h-8 hover:scale-110 transition-transform duration-250"/>
                <span className=" absolute left-1/2 -translate-x-1/2 mt-1 opacity-0 px-1 text-xs bg-gray-600 rounded text-white group-hover:opacity-100 transition-opacity">WhatsApp</span></a>
                <a href="https://www.facebook.com/subhradip.ghosh.5872" className="relative group"target="_blank">
                <img src="/src/Picture/facebook.png" alt="Facebook" className="w-8 h-8 hover:scale-110 transition-transform duration-250"/> 
                <span className=" absolute left-1/2 -translate-x-1/2 mt-1 opacity-0 px-1 text-xs bg-gray-600 rounded text-white group-hover:opacity-100 transition-opacity">Facebook</span></a>
                <a href="https://www.linkedin.com/in/babul2000" target="_blank" className="relative group">
                <img src="/src/Picture/linkedin.png" alt="Linkedin"className="w-8 h-8 hover:scale-110 transition-transform duration-250" />
                <span className=" absolute left-1/2 -translate-x-1/2 mt-1 opacity-0 px-1 text-xs bg-gray-600 rounded text-white group-hover:opacity-100 transition-opacity">Linkedin</span></a>
                </div>
            </section>
        </div>
    )
}
export default Aboutus;