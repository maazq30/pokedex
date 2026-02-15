import Link from "next/link";

const LIMIT = 60;

export default async function Home({ searchParams }) {
  const { page = "1" } = await searchParams;
  const pageNumber = Number(page);
  const offset = (pageNumber - 1) * LIMIT;

  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${LIMIT}&offset=${offset}`
  );
  const data = await res.json();

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 border-b-4 border-red-500 shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex items-center gap-6">
                {/* Pokeball Logo */}
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-700 rounded-full animate-spin-slow"></div>
                  <div className="absolute inset-1 bg-slate-900 rounded-full"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-full border-4 border-slate-900 shadow-lg"></div>
                  </div>
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-900 -translate-y-1/2"></div>
                  <div className="absolute top-1/2 left-1/2 w-6 h-6 bg-white rounded-full border-4 border-slate-900 -translate-x-1/2 -translate-y-1/2 shadow-inner"></div>
                </div>

                <div>
                  <h1 className="text-6xl font-black text-white tracking-tight mb-1">
                    POKÉDEX
                  </h1>
                  <p className="text-red-400 font-bold text-lg tracking-wide">
                    NATIONAL EDITION
                  </p>
                </div>
              </div>

              {/* Stats Badge */}
              <div className="bg-slate-800 px-6 py-3 rounded-xl border-2 border-slate-700 shadow-lg">
                <div className="text-slate-400 text-sm font-bold mb-1">ENTRIES</div>
                <div className="text-3xl font-black text-white">
                  {offset + 1}-{Math.min(offset + LIMIT, 1025)}
                </div>
              </div>
            </div>

            {/* Search Bar Placeholder */}
            <div className="mt-6 bg-slate-800 rounded-xl px-6 py-4 border-2 border-slate-700 flex items-center gap-3 shadow-lg">
              <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text" 
                placeholder="Search Pokémon by name or number..." 
                className="bg-transparent text-white placeholder-slate-500 outline-none flex-1 font-semibold"
                disabled
              />
              <div className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-400 font-bold">COMING SOON</div>
            </div>
          </div>
        </div>

        {/* Pokemon Grid */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {data.results.map((p) => {
              const id = p.url.split("/").at(-2);
              const img = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

              return (
                <Link
                  key={id}
                  href={`/pokemon/${id}`}
                  className="group relative bg-slate-800 rounded-2xl overflow-hidden border-2 border-slate-700 hover:border-red-500 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20"
                >
                  {/* Glowing effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 via-yellow-500/0 to-blue-500/0 group-hover:from-red-500/5 group-hover:via-yellow-500/5 group-hover:to-blue-500/5 transition-all duration-300"></div>

                  {/* Pokemon Number */}
                  <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-sm text-slate-400 text-xs font-black px-2.5 py-1 rounded-lg z-10 border border-slate-700">
                    #{id.padStart(4, "0")}
                  </div>

                  {/* Favorite Star Placeholder */}
                  <div className="absolute top-3 right-3 w-6 h-6 bg-slate-700/50 rounded-full flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>

                  {/* Pokemon Image Container */}
                  <div className="relative aspect-square bg-gradient-to-br from-slate-700/30 to-slate-800/30 p-6">
                    {/* Subtle grid pattern */}
                    <div className="absolute inset-0 opacity-5" style={{
                      backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)',
                      backgroundSize: '50px 50px'
                    }}></div>
                    
                    <img
                      src={img}
                      alt={p.name}
                      className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-300 relative z-10"
                    />

                    {/* Pokeball shadow */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-20 opacity-10">
                      <div className="w-full h-10 bg-white rounded-t-full"></div>
                      <div className="w-full h-10 bg-white rounded-b-full"></div>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full"></div>
                    </div>
                  </div>

                  {/* Pokemon Info */}
                  <div className="p-4 bg-slate-900/50 backdrop-blur-sm relative z-10">
                    <h3 className="text-white font-black text-center capitalize truncate text-base mb-2 group-hover:text-red-400 transition-colors">
                      {p.name}
                    </h3>
                    
                    {/* Mini stats placeholder */}
                    <div className="flex gap-1 justify-center">
                      <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
                      <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
                      <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
                    </div>
                  </div>

                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-transparent group-hover:via-white/10 transition-all duration-500 pointer-events-none"></div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Pagination */}
        <div className="max-w-7xl mx-auto px-4 pb-12">
          <div className="bg-slate-800 rounded-2xl p-6 border-2 border-slate-700 shadow-xl">
            <div className="flex items-center justify-between flex-wrap gap-4">
              {pageNumber > 1 ? (
                <Link
                  href={`/?page=${pageNumber - 1}`}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 border border-blue-500"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </Link>
              ) : (
                <div className="px-6 py-3 bg-slate-700/50 text-slate-500 font-bold rounded-xl border border-slate-600">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Previous
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2">
                <div className="text-slate-400 font-bold">PAGE</div>
                <div className="px-6 py-3 bg-gradient-to-br from-red-500 to-red-600 text-white rounded-xl font-black text-xl border-2 border-red-400 shadow-lg">
                  {pageNumber}
                </div>
                <div className="text-slate-400 font-bold">OF ~17</div>
              </div>

              <Link
                href={`/?page=${pageNumber + 1}`}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 border border-red-400"
              >
                Next
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-900 border-t-2 border-slate-800 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-slate-500 font-semibold">
              Explore all 1,025 Pokémon across 9 generations
            </p>
            <div className="flex justify-center gap-3 mt-4">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        </div>
      </div>

      <style js>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
}