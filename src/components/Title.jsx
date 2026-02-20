import {motion} from "framer-motion"

export default function Title({ title, subtitle, description }) {
    return (
        <motion.div 
         initial={{ opacity: 0, y: -50 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, amount: 0.5 }} 
         transition={{ 
           duration: 1.2, 
           ease: "easeOut", 
           delay: 0.2 
         }}
        className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold mb-2">
                {title} <span className="underline underline-offset-4 decoration-1 font-light">{subtitle}</span>
            </h2>
            <p className="max-w-80 text-gray-500 mx-auto">
                {description}
            </p>
        </motion.div>
    )
}