import type { HighScore } from "@/lib/scores/utils";

export function Podium({ scores }: { scores: HighScore[] }) {
  const [first, second, third] = [scores[0], scores[1], scores[2]];

  return (
    <div className="flex items-flex-end justify-center gap-4 py-12">
      {/* Second Place */}
      <div className="flex flex-col items-center">
        <div className="w-24 h-32 bg-gradient-to-b from-slate-400 to-slate-500 rounded-t-lg flex flex-col items-center justify-center text-white shadow-lg">
          <span className="text-4xl font-bold">2</span>
          <span className="text-xs mt-2">2nd</span>
        </div>
        <div className="mt-4 text-center">
          <p className="font-semibold">{second?.username || "—"}</p>
          <p className="text-2xl font-bold text-primary">
            {second?.score || 0}
          </p>
        </div>
      </div>

      {/* First Place */}
      <div className="flex flex-col items-center">
        <div className="w-28 h-40 bg-gradient-to-b from-yellow-300 to-yellow-500 rounded-t-lg flex flex-col items-center justify-center text-white shadow-lg">
          <span className="text-5xl font-bold">1</span>
          <span className="text-sm mt-2">1st</span>
        </div>
        <div className="mt-4 text-center">
          <p className="font-semibold">{first?.username || "—"}</p>
          <p className="text-3xl font-bold text-primary">{first?.score || 0}</p>
        </div>
      </div>

      {/* Third Place */}
      <div className="flex flex-col items-center">
        <div className="w-24 h-28 bg-gradient-to-b from-orange-400 to-orange-600 rounded-t-lg flex flex-col items-center justify-center text-white shadow-lg">
          <span className="text-4xl font-bold">3</span>
          <span className="text-xs mt-2">3rd</span>
        </div>
        <div className="mt-4 text-center">
          <p className="font-semibold">{third?.username || "—"}</p>
          <p className="text-2xl font-bold text-primary">{third?.score || 0}</p>
        </div>
      </div>
    </div>
  );
}
