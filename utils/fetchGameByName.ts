// utils/fetchGameByName.ts

export async function fetchGameByName(email: string, name: string) {
    try {
      const res = await fetch(
        `http://localhost:8000/track/price?email=${email}&name=${name}`,
        {
          cache: "no-store", // disable caching to always get latest info
        }
      );
  
      if (!res.ok) {
        throw new Error(`Failed to fetch game: ${res.statusText}`);
      }
  
      const game = await res.json();
      return game;
    } catch (error) {
      console.error("Error fetching game:", error);
      return null;
    }
  }
  