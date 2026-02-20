import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { motion } from "framer-motion"


export default function TestimonialsCard({image,name,job,star,description,index}) {
    return (
        <motion.div 
        initial={{opacity:0,x:-50}}
        whileInView={{opacity:1,x:0}}
        transition={{duration:0.8, delay:index * 0.5+0.5}}
        viewport={{once:true}}
        className="flex flex-col items-center justify-center gap-3 w-[350px] rounded-sm shadow-lg border border-gray-200 p-6">
            <img src={image} alt="person" loading="lazy"/>
            <p className='text-xl font-bold'>{name}</p>
            <p className='text-gray-500'>{job}</p>
            <div className="flex gap-1">
              {[...Array(star)].map((_, index) => (
                <FontAwesomeIcon 
                  key={index} 
                  icon={faStar} 
                  style={{ color: "rgb(255, 212, 59)" }} 
                />
              ))}
            </div>

            <p className="text-center p-2 text-gray-500">{description}</p>
        </motion.div>
    )
}