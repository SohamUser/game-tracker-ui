import type React from "react"
import { CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card"
import Image from "next/image"

interface FeaturesCardProps {
  header: string
  content: string
  footer: string
  image: string
}

const FeaturesCard: React.FC<FeaturesCardProps> = ({ header, content, footer, image }) => {
  return (
    <div className="group h-full">
      <div className="relative h-full overflow-hidden rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-purple-500/20">
        {/* Background gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-cyan-600/0 group-hover:from-purple-600/10 group-hover:to-cyan-600/5 transition-all duration-300"></div>

        {/* Image Container */}
        <div className="relative w-full h-40 overflow-hidden bg-slate-950">
          <Image
            src={image || "/placeholder.svg"}
            alt={header}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
        </div>

        {/* Content Container */}
        <div className="relative p-6 space-y-4">
          <CardHeader className="p-0">
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent leading-tight">
              {header}
            </CardTitle>
          </CardHeader>

          <CardContent className="p-0 text-purple-100 text-base leading-relaxed">{content}</CardContent>

          <CardFooter className="p-0 pt-2">
            <span className="text-xs font-medium text-cyan-300/70 uppercase tracking-wider">{footer}</span>
          </CardFooter>
        </div>
      </div>
    </div>
  )
}

export default FeaturesCard
