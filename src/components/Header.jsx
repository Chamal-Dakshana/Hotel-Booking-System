import React from 'react'
import {assets,cities} from '../assets/assets'


const Header = () =>{
    return(
        <div className='flex flex-col items-start justify-center px-6 md:px-16 
        lg:px-24 xl:px-32 text-white bg-[url("/src/assets/wallpaper/hotel.jpg")] bg-no-repeat 
        bg-cover bg-center h-screen'> 
        <p className='bg-[#000000]/60 px-3.5 py-1 rounded-full mt-20'>Discover comfortable stays at the 
        perfect destinations.</p>
        <h1 className='bg-[#6495ED]/20 px-3.5 py-1 rounded-full font-playfair text-[#FFFFFF] text-2xl md:text-5xl md:text-[40px] md:leading-[40px]
        font-bold md:font-extrabold max-w-xl mt-4'>Discover Your Perfect Stay with Amazing World.</h1>
        <p className='bg-[#000000]/40 px-3.5 py-1 rounded-full font-playfair text-[#FFFFFF] text-2xl md:text-5xl md:text-[20px] font-bold'>
        Experience comfort, luxury, and unforgettable moments as you find and book the perfect hotel for your next journey.</p>

         <form className='bg-white text-gray-500 rounded-lg px-6 py-4  flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto mt-4'>

            <div>
                <div className='flex items-center gap-2'>
                    <img src={assets.calender} alt="" className='h-5'/>
                    <label htmlFor="destinationInput">Destination</label>
                </div>
                <input list='destinations' id="destinationInput" type="text" className=" rounded border
                 border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" 
                 placeholder="Type here" required />
                 <datalist id='destinations'>
                    {cities.map((city, index) => (
                    <option value={city} key={index}/>
                     ))}
                </datalist>
            </div>

            <div>
                <div className='flex items-center gap-2'>
                    <img src={assets.calender} alt="" className='h-5'/>
                    <label htmlFor="checkIn">Check in</label>
                </div>
                <input id="checkIn" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
            </div>

            <div>
                <div className='flex items-center gap-2'>
                    <img src={assets.calender} alt="" className='h-5'/>
                    <label htmlFor="checkOut">Check out</label>
                </div>
                <input id="checkOut" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
            </div>

            <div className='flex md:flex-col max-md:gap-2 max-md:items-center'>
                <label htmlFor="guests">Guests</label>
                <input min={1} max={4} id="guests" type="number" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16" placeholder="0" />
            </div>

            <button className='flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1' >
                <img src={assets.search} alt="" className='h-5'/>
                <span>Search</span>
            </button>
        </form>
        </div>
    )
}

export default Header