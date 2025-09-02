// lib/commentGenerator.ts
import { AnnualMetrics, DailyData } from '../types';

export interface CropParameters {
    name: string;
    temp_min: number;
    temp_max: number;
    dli_min: number;
    dli_max: number;
}

const cropParametersMap: Record<string, CropParameters> = {
    'Asparagus': {
        name: "Asparagus",
        temp_min: 15,
        temp_max: 28,
        dli_min: 12,
        dli_max: 20
    },
    'Lettuce': {
        name: "Lettuce",
        temp_min: 10,
        temp_max: 22,
        dli_min: 10,
        dli_max: 18
    },
    'Spinach': {
        name: "Spinach",
        temp_min: 7,
        temp_max: 21,
        dli_min: 10,
        dli_max: 18
    },
    'Basil': {
        name: "Basil",
        temp_min: 18,
        temp_max: 30,
        dli_min: 16,
        dli_max: 25
    },
    'tomato': {
        name: "Tomato",
        temp_min: 18,
        temp_max: 32,
        dli_min: 20,
        dli_max: 35
    }
};

export const getCropParameters = (plantId: string): CropParameters => {
    return cropParametersMap[plantId] || cropParametersMap['Asparagus'];
};

export interface AnalysisComment {
    title: string;
    text: string;
    tag: 'good' | 'warn' | 'bad';
}

// ✅ زدنا cropParams هنا
export const generateWaterComment = (annualWaterSavingsPercentage: number, etOpen: number, etAgri: number, cropParams: CropParameters): AnalysisComment => {
    const savedMm = etOpen - etAgri;
    const savedTonnesPerHa = savedMm * 10;
    
    let levelKey: string;
    let tag: AnalysisComment['tag'];
  
    if (annualWaterSavingsPercentage < 5) {
      levelKey = "negligible";
      tag = "warn";
    } else if (annualWaterSavingsPercentage < 10) {
      levelKey = "modest";
      tag = "good";
    } else if (annualWaterSavingsPercentage < 20) {
      levelKey = "significant";
      tag = "good";
    } else if (annualWaterSavingsPercentage < 30) {
      levelKey = "very important";
      tag = "good";
    } else {
      levelKey = "exceptional";
      tag = "good";
    }
  
    const text = `The annual water saving is ${annualWaterSavingsPercentage.toFixed(1)}%, which is considered a ${levelKey} saving. This translates to a reduction of ${savedMm.toFixed(0)} mm in evapotranspiration, or about ${savedTonnesPerHa.toFixed(0)} tonnes of water saved per hectare per year, strengthening the farm's water resilience.`;
  
    return {
      title: `Water Savings Analysis for ${cropParams.name}`, // ✅ زدنا اسم النبتة في العنوان
      text,
      tag
    };
};

// ✅ زدنا cropParams هنا
export const generateTempComment = (dailyData: DailyData | null, cropParams: CropParameters): AnalysisComment => {
    if (!dailyData) {
        return {
            title: "Temperature Analysis",
            text: "No data available for temperature analysis.",
            tag: "warn"
        };
    }

    const peakTempAgri = Math.max(...dailyData.hourly.map(h => h.temperature));
    const peakTempOpen = Math.max(...dailyData.hourly.map(h => h.openFieldSolarIrradiance * 0.05 + h.temperature));
    const temp_min_crop = cropParams.temp_min;
    const temp_max_crop = cropParams.temp_max;
    const cooling_effect = peakTempOpen - peakTempAgri;

    let coolingDesc: string;
    if (cooling_effect < 0.5) coolingDesc = "an almost non-existent cooling effect";
    else if (cooling_effect < 1.5) coolingDesc = "a moderate cooling effect";
    else coolingDesc = "a beneficial cooling effect";

    let impactText: string;
    let tag: AnalysisComment['tag'];

    if (peakTempAgri >= temp_min_crop && peakTempAgri <= temp_max_crop) {
        impactText = `maintained within its ideal comfort range of ${temp_min_crop}-${temp_max_crop}°C.`;
        tag = 'good';
    } else if (peakTempAgri > temp_max_crop) {
        const diffFromMax = peakTempAgri - temp_max_crop;
        if (diffFromMax <= 2) {
            impactText = `slightly above its comfort threshold of ${temp_max_crop}°C, but the risk of stress is low.`;
            tag = 'good';
        } else if (diffFromMax <= 5) {
            impactText = `notably above its comfort threshold of ${temp_max_crop}°C, indicating a moderate heat stress risk.`;
            tag = 'warn';
        } else {
            impactText = `significantly above its comfort threshold of ${temp_max_crop}°C, creating a high heat stress risk.`;
            tag = 'bad';
        }
    } else {
        const diffFromMin = temp_min_crop - peakTempAgri;
        if (diffFromMin <= 3) {
            impactText = `slightly below its comfort range of ${temp_min_crop}°C, which is generally well-tolerated.`;
            tag = 'good';
        } else {
            impactText = `potentially too cool, being ${diffFromMin.toFixed(1)}°C below the minimum threshold, which could slow its growth.`;
            tag = 'warn';
        }
    }

    const text = `The panels provide ${coolingDesc}, bringing the peak temperature to ${peakTempAgri.toFixed(1)}°C. For ${cropParams.name}, this temperature is ${impactText}`;

    return {
        title: `Temperature Analysis for ${cropParams.name}`, // ✅ زدنا اسم النبتة في العنوان
        text,
        tag
    };
};

// ✅ زدنا cropParams هنا
export const generateDliComment = (dailyData: DailyData | null, annualMetrics: AnnualMetrics | null, cropParams: CropParameters): AnalysisComment => {
    if (!dailyData || !annualMetrics) {
        return {
            title: "Light (DLI) Analysis",
            text: "No data available for DLI analysis.",
            tag: "warn"
        };
    }

    const dliAgri = dailyData.dli.agrivoltaic;
    const dliOpen = dailyData.dli.openField;
    const peakTempOpen = Math.max(...dailyData.hourly.map(h => h.openFieldSolarIrradiance * 0.05 + h.temperature));
    const dli_min_crop = cropParams.dli_min;
    const dli_max_crop = cropParams.dli_max;
    const shadingPercent = (1 - (dliAgri / dliOpen)) * 100;

    let shadingDesc: string;
    if (shadingPercent < 5) shadingDesc = "almost no shade";
    else if (shadingPercent < 15) shadingDesc = "light shade";
    else if (shadingPercent < 30) shadingDesc = "moderate shade";
    else shadingDesc = "significant shade";

    let lightLevelDesc: string;
    if (dliAgri < dli_min_crop / 2) lightLevelDesc = "critically low";
    else if (dliAgri < dli_min_crop) lightLevelDesc = "below the recommended threshold";
    else if (dliAgri <= dli_max_crop) lightLevelDesc = "ideal";
    else lightLevelDesc = "abundant, even with shading";

    let climateContext: string;
    const isHotClimate = peakTempOpen > 30;
    const isHighShade = shadingPercent > 25;

    if (isHotClimate && isHighShade) {
        climateContext = `In a hot climate like this (peaks at ${peakTempOpen.toFixed(0)}°C), this shade is particularly beneficial for protecting the crop.`;
    } else if (isHotClimate && !isHighShade) {
        climateContext = `In a hot climate like this (peaks at ${peakTempOpen.toFixed(0)}°C), such light shading might not offer sufficient thermal protection.`;
    } else if (!isHotClimate && isHighShade) {
        climateContext = `In a temperate climate (peaks at ${peakTempOpen.toFixed(0)}°C), such strong shading risks limiting yield if light is already a limiting factor.`;
    } else {
        climateContext = `In a temperate climate (peaks at ${peakTempOpen.toFixed(0)}°C), minimal shading is a logical strategy to maximize the crop's light exposure.`;
    }

    const text = `The system provides ${shadingDesc} (${shadingPercent.toFixed(0)}%), resulting in a DLI of ${dliAgri.toFixed(1)} mol/m²/day. For ${cropParams.name}, this light level is ${lightLevelDesc} (optimal range: ${dli_min_crop}-${dli_max_crop}). ${climateContext}`;

    return {
        title: `Light (DLI) Analysis for ${cropParams.name}`, // ✅ زدنا اسم النبتة في العنوان
        text,
        tag: lightLevelDesc === 'ideal' ? 'good' : 'warn'
    };
};