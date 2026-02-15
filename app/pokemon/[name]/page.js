import Link from "next/link";

export default async function PokemonPage({ params }) {
  const { name } = await params;

  if (!name) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-slate-800 rounded-3xl p-12 shadow-2xl border-2 border-red-500">
          <h1 className="text-4xl font-black text-red-500">Invalid Pokémon</h1>
        </div>
      </div>
    );
  }

  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
  );

  if (!res.ok) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-slate-800 rounded-3xl p-12 shadow-2xl border-2 border-red-500 text-center">
          <h1 className="text-4xl font-black text-red-500 mb-4">Pokémon not found</h1>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            ← Back to Pokédex
          </Link>
        </div>
      </div>
    );
  }

  const p = await res.json();

  const typeColors = {
    normal: { gradient: "from-gray-400 via-gray-500 to-gray-600", accent: "gray-500" },
    fire: { gradient: "from-orange-400 via-red-500 to-red-600", accent: "red-500" },
    water: { gradient: "from-blue-400 via-blue-500 to-blue-600", accent: "blue-500" },
    electric: { gradient: "from-yellow-300 via-yellow-400 to-amber-500", accent: "yellow-400" },
    grass: { gradient: "from-green-400 via-green-500 to-emerald-600", accent: "green-500" },
    ice: { gradient: "from-cyan-300 via-cyan-400 to-blue-400", accent: "cyan-400" },
    fighting: { gradient: "from-red-500 via-red-600 to-orange-700", accent: "red-600" },
    poison: { gradient: "from-purple-500 via-purple-600 to-violet-700", accent: "purple-600" },
    ground: { gradient: "from-yellow-500 via-amber-600 to-orange-600", accent: "amber-600" },
    flying: { gradient: "from-indigo-300 via-sky-400 to-blue-400", accent: "sky-400" },
    psychic: { gradient: "from-pink-400 via-pink-500 to-purple-600", accent: "pink-500" },
    bug: { gradient: "from-lime-400 via-green-500 to-emerald-600", accent: "green-500" },
    rock: { gradient: "from-yellow-600 via-amber-700 to-stone-700", accent: "amber-700" },
    ghost: { gradient: "from-purple-600 via-violet-700 to-indigo-800", accent: "purple-700" },
    dragon: { gradient: "from-indigo-500 via-purple-600 to-violet-700", accent: "purple-600" },
    dark: { gradient: "from-gray-600 via-gray-800 to-slate-900", accent: "gray-700" },
    steel: { gradient: "from-slate-400 via-gray-500 to-zinc-600", accent: "slate-500" },
    fairy: { gradient: "from-pink-300 via-pink-400 to-rose-500", accent: "pink-400" },
  };

  const primaryType = p.types[0].type.name;
  const typeStyle = typeColors[primaryType] || typeColors.normal;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/80 border-b border-slate-700/50 shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors group"
          >
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-semibold">Back to Pokédex</span>
          </Link>
          <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${typeStyle.gradient} text-white font-bold text-sm shadow-lg`}>
            #{String(p.id).padStart(3, "0")}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className={`relative bg-gradient-to-br ${typeStyle.gradient} rounded-3xl p-8 shadow-2xl`}>
              <div className="absolute inset-0 bg-black/10 rounded-3xl"></div>
              <div className="relative">
                <img
                  src={p.sprites.other["official-artwork"].front_default}
                  alt={p.name}
                  className="w-full h-auto drop-shadow-2xl"
                />
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h1 className="text-5xl font-black text-white capitalize mb-4 tracking-tight">
                {p.name}
              </h1>
              <div className="flex flex-wrap gap-2 mb-6">
                {p.types.map((t) => {
                  const tStyle = typeColors[t.type.name] || typeColors.normal;
                  return (
                    <span
                      key={t.type.name}
                      className={`px-4 py-2 rounded-full bg-gradient-to-r ${tStyle.gradient} text-white font-bold text-sm uppercase tracking-wide shadow-md`}
                    >
                      {t.type.name}
                    </span>
                  );
                })}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900/70 rounded-xl p-4 border border-slate-700/50">
                  <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Height</div>
                  <div className="text-2xl font-bold text-white">{(p.height / 10).toFixed(1)}m</div>
                </div>
                <div className="bg-slate-900/70 rounded-xl p-4 border border-slate-700/50">
                  <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Weight</div>
                  <div className="text-2xl font-bold text-white">{(p.weight / 10).toFixed(1)}kg</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
                <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${typeStyle.gradient}`}></div>
                Base Stats
              </h2>
              <div className="space-y-4">
                {p.stats.map((stat) => {
                  const percentage = Math.min((stat.base_stat / 200) * 100, 100);
                  return (
                    <div key={stat.stat.name}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-300 font-semibold capitalize text-sm">
                          {stat.stat.name.replace("-", " ")}
                        </span>
                        <span className="text-white font-bold text-lg tabular-nums">
                          {stat.base_stat}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-900/50 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${typeStyle.gradient} rounded-full transition-all duration-700 ease-out`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
                <div className="pt-4 mt-2 border-t border-slate-700/50">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-bold text-lg">Total</span>
                    <span className={`text-3xl font-black bg-gradient-to-r ${typeStyle.gradient} bg-clip-text text-transparent tabular-nums`}>
                      {p.stats.reduce((sum, stat) => sum + stat.base_stat, 0)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
                <h2 className="text-xl font-black text-white mb-4 flex items-center gap-3">
                  <div className={`w-1 h-6 rounded-full bg-${typeStyle.accent}`}></div>
                  Abilities
                </h2>
                <div className="space-y-2">
                  {p.abilities.map((ability) => (
                    <div
                      key={ability.ability.name}
                      className={`p-3 rounded-lg border ${
                        ability.is_hidden
                          ? 'bg-purple-900/30 border-purple-500/50'
                          : 'bg-slate-900/50 border-slate-700/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-white font-semibold capitalize text-sm">
                          {ability.ability.name.replace("-", " ")}
                        </span>
                        {ability.is_hidden && (
                          <span className="text-xs bg-purple-500 text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">
                            Hidden
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
                <h2 className="text-xl font-black text-white mb-4 flex items-center gap-3">
                  <div className={`w-1 h-6 rounded-full bg-${typeStyle.accent}`}></div>
                  Info
                </h2>
                <div className="space-y-3">
                  <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                    <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Base Experience</div>
                    <div className="text-white font-bold text-xl tabular-nums">{p.base_experience || "N/A"}</div>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                    <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Total Moves</div>
                    <div className="text-white font-bold text-xl tabular-nums">{p.moves.length}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
              <h2 className="text-xl font-black text-white mb-4 flex items-center gap-3">
                <div className={`w-1 h-6 rounded-full bg-${typeStyle.accent}`}></div>
                Sprites
              </h2>
              <div className="grid grid-cols-4 gap-3">
                {p.sprites.front_default && (
                  <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50 hover:border-slate-500 transition-colors">
                    <img src={p.sprites.front_default} alt="Front" className="w-full h-auto" />
                    <div className="text-center text-slate-400 text-xs mt-2 font-medium">Front</div>
                  </div>
                )}
                {p.sprites.back_default && (
                  <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50 hover:border-slate-500 transition-colors">
                    <img src={p.sprites.back_default} alt="Back" className="w-full h-auto" />
                    <div className="text-center text-slate-400 text-xs mt-2 font-medium">Back</div>
                  </div>
                )}
                {p.sprites.front_shiny && (
                  <div className="bg-slate-900/50 rounded-lg p-3 border border-yellow-500/50 hover:border-yellow-400 transition-colors relative">
                    <div className="absolute top-2 right-2 text-yellow-400 text-xs">✨</div>
                    <img src={p.sprites.front_shiny} alt="Shiny" className="w-full h-auto" />
                    <div className="text-center text-yellow-400 text-xs mt-2 font-medium">Shiny</div>
                  </div>
                )}
                {p.sprites.back_shiny && (
                  <div className="bg-slate-900/50 rounded-lg p-3 border border-yellow-500/50 hover:border-yellow-400 transition-colors relative">
                    <div className="absolute top-2 right-2 text-yellow-400 text-xs">✨</div>
                    <img src={p.sprites.back_shiny} alt="Shiny Back" className="w-full h-auto" />
                    <div className="text-center text-yellow-400 text-xs mt-2 font-medium">Shiny Back</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}