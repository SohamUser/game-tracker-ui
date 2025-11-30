import ContentCards from "@/components/ContentCards"
import HeroSection from "@/components/HeroSection"
import ImageSection from "@/components/ImageSection"

export default function Home() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
        {/* Hero and Image Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <HeroSection />
          <ImageSection />
        </div>

        {/* Content Cards Section */}
        <div className="px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <ContentCards />
        </div>

        {/* <div className="grid grid-rows-1 gap-4 pt-4">
          <GameInput />
        </div> */}
      </div>
    </>
  )
}
