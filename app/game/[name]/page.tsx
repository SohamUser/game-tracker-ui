import { GamePriceChart } from "@/components/GamePriceChart"
import { fetchGameByName } from "@/utils/fetchGameByName"
import { currentUser } from "@clerk/nextjs/server"
import Image from "next/image"
import Link from "next/link"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default async function Page({ params }: { params: { name: string } }) {
  const user = await currentUser()
  const email = user?.emailAddresses[0].emailAddress

  const gameName = await decodeURIComponent(params.name)
  const details = await fetchGameByName(email as string, gameName)

  if (!details) {
    return <div className="text-red-500 p-6">Game not found.</div>
  }

  return (
    <div className="max-w-5xl mx-auto p-6 text-white space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">{details.game_name}</h1>

      {/* Game Info */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <Image
          src={details.image}
          alt={details.game_name}
          width={400}
          height={200}
          className="rounded-xl shadow-lg border border-slate-700"
        />

        <div className="space-y-2 text-slate-300 text-sm md:text-base">
          <p><span className="font-semibold text-white">Platform:</span> {details.platform}</p>
          <p><span className="font-semibold text-white">Price:</span> {details.price}</p>
          <p><span className="font-semibold text-white">Release Date:</span> {details.release_date}</p>
          <p><span className="font-semibold text-white">Last Updated:</span> {new Date(details.last_updated).toLocaleString()}</p>

          <Link
            href={details.url}
            target="_blank"
            className="inline-block mt-4 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 px-4 py-2 rounded-lg text-white font-medium transition"
          >
            View on Steam
          </Link>
        </div>
      </div>

      {/* Game Description */}
      <div>
        <h2 className="text-2xl font-semibold mt-6 mb-2">Description</h2>
        <p className="text-gray-300 leading-relaxed">{details.description}</p>
      </div>

      {/* Price History Table + Chart */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Price History</h2>

        <div className="rounded-xl border border-slate-700 overflow-hidden shadow-sm bg-neutral-900">
          <Table>
            <TableCaption className="text-slate-400 pt-4 pb-1">Historical price updates</TableCaption>
            <TableHeader className="bg-neutral-700 text-slate-200">
              <TableRow>
                <TableHead className="px-4 py-3">Date</TableHead>
                <TableHead className="px-4 py-3 text-right">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {details.price_history.map((entry: any, i: number) => (
                <TableRow
                  key={i}
                  className="hover:bg-neutral-800 transition duration-200"
                >
                  <TableCell className="px-4 py-3 text-white/90 text-sm">
                    {new Date(entry.date).toLocaleString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-right text-green-400 font-medium">
                    {entry.price}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Chart below table */}
        <div className="mt-8">
          <GamePriceChart price_history={details.price_history} />
        </div>
      </div>
    </div>
  )
}
