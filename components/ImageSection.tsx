import Image from "next/image"

const ImageSection = () => {
  return (
    <div className="flex justify-center items-center py-8 lg:py-0">
      <div className="relative w-full max-w-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 blur-2xl rounded-2xl"></div>
        <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-1 rounded-2xl overflow-hidden shadow-2xl">
          <div className="relative w-full aspect-video rounded-xl overflow-hidden">
            <Image
              src="https://imgs.search.brave.com/7nxMVEVPYgXGynfDU2SlwElKcSz5EgXPdEgbLaW70Qk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDI1MTQ0/ODEuanBn"
              alt="God of War"
              fill
              className="object-cover hover:scale-110 transition-transform duration-500"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ImageSection
