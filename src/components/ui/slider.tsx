"use client";

import * as SliderPrimitive from "@radix-ui/react-slider";
import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const SquidSlider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => {
  const value = props.value?.[0] ?? props.defaultValue?.[0] ?? 0;
  
  // Define symbols and their positions (from top to bottom)
  const symbols = [
    { type: 'hollow-square', pos: 10, label: 'Start' },
    { type: 'double-circle', pos: 30, label: 'Round 1' },
    { type: 'triangle', pos: 50, label: 'Round 2' },
    { type: 'square', pos: 70, label: 'Round 3' },
    { type: 'double-circle-top', pos: 90, label: 'Final' },
  ];

  const renderSymbol = (type: string, isActive: boolean) => {
    const color = isActive ? "#ed1b76" : "#333";
    const glow = isActive ? "0 0 15px #ed1b76" : "none";

    switch (type) {
      case 'double-circle':
      case 'double-circle-top':
        return (
          <div className="relative flex items-center justify-center w-8 h-8">
            <div 
              className="absolute w-6 h-6 border-2 rounded-full transition-all duration-300" 
              style={{ borderColor: color, boxShadow: glow }} 
            />
            <div 
              className="absolute w-2 h-2 rounded-full transition-all duration-300" 
              style={{ backgroundColor: color, boxShadow: glow }} 
            />
          </div>
        );
      case 'square':
        return (
          <div 
            className="w-6 h-6 transition-all duration-300" 
            style={{ backgroundColor: color, boxShadow: glow }} 
          />
        );
      case 'hollow-square':
        return (
          <div 
            className="w-6 h-6 border-2 transition-all duration-300" 
            style={{ borderColor: color, boxShadow: glow }} 
          />
        );
      case 'triangle':
        return (
          <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-b-[20px] transition-all duration-300 rotate-180"
            style={{ borderBottomColor: color, filter: isActive ? "drop-shadow(0 0 8px #ed1b76)" : "none" }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={cn("flex flex-col items-center gap-4 h-[400px]", className)}>
      <SliderPrimitive.Root
        ref={ref}
        orientation="vertical"
        inverted={true}
        className="relative flex flex-col items-center w-12 h-full touch-none select-none"
        {...props}
      >
        {/* The Track Line */}
        <div className="absolute h-full w-[2px] bg-neutral-800 rounded-full left-1/2 -translate-x-1/2 overflow-hidden">
          <motion.div 
            className="absolute top-0 w-full bg-squid-pink"
            initial={{ height: 0 }}
            animate={{ height: `${value}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ boxShadow: "0 0 10px #ed1b76" }}
          />
        </div>

        {/* The Symbols */}
        <div className="absolute inset-0 pointer-events-none">
          {symbols.map((symbol, i) => (
            <div 
              key={i}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              style={{ top: `${symbol.pos}%` }}
            >
              {renderSymbol(symbol.type, value >= symbol.pos)}
            </div>
          ))}
        </div>

        <SliderPrimitive.Track className="relative h-full w-full grow opacity-0">
          <SliderPrimitive.Range className="absolute w-full" />
        </SliderPrimitive.Track>

        {/* The Thumb */}
        <SliderPrimitive.Thumb 
          className="block w-8 h-8 rounded-full border-2 border-squid-pink bg-black shadow-lg focus:outline-none focus:ring-2 focus:ring-squid-pink transition-transform hover:scale-110 active:scale-95"
          style={{ boxShadow: "0 0 20px rgba(237, 27, 118, 0.4)" }}
        />
      </SliderPrimitive.Root>
      
      {/* Percentage Display */}
      <div className="font-pixel text-neutral-500 text-sm mt-2 rotate-180 [writing-mode:vertical-lr]">
        {Math.round(value)}%
      </div>
    </div>
  );
});

SquidSlider.displayName = "SquidSlider";

export { SquidSlider as Slider };
