 import React from 'react'
import { NavLink } from 'react-router-dom'
import { Film, Play, Sparkles, Star, TrendingUp, Clock } from 'lucide-react'

const Home = () => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-neutral-950 via-black to-neutral-900 text-white px-6">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(37,99,235,0.25),transparent_60%)] animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(239,68,68,0.2),transparent_60%)] animate-[pulse_12s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_80%,rgba(168,85,247,0.15),transparent_60%)] animate-[pulse_10s_ease-in-out_infinite]" />
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
      </div>

      {/* Animated Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Enhanced Floating Shapes */}
      <div className="absolute -top-32 -left-20 w-80 h-80 bg-blue-500/10 blur-3xl rounded-full animate-orbital" />
      <div className="absolute -bottom-40 -right-20 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full animate-orbital-reverse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-500/5 blur-3xl rounded-full animate-pulse" />

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto">
        {/* Enhanced Logo */}
        <div className="mb-12 animate-float-enhanced">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full animate-pulse" />
            <Film className="relative w-28 h-28 text-blue-400 drop-shadow-[0_0_40px_rgba(59,130,246,0.6)]" />
            <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400 animate-sparkle" />
          </div>
        </div>

        {/* Enhanced Hero Title */}
        <div className="mb-8">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight mb-6 leading-none">
            Welcome to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient-enhanced drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">
              MyMovies
            </span>
          </h1>
        </div>

        {/* Enhanced Subtitle */}
        <p className="text-neutral-300/90 max-w-3xl mx-auto mb-12 text-xl sm:text-2xl leading-relaxed font-light tracking-wide">
          Discover, stream, and experience cinematic excellence in stunning 4K quality. 
          Your ultimate destination for unforgettable movie moments.
        </p>

        {/* Enhanced CTA Button */}
        <NavLink
          to="/movie"
          className="group relative inline-flex items-center gap-4 px-12 py-5 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-white/10 rounded-2xl text-xl font-semibold shadow-2xl transition-all duration-500 hover:scale-105 hover:bg-white/5 hover:border-white/20 hover:shadow-[0_0_60px_rgba(139,92,246,0.3)]"
        >
          {/* Animated Border */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-md group-hover:blur-lg" />
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 -z-20" />
          
          {/* Button Content */}
          <Play className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
          <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
            Explore Movies
          </span>
          <div className="absolute -right-2 -top-2 w-4 h-4 bg-blue-400 rounded-full animate-ping" />
        </NavLink>

        {/* Enhanced Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
          {[
            { icon: Star, label: 'Premium Quality', desc: '4K HDR' },
            { icon: TrendingUp, label: 'Trending', desc: 'Hot Picks' },
            { icon: Clock, label: 'Latest', desc: 'New Releases' },
            { icon: Sparkles, label: 'Curated', desc: 'Editor Picks' }
          ].map(({ icon: Icon, label, desc }, index) => (
            <div
              key={label}
              className="group p-4 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <Icon className="w-8 h-8 text-blue-400 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
              <div className="text-sm font-semibold text-white/90">{label}</div>
              <div className="text-xs text-white/60 mt-1">{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes float-enhanced {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-15px) rotate(1deg); }
          66% { transform: translateY(-8px) rotate(-1deg); }
        }
        .animate-float-enhanced { 
          animation: float-enhanced 6s ease-in-out infinite; 
        }
        
        @keyframes orbital {
          0% { transform: translate(0, 0) rotate(0deg); }
          100% { transform: translate(100px, 100px) rotate(360deg); }
        }
        .animate-orbital { 
          animation: orbital 20s linear infinite; 
        }
        
        @keyframes orbital-reverse {
          0% { transform: translate(0, 0) rotate(0deg); }
          100% { transform: translate(-100px, -100px) rotate(-360deg); }
        }
        .animate-orbital-reverse { 
          animation: orbital-reverse 25s linear infinite; 
        }
        
        @keyframes gradient-enhanced {
          0%, 100% { background-position: 0% 50%; filter: hue-rotate(0deg); }
          50% { background-position: 100% 50%; filter: hue-rotate(45deg); }
        }
        .animate-gradient-enhanced {
          background-size: 200% 200%;
          animation: gradient-enhanced 8s ease infinite;
        }
        
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.2) rotate(180deg); }
        }
        .animate-sparkle { 
          animation: sparkle 4s ease-in-out infinite; 
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-15px) translateX(5px); }
        }
      `}</style>
    </div>
  )
}

export default Home