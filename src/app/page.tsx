'use client';

import React, { useState, useEffect } from 'react';
import { Sun, Thermometer, Power, Armchair, Moon, Sparkles } from 'lucide-react';

export default function App() {
  const [isOn, setIsOn] = useState(false);
  const [brightness, setBrightness] = useState(15);
  const [temperature, setTemperature] = useState(24.5);
  const [isOccupied, setIsOccupied] = useState(true);

  // จำลองข้อมูล Sensor (Simulate Real-time Data)
  useEffect(() => {
    const interval = setInterval(() => {
      // อุณหภูมิแกว่งเล็กน้อย
      setTemperature(prev => +(prev + (Math.random() * 0.2 - 0.1)).toFixed(1));
      
      // ความสว่างเปลี่ยนตามสถานะไฟ
      if (isOn) {
         setBrightness(prev => Math.min(100, Math.max(80, prev + (Math.random() * 5 - 2.5))));
      } else {
         setBrightness(prev => Math.max(0, Math.min(20, prev + (Math.random() * 2 - 1))));
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isOn]);

  return (
    <div className={`min-h-screen w-full transition-all duration-1000 ease-in-out flex items-center justify-center p-4 font-sans overflow-hidden ${isOn ? 'bg-[#FFF8E1]' : 'bg-[#1a1c29]'}`}>
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {isOn ? (
            // Day/Light Mode Decoration
            <>
                <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full blur-3xl opacity-20"></div>
                <div className="absolute bottom-20 right-10 w-64 h-64 bg-pink-200 rounded-full blur-3xl opacity-20"></div>
            </>
        ) : (
            // Night/Dark Mode Decoration
            <>
                 <div className="absolute top-10 right-20 w-1 h-1 bg-white rounded-full animate-pulse"></div>
                 <div className="absolute top-40 left-10 w-1 h-1 bg-white rounded-full animate-pulse delay-75"></div>
                 <div className="absolute bottom-20 right-1/3 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-150"></div>
            </>
        )}
      </div>

      {/* Main Card */}
      <div className={`relative w-full max-w-sm rounded-[40px] p-6 transition-all duration-500 shadow-2xl z-10 ${isOn ? 'bg-white/80 shadow-orange-200/50' : 'bg-[#252836]/90 shadow-black/50'} backdrop-blur-md border border-white/20`}>
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
            <div>
                <h1 className={`text-2xl font-bold transition-colors duration-300 ${isOn ? 'text-slate-800' : 'text-white'}`}>
                    Bedroom
                </h1>
                <p className={`text-xs ${isOn ? 'text-slate-500' : 'text-slate-400'}`}>
                    Smart Controller
                </p>
            </div>
            <div className={`p-2 rounded-full ${isOn ? 'bg-yellow-100 text-yellow-600' : 'bg-indigo-900 text-indigo-300'}`}>
                {isOn ? <Sun size={20} /> : <Moon size={20} />}
            </div>
        </div>

        {/* --- Lamp Visualization Area (The Cute Part) --- */}
        <div className="relative h-60 flex justify-center mb-8 group cursor-pointer" onClick={() => setIsOn(!isOn)}>
            {/* Cord Animation */}
            <div className="absolute top-0 w-1 h-24 bg-gray-400 origin-top animate-swing z-0"></div>
            
            {/* Lamp Container */}
            <div className="absolute top-24 flex flex-col items-center z-10 animate-bob">
                {/* Lamp Shade */}
                <div className={`relative w-36 h-28 rounded-t-full rounded-b-3xl transition-all duration-300 flex items-center justify-center shadow-lg ${isOn ? 'bg-[#FFB7B2]' : 'bg-slate-600'}`}>
                    
                    {/* Face */}
                    <div className="flex gap-6 mb-2">
                        {/* Eyes */}
                        <div className={`w-3 h-3 rounded-full bg-slate-800 transition-all duration-300 ${isOn ? 'scale-100' : 'scale-y-10'}`}></div>
                        <div className={`w-3 h-3 rounded-full bg-slate-800 transition-all duration-300 ${isOn ? 'scale-100' : 'scale-y-10'}`}></div>
                    </div>
                    {/* Mouth */}
                    {isOn && <div className="absolute bottom-8 w-4 h-2 border-b-2 border-slate-800 rounded-full"></div>}

                    {/* Cute Cheeks */}
                    {isOn && (
                        <>
                            <div className="absolute left-6 bottom-8 w-3 h-2 bg-pink-400/50 rounded-full blur-[1px]"></div>
                            <div className="absolute right-6 bottom-8 w-3 h-2 bg-pink-400/50 rounded-full blur-[1px]"></div>
                        </>
                    )}
                </div>

                {/* Light Bulb Glow (Behind Shade) */}
                <div className={`absolute top-10 w-40 h-40 rounded-full filter blur-2xl transition-all duration-500 pointer-events-none ${isOn ? 'bg-yellow-400/40 opacity-100 scale-100' : 'bg-transparent opacity-0 scale-50'}`}></div>
                
                {/* Light Beam (Cone) */}
                <div className={`w-0 h-0 border-l-[80px] border-r-[80px] border-b-[200px] border-l-transparent border-r-transparent border-b-yellow-100/20 absolute top-20 filter blur-xl transition-all duration-700 pointer-events-none ${isOn ? 'opacity-100' : 'opacity-0'}`}></div>
            </div>
        </div>

        {/* --- Controls & Status Grid --- */}
        <div className="grid grid-cols-2 gap-3">
            
            {/* Main Switch */}
            <button 
                onClick={() => setIsOn(!isOn)}
                className={`col-span-2 p-4 rounded-3xl flex items-center justify-between transition-all duration-300 active:scale-95 ${isOn ? 'bg-orange-100 text-orange-800' : 'bg-slate-700 text-white'}`}
            >
                <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-full ${isOn ? 'bg-white shadow-sm text-orange-500' : 'bg-slate-600 text-slate-300'}`}>
                        <Power size={20} />
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-bold">Lamp Status</p>
                        <p className="text-xs opacity-70">{isOn ? 'On' : 'Off'}</p>
                    </div>
                </div>
                {/* Custom Toggle Switch UI */}
                <div className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 flex items-center ${isOn ? 'bg-orange-400' : 'bg-slate-600'}`}>
                    <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${isOn ? 'translate-x-5' : 'translate-x-0'}`}></div>
                </div>
            </button>

            {/* Brightness Card */}
            <div className={`p-4 rounded-3xl flex flex-col justify-between h-28 transition-colors duration-300 ${isOn ? 'bg-[#F3F4F6]' : 'bg-slate-700/50'}`}>
                <div className="flex justify-between items-start">
                    <span className={`p-1.5 rounded-lg ${isOn ? 'bg-white text-yellow-500' : 'bg-slate-600 text-yellow-200'}`}><Sparkles size={16}/></span>
                    <span className={`text-sm font-bold ${isOn ? 'text-slate-700' : 'text-white'}`}>{Math.round(brightness)}%</span>
                </div>
                <div>
                    <p className={`text-xs mb-2 ${isOn ? 'text-slate-500' : 'text-slate-400'}`}>Brightness</p>
                    <div className="w-full bg-slate-300/30 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-yellow-400 h-1.5 rounded-full transition-all duration-700" style={{ width: `${brightness}%` }}></div>
                    </div>
                </div>
            </div>

            {/* Temperature Card */}
            <div className={`p-4 rounded-3xl flex flex-col justify-between h-28 transition-colors duration-300 ${isOn ? 'bg-[#E0F2FE]' : 'bg-slate-700/50'}`}>
                <div className="flex justify-between items-start">
                    <span className={`p-1.5 rounded-lg ${isOn ? 'bg-white text-blue-500' : 'bg-slate-600 text-blue-200'}`}><Thermometer size={16}/></span>
                    <span className={`text-sm font-bold ${isOn ? 'text-slate-700' : 'text-white'}`}>{temperature}°</span>
                </div>
                <div>
                    <p className={`text-xs mb-2 ${isOn ? 'text-slate-500' : 'text-slate-400'}`}>Temp</p>
                    <div className="w-full bg-slate-300/30 rounded-full h-1.5 overflow-hidden">
                         <div className="bg-blue-400 h-1.5 rounded-full transition-all duration-700" style={{ width: `${(temperature/40)*100}%` }}></div>
                    </div>
                </div>
            </div>

            {/* Occupancy Sensor (Simulated) */}
            <div 
                onClick={() => setIsOccupied(!isOccupied)} // Click to simulate person entering/leaving
                className={`col-span-2 p-4 rounded-3xl flex items-center justify-between cursor-pointer transition-colors duration-300 border-2 ${isOccupied ? (isOn ? 'bg-green-50 border-green-200' : 'bg-green-900/20 border-green-800') : (isOn ? 'bg-gray-50 border-transparent' : 'bg-slate-800 border-transparent')}`}
            >
                 <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full transition-colors ${isOccupied ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                        <Armchair size={20} />
                    </div>
                    <div>
                        <p className={`text-xs font-bold ${isOn ? 'text-slate-700' : 'text-slate-200'}`}>
                            {isOccupied ? 'Occupied' : 'Vacant'}
                        </p>
                        <p className="text-[10px] opacity-60 text-slate-500">
                             {isOccupied ? 'Someone is here' : 'Room is empty'}
                        </p>
                    </div>
                </div>
                 <div className={`w-3 h-3 rounded-full ${isOccupied ? 'bg-green-500 animate-pulse' : 'bg-slate-300'}`}></div>
            </div>

        </div>
      </div>

      {/* Animation Styles */}
      <style jsx global>{`
        @keyframes swing {
            0%, 100% { transform: rotate(-1deg); }
            50% { transform: rotate(1deg); }
        }
        @keyframes bob {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-3px); }
        }
        .animate-swing {
            animation: swing 4s infinite ease-in-out;
            transform-origin: top center;
        }
        .animate-bob {
            animation: bob 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}