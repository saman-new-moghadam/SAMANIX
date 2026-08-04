'use client'; 

import Swiper from "./Swiper";
import "./Carousel.css"
import { Movie } from "@/types/types";

const Carousel = ({data, title}: {data: Movie[], title ?: string}) => {    
    return ( 
        <div className="w-full trailer-carousel">
            <h1 className="text-2xl font-bold">{title}</h1>
            <Swiper data={data || []} />
        </div>
     );
}
 
export default Carousel;