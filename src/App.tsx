/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Moon, Star, Sparkles, Gift, ArrowDown } from "lucide-react";
import image1 from "./img1.png";
import image2 from "./img2.png";
import image3 from "./img3.png";
import image4 from "./img4.png";
import image5 from "./tes.png";

const segments = [
  { label: "100K", color: "#064e3b", textColor: "#fbbf24" },
  { label: "ZONK!", color: "#fbbf24", textColor: "#064e3b" },
  { label: "-1JT", color: "#064e3b", textColor: "#fbbf24" },
  { label: "COBA LAGI", color: "#fbbf24", textColor: "#064e3b" },
  { label: "20K", color: "#064e3b", textColor: "#fbbf24" },
  { label: "MAAF YA", color: "#fbbf24", textColor: "#064e3b" },
  { label: "1K", color: "#064e3b", textColor: "#fbbf24" },
  { label: "KOSONG", color: "#fbbf24", textColor: "#064e3b" },
];

export default function App() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [result, setResult] = useState<(typeof segments)[0] | null>(null);

  const spin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setShowModal(false);

    // Zonk indices: 1, 3, 5, 7 (These are the 0 / zonk segments)
    const zonkIndices = [1, 3, 5, 7];
    const targetIndex =
      zonkIndices[Math.floor(Math.random() * zonkIndices.length)];

    // Random offset within the segment to make it look natural (-15 to 15 degrees)
    const offset = (Math.random() - 0.5) * 30;

    const baseSpins = 6 * 360; // 6 full spins
    const targetPos = 360 - targetIndex * 45 + offset;

    const currentRot = rotation;
    const remainder = currentRot % 360;
    let nextRot = currentRot - remainder + targetPos;
    if (nextRot < currentRot) {
      nextRot += 360;
    }
    nextRot += baseSpins;

    setRotation(nextRot);

    setTimeout(() => {
      setIsSpinning(false);
      setResult(segments[targetIndex]);
      setShowModal(true);
    }, 5000); // 5 seconds spin
  };

  return (
    <div className="min-h-screen bg-[#022c22] text-emerald-50 font-sans overflow-hidden relative flex flex-col items-center justify-center p-4">
      {/* Islamic Geometric Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fbbf24' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>

      {/* Background Ambient Lights */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-emerald-800 rounded-full mix-blend-screen filter blur-[120px] opacity-40"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-amber-900 rounded-full mix-blend-screen filter blur-[120px] opacity-30"></div>

        {/* Decorative Elements */}
        <Moon
          className="absolute top-12 left-2 text-amber-400/30 w-32 h-32 animate-float"
          strokeWidth={1}
        />

        <img
          src={image5}
          alt=""
          className="absolute rounded-2xl  object-cover top-1/2 right-12 text-amber-400/30 w-40 h-40 animate-left-right"
          strokeWidth={1}
        />
        <Star
          className="absolute top-24 right-20 text-amber-400/40 w-10 h-10 animate-float-delayed"
          strokeWidth={1.5}
        />
        <Star
          className="absolute bottom-32 left-24 text-amber-400/30 w-16 h-16 animate-float"
          strokeWidth={1}
        />
        <Sparkles
          className="absolute top-1/2 right-12 text-amber-400/20 w-20 h-20 animate-float-delayed"
          strokeWidth={1}
        />
        <Sparkles
          className="absolute top-1/2 left-12 text-amber-400/20 w-20 h-20 animate-float-delayed"
          strokeWidth={1}
        />
      </div>

      {/* Header */}
      <div className="z-10 text-center mb-10">
        <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/50 border border-emerald-700/50 text-emerald-300 text-sm font-medium mb-4 backdrop-blur-sm">
          <Gift className="w-4 h-4" />
          <span>Spesial Idul Fitri 1447 H</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-amber-200 to-amber-500 mb-2 drop-shadow-sm">
          JEKA Bagi-Bagi THR
        </h1>

        <div className="grid grid-cols-2 gap-6 py-10">
          <img
            src={image1}
            alt=""
            className=" rounded-2xl  object-cover top-12 right-12 text-amber-400/30 w-full h-40 animate-float"
            strokeWidth={1}
          />

          <img
            src={image2}
            alt=""
            className=" rounded-2xl  object-cover top-12 left-12 text-amber-400/30 w-full h-40 animate-float"
            strokeWidth={1}
          />

          <img
            src={image3}
            alt=""
            className=" rounded-2xl  object-cover top-32 left-12 text-amber-400/30 w-full h-40 animate-float"
            strokeWidth={1}
          />
          <img
            src={image4}
            alt=""
            className=" rounded-2xl  object-cover top-32 right-12 text-amber-400/30 w-full h-40 animate-float"
            strokeWidth={1}
          />
        </div>
        <p className="text-lg  text-emerald-200/80 max-w-lg mx-auto">
          Putar roda keberuntunganmu dan dapatkan THR jutaan rupiah!
        </p>
        <p className="text-lg  text-emerald-200/80 max-w-lg mx-auto">
          (Yang dapat ss setelah itu kirim ke thareq untuk claim thr)
        </p>
      </div>

      {/* Wheel Container */}
      <div className="relative mt-24 z-10 w-full max-w-[340px] md:max-w-[420px] aspect-square">
        {/* Pointer */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
          <svg
            width="46"
            height="60"
            viewBox="0 0 40 55"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 55L0 20C0 8.95431 8.95431 0 20 0C31.0457 0 40 8.95431 40 20L20 55Z"
              fill="#fef3c7"
            />
            <path
              d="M20 50L5 20C5 11.7157 11.7157 5 20 5C28.2843 5 35 11.7157 35 20L20 50Z"
              fill="#f59e0b"
            />
            <circle cx="20" cy="18" r="6" fill="#78350f" />
          </svg>
        </div>

        {/* Wheel */}
        <div className="w-full h-full rounded-full border-[12px] border-amber-500 shadow-[0_0_50px_rgba(245,158,11,0.2),inset_0_0_20px_rgba(0,0,0,0.5)] relative overflow-hidden bg-emerald-950">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <g
              transform={`rotate(${-112.5 + rotation} 200 200)`}
              style={{
                transition: isSpinning
                  ? "transform 5s cubic-bezier(0.2, 0.8, 0.1, 1)"
                  : "none",
              }}
            >
              {segments.map((seg, i) => {
                const angle = 360 / 8;
                const startAngle = i * angle;
                const endAngle = startAngle + angle;
                const x1 = 200 + 200 * Math.cos((Math.PI * startAngle) / 180);
                const y1 = 200 + 200 * Math.sin((Math.PI * startAngle) / 180);
                const x2 = 200 + 200 * Math.cos((Math.PI * endAngle) / 180);
                const y2 = 200 + 200 * Math.sin((Math.PI * endAngle) / 180);
                const pathData = `M 200 200 L ${x1} ${y1} A 200 200 0 0 1 ${x2} ${y2} Z`;

                return (
                  <g key={i}>
                    <path
                      d={pathData}
                      fill={seg.color}
                      stroke="#b45309"
                      strokeWidth="2"
                    />
                    <text
                      x="200"
                      y="55"
                      fill={seg.textColor}
                      fontSize={seg.label.length > 5 ? "20" : "32"}
                      fontWeight="900"
                      textAnchor="middle"
                      transform={`rotate(${startAngle + angle / 2 + 90} 200 200)`}
                      className="font-sans"
                    >
                      {seg.label}
                    </text>
                  </g>
                );
              })}
              {/* Inner decorative circle */}
              <circle
                cx="200"
                cy="200"
                r="185"
                fill="none"
                stroke="#fcd34d"
                strokeWidth="2"
                strokeDasharray="10 10"
                opacity="0.5"
              />
              {/* Outer decorative dots */}
              <circle
                cx="200"
                cy="200"
                r="192"
                fill="none"
                stroke="#fef3c7"
                strokeWidth="6"
                strokeDasharray="0 50.265"
                strokeLinecap="round"
                opacity="0.8"
              />
            </g>
          </svg>

          {/* Center Hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-br from-amber-200 to-amber-500 rounded-full border-4 border-emerald-950 shadow-[0_4px_10px_rgba(0,0,0,0.5)] flex items-center justify-center z-10">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-100 to-amber-300 rounded-full shadow-inner"></div>
          </div>
        </div>
      </div>

      {/* Button */}
      <button
        onClick={spin}
        disabled={isSpinning}
        className="mt-12 z-10 px-10 py-4 bg-gradient-to-b from-amber-300 to-amber-500 text-emerald-950 font-black text-xl rounded-full shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 uppercase tracking-widest border-b-4 border-amber-600"
      >
        {isSpinning ? "Memutar..." : "Putar Ayeuna"}
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/80 backdrop-blur-md">
          <div className="bg-emerald-900 border border-amber-500/30 rounded-[2rem] p-8 max-w-sm w-full text-center shadow-2xl relative overflow-hidden animate-modal">
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-24 h-24 bg-amber-500/10 rounded-br-full"></div>
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-amber-500/10 rounded-tl-full"></div>

            <div className="relative z-10">
              <div className="w-20 h-20 mx-auto bg-emerald-950 rounded-full flex items-center justify-center mb-6 border-4 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                <span className="text-3xl">:(</span>
              </div>

              <h2 className="text-3xl font-serif text-amber-400 mb-2">
                Yahhh...
              </h2>
              <p className="text-lg text-emerald-100 mb-6">
                Kamu mendapatkan:
                <br />
                <span className="text-4xl font-black text-white block mt-3 tracking-wide">
                  {result?.label}
                </span>
              </p>

              <div className="bg-emerald-950/50 rounded-2xl p-4 mb-8 border border-emerald-800/50">
                <p className="text-emerald-300 text-sm italic">
                  "Mungkin belum rezekinya, coba lagi tahun depan ya! Selamat
                  Hari Raya Idul Fitri. (thareq hanne)"
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="px-8 py-3 bg-amber-400 text-emerald-950 font-bold rounded-full hover:bg-amber-300 transition-colors w-full shadow-lg"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
