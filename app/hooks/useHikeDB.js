import { useEffect, useState } from "react";
import { initDB, executeSqlAsync, runSqlAsync } from "../database/hikeDB";

// A custom hook for interacting with the hike database.
// It provides functions for CRUD operations (Create, Read, Update, Delete).

export const useHikeDB = () => {
  const [hikes, setHikes] = useState([]);

  // Initialize the database and load hikes on component mount.
  useEffect(() => {
    (async () => {
      await initDB();
      await loadHikes();
    })();
  }, []);

  // Fetches all hikes from the database and updates the state.
  const loadHikes = async () => {
    const result = await executeSqlAsync("SELECT * FROM hikes");
    setHikes(result);
  };

  // Adds a new hike to the database.
  const addHike = async (hike) => {
    const {
      name,
      location,
      date,
      parking,
      length,
      difficulty,
      description,
      weather,
      terrain,
    } = hike;
    await runSqlAsync(
      "INSERT INTO hikes (name, location, date, parking, length, difficulty, description, weather, terrain) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        name,
        location,
        date,
        parking,
        length,
        difficulty,
        description,
        weather,
        terrain,
      ]
    );
    await loadHikes();
  };

  // Deletes all hikes from the database.
  const deleteAllHikes = async () => {
    await runSqlAsync("DELETE FROM hikes");
    await loadHikes();
  };

  // Deletes a single hike by its ID.
  const deleteHike = async (id) => {
    await runSqlAsync("DELETE FROM hikes WHERE id = ?", [id]);
    await loadHikes();
  };

  // Updates an existing hike in the database.
  const updateHike = async (hike) => {
    const {
      id,
      name,
      location,
      date,
      parking,
      length,
      difficulty,
      description,
      weather,
      terrain,
    } = hike;
    await runSqlAsync(
      "UPDATE hikes SET name = ?, location = ?, date = ?, parking = ?, length = ?, difficulty = ?, description = ?, weather = ?, terrain = ? WHERE id = ?",
      [
        name,
        location,
        date,
        parking,
        length,
        difficulty,
        description,
        weather,
        terrain,
        id,
      ]
    );
    await loadHikes();
  };

  return { hikes, addHike, loadHikes, deleteAllHikes, deleteHike, updateHike };
};
