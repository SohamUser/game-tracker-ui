import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRightFromCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface GamesCardProps {
  imgUrl: string
  name: string
  gotoUrl: string
}

const GamesCard = (props: GamesCardProps) => {
  return (
    <Card className="group w-full max-w-sm bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700 hover:border-red-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-red-500/20 rounded-2xl overflow-hidden">
      <div className="relative h-56 bg-gradient-to-br from-red-900/20 to-orange-900/20 flex items-center justify-center">
        <Image
          src={props.imgUrl}
          alt={props.name}
          width={420}
          height={220}
          className="rounded-md object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <CardHeader className="pb-0 pt-4 px-5">
        <CardTitle className="text-lg font-bold text-white group-hover:text-red-400 transition-colors duration-300 line-clamp-2">
          {props.name}
        </CardTitle>
      </CardHeader>

      <CardContent className="px-5 pb-5 pt-4">
      <Link
  href={`/game/${encodeURIComponent(props.name)}`}
  className="w-full inline-flex items-center justify-center bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-semibold py-2.5 px-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-red-500/25 transform hover:scale-[1.02] active:scale-95"
>
  View details
  <ArrowUpRightFromCircle className="ml-2 w-5 h-5" />
</Link>

      </CardContent>
    </Card>
  )
}

export default GamesCard
