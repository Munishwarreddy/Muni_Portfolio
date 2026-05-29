import { motion } from 'framer-motion'

const directionVariants = {
    up: { hidden: { opacity: 0, y: 80, rotateX: 8 }, visible: { opacity: 1, y: 0, rotateX: 0 } },
    down: { hidden: { opacity: 0, y: -80, rotateX: -8 }, visible: { opacity: 1, y: 0, rotateX: 0 } },
    left: { hidden: { opacity: 0, x: -80 }, visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: 80 }, visible: { opacity: 1, x: 0 } },
    scale: { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } },
}

export default function ScrollReveal({
    children,
    direction = 'up',
    delay = 0,
    duration = 0.8,
    className = '',
    once = true,
}) {
    const variants = directionVariants[direction] || directionVariants.up

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once, amount: 0.1, margin: '-50px' }}
            variants={variants}
            transition={{
                duration,
                delay,
                ease: [0.4, 0, 0.2, 1],
            }}
            className={className}
            style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
        >
            {children}
        </motion.div>
    )
}

export function StaggerContainer({ children, className = '', staggerDelay = 0.1 }) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: staggerDelay,
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

export function StaggerItem({ children, className = '' }) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 50, rotateX: 8 },
                visible: {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
                },
            }}
            className={className}
            style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
        >
            {children}
        </motion.div>
    )
}
