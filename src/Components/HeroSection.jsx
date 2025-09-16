import { motion } from "framer-motion";
import Spline from '@splinetool/react-spline';

const hero = () => {
  return (
    <section className="h-screen bg-gradient-to-b from-violet-900 to-black flex xl:flex-row flex-col-reverse items-center justify-between px-10 lg:px-24 relative overflow-hidden" >

      {/* Left Side */}
      <div className="z-40 xl:mb-0 mb-[20%]">
        <motion.h1
        initial={{ opacity:0, y:80 }}
        animate={{ opacity:1, y:0 }}
        transition={{ delay: 1.3, duration: 1.5, type: 'spring', stiffness: 40, damping: 25 }}
        className="text-4xl md:text-5xl lg:text-6xl font-bold z-10 mb-6">Building Fast <br /> Reliable Results</motion.h1>
        <motion.p
        initial={{ opacity:0, y:80 }}
        animate={{ opacity:1, y:0 }}
        transition={{ delay: 1.8, duration: 1.5, type: 'spring', stiffness: 40, damping: 25 }}
        className="text-xl md:text-1xl lg:text-2xl text-purple-200 max-w-2xl">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla nam repudiandae aliquid labore quo excepturi saepe praesentium voluptatum, sequi libero quae, quis aut culpa adipisci alias asperiores! Illum, beatae placeat!</motion.p>
        </div>
        {/* Right Side */}
        {/* <Spline className="absolute xl:right-[-28%] right-0 top-[-5%] lg:top-0" scene="https://prod.spline.design/iKzDpwk60H77zEmq/scene.splinecode" /> */}



    </section>
  )
}

export default hero