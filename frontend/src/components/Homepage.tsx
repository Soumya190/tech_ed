import React from "react";
import Navbar from './Navbar';
import { motion } from "framer-motion";

const Homepage = () => {


    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {

                staggerChildren: 0.2,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 40,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 15,
                stiffness: 80,
            }
        },
    } as const;


    return (
        <>
            <div>
                <Navbar />

                <div className="flex font-poppins justify-center items-center bg-sky-100 min-h-[90vh] px-12 overflow-hidden w-full">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-col lg:flex-row gap-12 justify-center items-center max-w-7xl"
                    >


                        <div className="grid gap-7 flex-1 p-4">
                            <motion.h1
                                variants={itemVariants}
                                className="text-6xl font-semibold leading-tight text-slate-900"
                            >
                                LEARN <br /> WITHOUT <br /> LIMITS.
                            </motion.h1>

                            <motion.h3
                                variants={itemVariants}
                                className="text-5xl font-semibold text-sky-600"
                            >
                                ANYTIME. <br /> ANYWHERE.
                            </motion.h3>

                            <motion.p
                                variants={itemVariants}
                                className="text-2xl text-slate-600"
                            >
                                Explore expert-led courses across technology, business, and <br className="hidden md:block" />
                                creative fields to advance your skills & career.
                            </motion.p>


                            <motion.div variants={itemVariants}>
                                <motion.button
                                    whileHover={{
                                        scale: 1.05,
                                        backgroundColor: "#fff",
                                        color: "#0284c7" // sky-600
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-6 py-3 border-2 border-transparent bg-sky-500 text-white w-48 rounded-md font-semibold transition-colors duration-300 shadow-lg hover:border-sky-500"
                                >
                                    Explore Courses
                                </motion.button>
                            </motion.div>
                        </div>


                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                            className="flex-1 flex justify-center mt-10 lg:mt-0"
                        >

                            <motion.img
                                src="/freepik__adjust__29993.jpeg"
                                alt="online studying"
                                className="rounded-2xl shadow-2xl w-full h-auto max-w-[480px]"
                                animate={{ y: [0, -18, 0] }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            />
                        </motion.div>

                    </motion.div>
                </div>
            </div>
        </>
    )
}

export default Homepage;