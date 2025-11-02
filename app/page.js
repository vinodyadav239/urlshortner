import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <main className="bg-purple-50 min-h-screen">
     <section className="grid grid-cols-2 h-[50vh]">
      <div className=" flex flex-col gap-4 items-center justify-left">
      <p className="text-3xl font-bold text-black">
        The best URL shortner in the Market
      </p>
      <p className="text-2xl font-bold text-black">
        We are the most straightforward URL shortner
      </p>
       <div className='flex gap-3'>
          <Link href="/shorten"><button className='bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white'>Try Now</button></Link>  
           <Link href="/github"><button className='bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white'>Github</button></Link> 
        </div>
      </div>
      
      <div className="flex justify-start relative">
        <Image className="mix-blend-darken" alt="an image of a vector" src={"/vector.jpg" } fill={true}/>
        
      </div>
      

    </section>
    </main>
  );
}
