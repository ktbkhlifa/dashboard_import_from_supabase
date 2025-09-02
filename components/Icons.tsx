// components/Icons.tsx

import React from 'react';

export const WaterSavingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zm0 0V5m0 14v-3m-7.071-7.071l2.121 2.121m10-2.121l-2.121 2.121M4 12H1m22 0h-3m-7.071 7.071l2.121-2.121m-10-2.121l-2.121-2.121" />
    </svg>
);

export const SolarIrradianceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

export const PowerOutputIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

// ✅ Icône dyal l'vent jdid li bayn
export const WindSpeedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 16h6" />
        <path d="M11 12h9" />
        <path d="M11 8h11" />
        <path d="M4 20h1a7 7 0 0 0 6 -6" />
        <path d="M4 4h1a7 7 0 0 1 6 6" />
    </svg>
);

// ✅ Icône dyal l'humidité jdid li bayn
export const HumidityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21a6 6 0 0 0 6 -6c0 -2.48 -1.214 -5.405 -6 -9" />
        <path d="M12 21a6 6 0 0 1 -6 -6c0 -2.48 1.214 -5.405 6 -9" />
        <path d="M12 21v-9" />
    </svg>
);