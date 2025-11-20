// This file defines the Hike class, which represents the data model for a hike.
export default class Hike {
  constructor(
    name,
    location,
    date,
    parking,
    length,
    difficulty,
    description,
    weather,
    terrain
  ) {
    this.name = name;
    this.location = location;
    this.date = date;
    this.parking = parking;
    this.length = length;
    this.difficulty = difficulty;
    this.description = description;
    this.weather = weather;
    this.terrain = terrain;
  }
}
