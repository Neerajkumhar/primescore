import React, { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

const CreditScoreGauge = ({ score = 750 }) => {
  // Constants for the gauge
  const size = 240;
  const strokeWidth = 20;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  // Arc setup: semi-circle starts from bottom left to bottom right
  const arcLength = circumference / 2;
  
  // Calculate progress
  const maxScore = 900;
  const minScore = 300;
  const range = maxScore - minScore;
  const normalizedScore = Math.max(0, Math.min(1, (score - minScore) / range));
  
  // Animation for the score number
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const animation = animate(count, score, { duration: 2, ease: "easeOut" });
    return animation.stop;
  }, [score, count]);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg width={size} height={size / 1.6} viewBox={`0 0 ${size} ${size / 2 + strokeWidth}`} className="overflow-visible">
        {/* Background track */}
        <path
          d={`M ${strokeWidth/2},${size/2} A ${radius},${radius} 0 0,1 ${size - strokeWidth/2},${size/2}`}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        
        {/* Gradient Definition */}
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" /> {/* Red */}
            <stop offset="50%" stopColor="#eab308" /> {/* Yellow */}
            <stop offset="100%" stopColor="#22c55e" /> {/* Green */}
          </linearGradient>
        </defs>

        {/* Animated Progress bar */}
        <motion.path
          d={`M ${strokeWidth/2},${size/2} A ${radius},${radius} 0 0,1 ${size - strokeWidth/2},${size/2}`}
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: normalizedScore }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{
            // framer-motion's pathLength works on the segment, so for semi-circle we use it directly
            // with pathLength 0.5 being the full semi-circle if we defined a full circle path, 
            // but since our path 'd' is already a semi-circle, pathLength: 1 is the full semi-circle.
          }}
        />
      </svg>
      
      {/* Center Text */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
        <motion.div className="text-5xl font-extrabold text-navy-dark leading-none">
          {rounded}
        </motion.div>
        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-3">Average Score</div>
      </div>
    </div>
  );
};

export default CreditScoreGauge;
