// utils/fetchAllGames.ts
import axios from "axios";
import { revalidatePath } from "next/cache";

export async function fetchAllGames() {
  try {
    const response = await axios.get("http://localhost:8000/games");
    return response.data;
  } catch (error) {
    console.error("Error fetching all games:", error);
    return null;
  }
}
