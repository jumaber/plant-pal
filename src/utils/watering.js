const DAYS_PER_UNIT = { days: 1, weeks: 7, months: 30 };

// Plants can be watered every X days, weeks or months. Returns X in days.
export function getFrequencyInDays({ wateringFrequencyDays, wateringUnit }) {
  return Number(wateringFrequencyDays) * (DAYS_PER_UNIT[wateringUnit] || 1);
}

// Older plants store a number (2), the form stores a label ("💧💧 Moderate").
export function getWaterDrops(thirstLevel) {
  return typeof thirstLevel === "string"
    ? (thirstLevel.match(/💧/gu) || []).join("")
    : "💧".repeat(thirstLevel || 0);
}
