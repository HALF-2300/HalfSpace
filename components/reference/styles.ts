/** Button styles, usable in server and client components alike. */
export const main = 'min-h-12 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 font-bold text-white hover:from-purple-500 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50'
export const plain = 'min-h-12 rounded-xl border border-white/25 px-5 font-semibold text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white'
export const chip = (on: boolean) => `min-h-11 rounded-full border px-4 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${on ? 'border-purple-300 bg-purple-600/60 font-semibold text-white' : 'border-white/25 text-gray-200 hover:bg-white/10'}`
