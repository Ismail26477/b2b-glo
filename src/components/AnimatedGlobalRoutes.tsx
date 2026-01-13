"use client"

import { motion } from "framer-motion"

interface ShippingRoute {
  id: string
  country: string
  angle: number
  distance: number
  duration: number
  shipIcon: string
}

const AnimatedGlobalRoutes = () => {
  // Define routes from India to different countries
  const routes: ShippingRoute[] = [
    { id: 1, country: "China", angle: 315, distance: 280, duration: 3, shipIcon: "🚢" },
    { id: 2, country: "Japan", angle: 30, distance: 280, duration: 3.5, shipIcon: "⛴️" },
    { id: 3, country: "Singapore", angle: 135, distance: 240, duration: 2.8, shipIcon: "🚢" },
    { id: 4, country: "UAE", angle: 225, distance: 240, duration: 2.5, shipIcon: "⛴️" },
    { id: 5, country: "Europe", angle: 270, distance: 280, duration: 4, shipIcon: "🚢" },
    { id: 6, country: "Southeast Asia", angle: 90, distance: 200, duration: 2.3, shipIcon: "⛴️" },
  ]

  // Convert angle and distance to x, y coordinates
  const getCoordinates = (angle: number, distance: number) => {
    const radians = (angle * Math.PI) / 180
    const x = distance * Math.cos(radians)
    const y = distance * Math.sin(radians)
    return { x, y }
  }

  return (
    <div className="relative w-full h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900" />

      <div className="absolute inset-0 opacity-30">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-transparent to-blue-500/20"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
      </div>

      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1000 500" preserveAspectRatio="none">
        <defs>
          <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#1E90FF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0066CC" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <motion.g>
          <motion.path
            d="M0,200 Q250,100 500,200 T1000,200"
            stroke="url(#flowGradient)"
            strokeWidth="2"
            fill="none"
            animate={{
              strokeDashoffset: [0, -100],
            }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          />
          <motion.path
            d="M0,250 Q250,150 500,250 T1000,250"
            stroke="url(#flowGradient)"
            strokeWidth="2"
            fill="none"
            animate={{
              strokeDashoffset: [0, -100],
            }}
            transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "linear", delay: 0.5 }}
          />
          <motion.path
            d="M0,150 Q250,50 500,150 T1000,150"
            stroke="url(#flowGradient)"
            strokeWidth="2"
            fill="none"
            animate={{
              strokeDashoffset: [0, -100],
            }}
            transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "linear", delay: 1 }}
          />
        </motion.g>
      </svg>

      {/* Central India marker */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div className="relative w-24 h-24 md:w-28 md:h-28">
          {/* Outer glow ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-cyan-400/50"
            animate={{
              boxShadow: [
                "0 0 20px rgba(0, 217, 255, 0.4), inset 0 0 20px rgba(0, 217, 255, 0.2)",
                "0 0 40px rgba(0, 217, 255, 0.8), inset 0 0 40px rgba(0, 217, 255, 0.3)",
                "0 0 20px rgba(0, 217, 255, 0.4), inset 0 0 20px rgba(0, 217, 255, 0.2)",
              ],
            }}
            transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
          />

          {/* Inner circle */}
          <motion.div
            className="absolute inset-2 rounded-full bg-gradient-to-br from-cyan-500 via-blue-600 to-blue-800 flex items-center justify-center"
            animate={{
              boxShadow: [
                "0 0 30px rgba(0, 217, 255, 0.6)",
                "0 0 60px rgba(0, 217, 255, 1)",
                "0 0 30px rgba(0, 217, 255, 0.6)",
              ],
            }}
            transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
          >
            <span className="text-4xl md:text-5xl">🇮🇳</span>
          </motion.div>
        </motion.div>

        <motion.p
          className="mt-4 font-bold text-cyan-300 text-sm md:text-base tracking-wider"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          INDIA HUB
        </motion.p>
      </motion.div>

      {/* Routes and animated ships */}
      {routes.map((route) => {
        const { x, y } = getCoordinates(route.angle, route.distance)
        const centerX = 50
        const centerY = 50

        return (
          <g key={route.id}>
            <motion.svg
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              width="600"
              height="600"
              viewBox="-300 -300 600 600"
              style={{ pointerEvents: "none" }}
            >
              {/* Glowing line container */}
              <defs>
                <linearGradient id={`lineGradient-${route.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00D9FF" stopOpacity="1" />
                  <stop offset="50%" stopColor="#1E90FF" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#0066CC" stopOpacity="0.2" />
                </linearGradient>
                <filter id={`glow-${route.id}`}>
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Animated dashed line */}
              <motion.line
                x1={centerX}
                y1={centerY}
                x2={x / 2}
                y2={y / 2}
                stroke={`url(#lineGradient-${route.id})`}
                strokeWidth="3"
                strokeDasharray="12,6"
                opacity="0.8"
                filter={`url(#glow-${route.id})`}
                animate={{
                  strokeDashoffset: [0, -18],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              />
            </motion.svg>

            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl md:text-5xl"
              animate={{
                x: [0, (x / 2) * 0.95],
                y: [0, (y / 2) * 0.95],
              }}
              transition={{
                duration: route.duration,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              style={{
                filter: "drop-shadow(0 0 16px rgba(0, 217, 255, 0.8))",
                textShadow: "0 0 20px rgba(0, 217, 255, 0.6)",
              }}
            >
              {route.shipIcon}
            </motion.div>

            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
              style={{
                x: x / 2,
                y: y / 2,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <motion.div className="relative w-12 h-12 md:w-14 md:h-14">
                {/* Outer pulsing ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-cyan-400/60"
                  animate={{
                    scale: [1, 1.4],
                    opacity: [1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeOut",
                  }}
                />

                {/* Inner circle */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center border border-cyan-300"
                  animate={{
                    boxShadow: [
                      "0 0 15px rgba(0, 217, 255, 0.5)",
                      "0 0 30px rgba(0, 217, 255, 0.8)",
                      "0 0 15px rgba(0, 217, 255, 0.5)",
                    ],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: route.duration * 0.3,
                  }}
                >
                  <motion.div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-white" />
                </motion.div>
              </motion.div>

              <p className="mt-3 text-xs md:text-sm font-bold text-cyan-300 text-center whitespace-nowrap tracking-wide">
                {route.country}
              </p>
            </motion.div>
          </g>
        )
      })}

      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4 md:gap-6 px-4 z-10">
        <motion.div
          className="relative bg-slate-800/60 backdrop-blur-md rounded-lg px-4 md:px-6 py-3 text-center border border-cyan-400/30 group hover:border-cyan-400/60 transition-all"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
          <p className="text-xs md:text-sm text-cyan-300/70">Connected Routes</p>
          <p className="text-xl md:text-2xl font-bold text-cyan-300">6+</p>
        </motion.div>

        <motion.div
          className="relative bg-slate-800/60 backdrop-blur-md rounded-lg px-4 md:px-6 py-3 text-center border border-cyan-400/30 group hover:border-cyan-400/60 transition-all"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
          <p className="text-xs md:text-sm text-cyan-300/70">Transit Speed</p>
          <p className="text-xl md:text-2xl font-bold text-cyan-300">2-4 Days</p>
        </motion.div>

        <motion.div
          className="relative bg-slate-800/60 backdrop-blur-md rounded-lg px-4 md:px-6 py-3 text-center border border-cyan-400/30 group hover:border-cyan-400/60 transition-all"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
          <p className="text-xs md:text-sm text-cyan-300/70">Reliability</p>
          <p className="text-xl md:text-2xl font-bold text-cyan-300">99.8%</p>
        </motion.div>
      </div>
    </div>
  )
}

export default AnimatedGlobalRoutes
