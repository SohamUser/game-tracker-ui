import GameInput from '@/components/GameInput'
import GamesCard from '@/components/GamesCard'
import { auth, currentUser } from '@clerk/nextjs/server'
import { fetchAllGames } from '@/utils/getAllGames'
import React from 'react'

const AllGames = async () => {
  const { userId } = await auth()
  if (!userId) console.log("no auth")

  const games = await fetchAllGames()
    
  const currUser = await currentUser()
  const currentEmail = currUser?.emailAddresses[0].emailAddress

  // Filter games by current user's email
//   const userGames = games?.filter((entry: any) => entry.email === currentEmail)
   
  return (
    <>
      <div className="m-8">
        <GameInput />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-8">
        {games && games.length > 0 ? (
          games.map((entry: any, index: number) => (
            <GamesCard
              key={index}
              name={entry.game.name}
              imgUrl={entry.game.image}
              gotoUrl={entry.game.url}
            />
          ))
        ) : (
          <p className="text-white col-span-full">No games tracked yet.</p>
        )}
      </div>
    </>
  )
}

export default AllGames
