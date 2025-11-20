// This utility function validates the input fields for a hike.
export default function validateHike({
  name,
  location,
  date,
  parking,
  length,
  difficulty,
}) {
  // Check for required fields and valid formats.
  if (!name.trim()) return "Name is required.";
  if (!location.trim()) return "Location is required.";
  if (!date.trim()) return "Date is required.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date))
    return "Date must be in YYYY-MM-DD format.";
  if (!parking.trim()) return "Parking availability is required.";
  if (!["Yes", "No"].includes(parking)) return "Parking must be Yes or No.";
  if (!length.trim()) return "Length is required.";
  if (isNaN(length) || Number(length) <= 0)
    return "Length must be a positive number.";
  if (!difficulty.trim()) return "Difficulty is required.";
  if (!["Easy", "Moderate", "Hard", "Very Hard"].includes(difficulty))
    return "Difficulty must be Easy, Moderate, Hard, or Very Hard.";

  // Return null if validation passes.
  return null;
}
