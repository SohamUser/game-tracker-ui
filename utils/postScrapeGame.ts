// utils/postScrapeGame.ts
import axios from "axios"


export async function postScrapeGame( url: string, email: string) {
  try {
    const res = await axios.post("http://localhost:8000/scrape", {url,email})
    return res.data
  } catch (error) {
    console.error("Error posting scrape request:", error)
    return null
  }
}
