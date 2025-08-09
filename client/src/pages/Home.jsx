import { motion } from "framer-motion"
import { useState, useEffect } from 'react'
import { useNavigate } from "react-router";
import { useAuth } from "../store/auth"

export function Home() {

    const navigate = useNavigate();
    const {URL, isLoggedIn} = useAuth();

    const bottomAnimation = {
        initial: { y: '30%', opacity: 0 },
        animate: { y: 0, opacity: 1 },
        transition: { duration: 1, delay: 0.8 },
    }


    return <section className="home">
        <div className="home-hero">
            <motion.div className="home-hero-text" {...bottomAnimation}>
                <h1>Train Smarter, Interview Better</h1>
                <p>Talk. Get Feedback. Improve. Repeat.</p>
            </motion.div>
        </div>
        <div>
            <center><button onClick={() => navigate('/prepform')}>Start Mock</button></center>
        </div>
        <div className="home-body">
            
        </div>
    </section>
}