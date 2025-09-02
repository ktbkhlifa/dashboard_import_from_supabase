// components/PlantSelector.tsx

import React from 'react';

interface PlantSelectorProps {
    plants: { id: string; name: string }[];
    selectedPlant: string;
    onSelect: (plantId: string) => void;
}

const PlantSelector: React.FC<PlantSelectorProps> = ({ plants, selectedPlant, onSelect }) => {
    return (
        <div className="flex items-center space-x-2">
            <label htmlFor="plant-select" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Select Plant:
            </label>
            <select
                id="plant-select"
                value={selectedPlant}
                onChange={(e) => onSelect(e.target.value)}
                className="bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md px-3 py-2 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                {plants.map(plant => (
                    <option key={plant.id} value={plant.id}>
                        {plant.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default PlantSelector;