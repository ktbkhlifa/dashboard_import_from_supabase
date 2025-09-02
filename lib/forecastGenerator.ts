// lib/forecastGenerator.ts
import { HourlyDataPoint } from "../types";

export const generateDailyForecast = (hourlyData: HourlyDataPoint[]): string => {
    const avgTemp = hourlyData.reduce((sum, h) => sum + h.temperature, 0) / hourlyData.length;
    const peakSolarIrradiance = Math.max(...hourlyData.map(h => h.solarIrradiance));
    const avgHumidity = hourlyData.reduce((sum, h) => sum + h.humidity, 0) / hourlyData.length;

    // Cases for FORECAST
    if (avgTemp > 30 && peakSolarIrradiance > 800) {
        return "An extremely hot and sunny day is on the horizon. Expect intense solar irradiance and peak energy production. High temperatures will put significant heat stress on the crop.";
    } else if (avgTemp > 25 && peakSolarIrradiance > 600) {
        return "Hot and sunny day expected. High solar energy production in the afternoon with peak temperatures above average. The agrivoltaic system will provide beneficial shade.";
    } else if (peakSolarIrradiance > 600) {
        return "Clear skies and abundant sunshine are expected. The agrivoltaic system should achieve its peak power output, while also providing a consistent light environment for the plants.";
    } else if (peakSolarIrradiance > 300 && peakSolarIrradiance <= 600 && avgTemp > 20) {
        return "Partly cloudy conditions are forecasted. Solar energy production will be moderate with expected fluctuations throughout the day. These conditions can be beneficial for reducing heat stress on the crop.";
    } else if (peakSolarIrradiance > 300 && avgHumidity > 70) {
        return "A humid and partly cloudy day is anticipated. Moderate solar energy production is expected. The high humidity could increase the risk of fungal diseases for the crop.";
    } else if (peakSolarIrradiance < 200 && avgTemp < 15) {
        return "A cold and overcast day is anticipated. Solar power output will be low, and the crop will receive minimal light. Consider this a day for reduced plant activity.";
    } else if (avgTemp < 10) {
        return "Temperatures are very low, bordering on the freezing point. Expect very little solar activity and reduced plant metabolism. The panels will help insulate against the cold.";
    } else if (avgHumidity > 85) {
        return "Extremely high humidity is forecasted. Expect reduced evapotranspiration and a high risk of plant diseases. Solar energy production will be affected by dense cloud cover.";
    } else if (peakSolarIrradiance < 100) {
        return "A generally overcast day is anticipated. Solar power output will be low, and the crop will receive minimal light. This low-stress day is ideal for maintenance.";
    } else {
        return "Current conditions are stable and within normal ranges. Expect a balanced day with moderate temperature and solar energy production.";
    }
};

export const generateRecommendations = (hourlyData: HourlyDataPoint[]): string => {
    const peakTemp = Math.max(...hourlyData.map(h => h.temperature));
    const avgMorningSoilMoisture = hourlyData
        .filter(h => {
            const hour = parseInt(h.time.split(':')[0]);
            return hour >= 6 && hour <= 10;
        })
        .map(h => h.soilMoisture)
        .reduce((sum, val) => sum + val, 0) / 
        (hourlyData.filter(h => {
            const hour = parseInt(h.time.split(':')[0]);
            return hour >= 6 && hour <= 10;
        }).length || 1); // Avoid division by zero

    const avgDaylightTemp = hourlyData
        .filter(h => parseInt(h.time.split(':')[0]) > 6 && parseInt(h.time.split(':')[0]) < 18)
        .map(h => h.temperature)
        .reduce((sum, val) => sum + val, 0) / 
        (hourlyData.filter(h => parseInt(h.time.split(':')[0]) > 6 && parseInt(h.time.split(':')[0]) < 18).length || 1);

    // Cases for RECOMMENDATIONS
    if (avgDaylightTemp > 30 && avgMorningSoilMoisture < 45) {
        return "Given the forecasted high temperatures and low morning soil moisture, it's highly recommended to perform a deep irrigation early in the morning. This will prevent heat stress and maximize water absorption before midday evaporation.";
    } else if (avgMorningSoilMoisture < 40 && avgDaylightTemp > 20) {
        return "Soil moisture levels are below the optimal threshold. A thorough irrigation early in the morning is advised to ensure adequate water is available for the crop throughout the hot parts of the day.";
    } else if (avgMorningSoilMoisture < 40) {
        return "Soil moisture levels are low. Consider a light irrigation to replenish water content and support crop growth, but avoid overwatering to prevent root rot.";
    } else if (peakTemp < 15) {
        return "Temperatures are below the crop's optimal range. To avoid the risk of waterlogging and cold stress, it is best to refrain from irrigating today. Check the forecast for warmer conditions before watering again.";
    } else if (avgDaylightTemp > 30) {
        return "Temperatures are very high. While soil moisture is adequate, consider a light, supplementary irrigation in the early evening to help the crop recover from the daily heat stress.";
    } else if (avgDaylightTemp < 20 && avgMorningSoilMoisture > 55) {
        return "Current conditions are cool and wet. Soil moisture is high. No irrigation is necessary today to prevent waterlogging and to allow the roots to breathe.";
    } else if (avgMorningSoilMoisture > 60) {
        return "Soil moisture is currently high, indicating recent or heavy precipitation. No irrigation is needed today. Monitor conditions closely to prevent root-related issues.";
    } else if (avgMorningSoilMoisture > 50 && avgDaylightTemp < 25) {
        return "Soil moisture levels are good and temperatures are moderate. No irrigation is necessary at this time, but continue to monitor to ensure levels do not drop during sunnier periods.";
    } else if (peakTemp < 20) {
        return "Conditions are mild and favorable. The panels are providing optimal shading and protection. No specific actions are required today beyond routine monitoring.";
    } else {
        return "The system is performing optimally. All parameters are within the desired range for the crop. Continue with standard operational procedures.";
    }
};