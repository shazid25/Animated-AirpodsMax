// import React, { useEffect, useState } from "react";
// import Navbar from "./Navbar"
// import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
// import { FaMessage } from "react-icons/fa6";
// import { HeadphoneData } from "../data/MockData";
// import { motion, AnimatePresence, easeInOut } from "framer-motion";
// import { SlideRight } from "../utility/animation";

// const Hero = () => {
//   const [activeData, setActiveData] = useState(HeadphoneData[0]);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) => (prevIndex + 1) % HeadphoneData.length);
//     }, 2500); //Changes the headphone
//     return () => clearInterval(interval);
//   }, [currentIndex]);

//   useEffect(() => {
//     setActiveData(HeadphoneData[currentIndex]);
//   }, [currentIndex]);

//   return <motion.section
//     initial={{
//       backgroundImage: `radial-gradient(circle, ${activeData.bgColor} 0%, ${activeData.bgColor} 0%)`,
//     }}
//     animate={{
//       backgroundImage: `radial-gradient(circle, ${activeData.bgColor}aa 0%, ${activeData.bgColor} 70%)`,
//     }}
//     transition={{ duration: 0.8 }}
//     className="text-white"
//   >

//     <Navbar></Navbar>
//     <div className="container grid grid-cols-1 md:grid-cols-2 h-screen md:h-[700px] relative ">
//       {/*headphon info*/}

//       <div className="flex flex-col justify-center py-14 md:py-0 xl:max-w-[500px] md:order-1">
//         <div className="space-y-5 md:space-y-7 text-center md:text-left">

//           <AnimatePresence mode="wait">
//             <motion.h1
//               key={activeData.id}
//               variants={SlideRight(0.3)}
//               initial="hidden"
//               animate="show"
//               exit="exit"
//               className="text-3xl lg:text-4xl xl:text-5xl font-bold">
//               {activeData.title}
//             </motion.h1>
//           </AnimatePresence>


//           <AnimatePresence mode="wait">
//             <motion.p
//               key={activeData.id}
//               variants={SlideRight(0.3)}
//               initial="hidden"
//               animate="show"
//               exit="exit"
//               className="text-sm leading-loose text-white/80">
//               {activeData.subtitle}
//             </motion.p>
//           </AnimatePresence>


//           <AnimatePresence mode="wait">
//             <motion.p
//               key={activeData.id}
//               variants={SlideRight(0.3)}
//               initial="hidden"
//               animate="show"
//               exit="exit"
//               className="text-3xl lg:text-4xl xl:text-5xl font-bold">
//               {activeData.price}
//             </motion.p>
//           </AnimatePresence>




//           {/* Social Icon  */}

//           <div className="flex items-center justify-center md:justify-start gap-4 text-3xl">
//             <FaFacebook className="cursor-pointer border rounded-full p-0[6px]"></FaFacebook >
//             <FaInstagram className="cursor-pointer border rounded-full p-0[6px]"></FaInstagram>
//             <FaTwitter className="cursor-pointer border rounded-full p-0[6px]"></FaTwitter>
//           </div>

//         </div>
//       </div>



//       {/*headphone img*/}
//       <div className="flex flex-col items-center justify-center order-1 md:order-2 relative">

//         <AnimatePresence mode="wait">
//           <motion.img

//             key={activeData.id}
//             inherit={{ opacity: 0, x: 100 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.4, ease: easeInOut, delay: 0 }}
//             exit={{ opacity: 0, x: -100 }}
//             src={activeData.image}
//             alt=""
//             className="w-[300px] md:w-[400px] xl:w-[500px] relative z-10"
//           />


//         </AnimatePresence>

//         <AnimatePresence mode="wait">

//           <motion.div
//             key={activeData.id}
//             inherit={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.4, ease: easeInOut, delay: 0 }}
//             exit={{ opacity: 0 }}
//             className="text-[300px] absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 font-poppins text-white/5 font-extrabold">{activeData.modal}</motion.div>

//         </AnimatePresence>
//       </div>
//       {/* chat icon section */}
//       <div className="absolute bottom-10 right-10 z-[999]">
//         <FaMessage className="text-2xl cursor-pointer"></FaMessage>
//       </div>
//     </div>
//   </motion.section>
// };

// export default Hero;






import React, { useEffect, useState } from "react";
import Navbar from "./Navbar"
import { FaFacebook, FaInstagram, FaTwitter, FaShoppingCart, FaPlay } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";
import { HeadphoneData } from "../data/MockData";
import { motion, AnimatePresence } from "framer-motion";

const Hero = () => {
  const [activeData, setActiveData] = useState(HeadphoneData[0]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isHovered) {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % HeadphoneData.length);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [currentIndex, isHovered]);

  useEffect(() => {
    setActiveData(HeadphoneData[currentIndex]);
  }, [currentIndex]);

  // Enhanced animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const textVariants = {
    hidden: { 
      opacity: 0, 
      x: -50,
      filter: "blur(10px)"
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
        duration: 0.8
      }
    },
    exit: {
      opacity: 0,
      x: -100,
      filter: "blur(10px)",
      transition: {
        duration: 0.5
      }
    }
  };

  const priceVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 10,
        delay: 0.6
      }
    },
    exit: {
      scale: 0,
      opacity: 0,
      transition: { duration: 0.3 }
    }
  };

  const imageVariants = {
    hidden: { 
      opacity: 0, 
      x: 100,
      rotate: -5,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      x: 0,
      rotate: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15,
        duration: 1
      }
    },
    exit: {
      opacity: 0,
      x: -100,
      rotate: 5,
      scale: 0.8,
      transition: {
        duration: 0.6
      }
    },
    hover: {
      y: -10,
      rotate: 2,
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const backgroundVariants = {
    initial: {
      backgroundImage: `radial-gradient(circle, ${activeData.bgColor} 0%, ${activeData.bgColor} 0%)`,
    },
    animate: {
      backgroundImage: `radial-gradient(circle, ${activeData.bgColor}aa 0%, ${activeData.bgColor} 70%)`,
      transition: {
        duration: 1.2,
        ease: "easeInOut"
      }
    }
  };

  const floatingAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const socialIconVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: 0.8 + i * 0.1,
        type: "spring",
        stiffness: 300,
        damping: 10
      }
    }),
    hover: {
      scale: 1.2,
      color: activeData.bgColor,
      backgroundColor: "white",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  return (
    <motion.section
      variants={backgroundVariants}
      initial="initial"
      animate="animate"
      className="text-white relative overflow-hidden"
    >
      {/* Animated background elements */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        animate={{
          background: [
            `radial-gradient(circle at 20% 80%, ${activeData.bgColor} 0%, transparent 50%)`,
            `radial-gradient(circle at 80% 20%, ${activeData.bgColor} 0%, transparent 50%)`,
            `radial-gradient(circle at 20% 80%, ${activeData.bgColor} 0%, transparent 50%)`,
          ]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      <Navbar />
      
      <div className="container grid grid-cols-1 md:grid-cols-2 h-screen md:h-[700px] relative z-10">
        {/* Headphone info */}
        <motion.div 
          className="flex flex-col justify-center py-14 md:py-0 xl:max-w-[500px] md:order-1"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="space-y-5 md:space-y-7 text-center md:text-left">
            <AnimatePresence mode="wait">
              <motion.h1
                key={activeData.id}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent"
              >
                {activeData.title}
              </motion.h1>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeData.id}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="text-sm leading-loose text-white/80"
              >
                {activeData.subtitle}
              </motion.p>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeData.id}
                variants={priceVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex items-center gap-4 justify-center md:justify-start"
              >
                <span className="text-3xl lg:text-4xl xl:text-5xl font-bold">
                  {activeData.price}
                </span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                >
                  <FaShoppingCart />
                  Add to Cart
                </motion.button>
              </motion.div>
            </AnimatePresence>

            {/* Social Icons */}
            <motion.div className="flex items-center justify-center md:justify-start gap-4 text-2xl">
              {[FaFacebook, FaInstagram, FaTwitter].map((Icon, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  variants={socialIconVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  className="cursor-pointer border-2 border-white/30 rounded-full p-2 backdrop-blur-sm"
                >
                  <Icon />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Headphone image */}
        <div className="flex flex-col items-center justify-center order-1 md:order-2 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeData.id}
              variants={imageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              whileHover="hover"
              onHoverStart={() => setIsHovered(true)}
              onHoverEnd={() => setIsHovered(false)}
              className="relative z-20 cursor-pointer"
            >
              <motion.img
                src={activeData.image}
                alt=""
                className="w-[300px] md:w-[400px] xl:w-[500px] relative z-10 drop-shadow-2xl"
                animate={floatingAnimation}
              />
              
              {/* Glow effect */}
              <motion.div 
                className="absolute inset-0 bg-current blur-3xl opacity-20 z-0"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.3, 0.2],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeData.id}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ 
                duration: 0.8,
                delay: 0.4
              }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-[300px] absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 font-poppins text-white/5 font-extrabold select-none"
            >
              {activeData.modal}
            </motion.div>
          </AnimatePresence>

          {/* Product indicator dots */}
          <motion.div 
            className="flex gap-3 mt-8 z-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            {HeadphoneData.map((_, index) => (
              <motion.button
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === currentIndex ? 'bg-white' : 'bg-white/30'
                }`}
                whileHover={{ scale: 1.2 }}
                onClick={() => setCurrentIndex(index)}
                animate={{
                  scale: index === currentIndex ? [1, 1.2, 1] : 1
                }}
                transition={{
                  duration: 2,
                  repeat: index === currentIndex ? Infinity : 0
                }}
              />
            ))}
          </motion.div>
        </div>

        {/* Chat icon */}
        <motion.div 
          className="absolute bottom-10 right-10 z-[999]"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(255,255,255,0.7)",
                "0 0 0 20px rgba(255,255,255,0)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1
            }}
            className="bg-white text-black p-4 rounded-full cursor-pointer shadow-2xl"
          >
            <FaMessage className="text-2xl" />
          </motion.div>
        </motion.div>

        {/* Next/Prev buttons */}
        <motion.button
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm rounded-full p-3 z-20"
          whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.3)" }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCurrentIndex((currentIndex - 1 + HeadphoneData.length) % HeadphoneData.length)}
        >
          <FaPlay className="rotate-180" />
        </motion.button>
        
        <motion.button
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm rounded-full p-3 z-20"
          whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.3)" }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCurrentIndex((currentIndex + 1) % HeadphoneData.length)}
        >
          <FaPlay />
        </motion.button>
      </div>
    </motion.section>
  );
};

export default Hero;