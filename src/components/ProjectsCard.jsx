import { motion } from "framer-motion"

export default function ProjectsCard({ image, title, price, location,index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 , delay: index * 0.3+ 0.5 }}
            viewport={{ once: true }}
            className="max-w-[300px] relative group mb-10">
            <img src={image} alt={title} loading="lazy" className="w-full h-auto" />
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-8 bg-white w-3/4 shadow-lg p-2">
                <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
                <p className="text-gray-500 text-sm mt-1">
                {price} <span className="mx-1">|</span> {location}
              </p>
            </div>
        </motion.div>
    )
}
