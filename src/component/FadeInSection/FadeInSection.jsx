import React from 'react'
import { useEffect, useState } from 'react'
import { useRef } from 'react'
import '../../styles/FadeInSection/FadeInSection.css'
const FadeInSection = ({ children }) => {
    const ref = useRef(null)
    const [isVisible, setisVisible] = useState(false)
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setisVisible(entry.isIntersecting); 
            },
            { threshold: 0.5 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => {
            if (ref.current) observer.unobserve(ref.current);
        };

    }, [])

    return (
        <div ref={ref} className={`fade-in-section  ${isVisible ? 'is-visible' : ''}`}>
            {children}
        </div>
    )
}

export default FadeInSection