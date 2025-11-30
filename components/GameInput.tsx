'use client'

import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { useState } from "react"
import { postScrapeGame } from "@/utils/postScrapeGame"
import { useUser } from "@clerk/nextjs"

const GameInput = () => {
  const [link, setLink] = useState("")
  const [loading, setLoading] = useState(false)
  const { user } = useUser()

  const handleTrack = async () => {
    if (!link) return alert("Please paste a Steam link.")
    if (!user) return alert("You must be logged in.")

    const email = user.emailAddresses[0].emailAddress
    setLoading(true)
    const obj = {
      link,email
    }

    try {
      const result = await postScrapeGame(link,email)
      console.log("Game tracked successfully:", result)
      // Optionally: redirect to /game/[name] or show toast
    } catch (error) {
      alert("Failed to track the game.")
    } finally {
      setLoading(false)
      setLink("")
    }
  }

  return (
    <div className="bg-[#1c1c1e] text-white p-6 rounded-xl shadow-lg max-w-4xl w-full mx-auto">
      <h2 className="text-xl font-semibold mb-4">Paste your Steam link to start tracking</h2>
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="https://store.steampowered.com/app/..."
          className="flex-1 bg-[#2a2a2d] border border-[#6c47ff] text-white placeholder-gray-400"
        />
        <Button
          onClick={handleTrack}
          disabled={loading}
          className="bg-[#6c47ff] hover:bg-[#5532e5] text-white font-semibold px-6 py-2 rounded-lg"
        >
          {loading ? "Tracking..." : "Track"}
        </Button>
      </div>
    </div>
  )
}

export default GameInput
