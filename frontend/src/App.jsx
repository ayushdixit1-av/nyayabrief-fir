import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'

const SAMPLE_FIRS = ['0197/2026', '0197']

const SCENES = [
  '1. Overview',
  '2. Parties',
  '3. Incident',
  '4. Sections',
  '5. Evidence',
  '6. Next Steps',
]

const FIR_0197_DATA = {
  firNo: '0197/2026',
  rawFirNo: '0197',
  district: 'NORTH WEST (DELHI)',
  policeStation: 'MODEL TOWN',
  year: '2026',
  dateFiled: '01/06/2026',
  gdEntry: 'Entry No. 015A • 01/06/2026 03:06 hrs',
  occurrence: 'Sunday, 31/05/2026 at 21:00 hrs',
  infoReceived: '01/06/2026 at 02:55 hrs (Written)',
  place: 'Road between E-210 MCD Colony and Chokor Park MCD Colony, Azadpur, Delhi (Beat No. 10)',
  actSection: 'THE BHARATIYA NYAYA SANHITA (BNS), 2023 — Section 103(1) / 3(5)',
  complainant: 'SI (Sub-Inspector) SATISH KUMAR, PIS No. 16210198, Belt No. D/1414 (PS Model Town)',
  accused: 'UNKNOWN (Col. 7) — Local inquiry identifies Ashu @ Lalu S/o Bhagirath (C-109 Lal Bag, Delhi) & associates',
  investigatingOfficer: 'Insp. SUDHIR KUMAR (Inspector, No. 16090122 / D-4779)',
  recordingOfficer: 'HC SHER SINGH (Head Constable, No. 28010548)',
  contentsSummary: [
    'On 31/05/2026 (GD No. 0062A at 21:50:22), a PCR call was received regarding a young man brought dead at Vinayak Hospital, Derawal Nagar, Model Town.',
    'SI Satish Kumar and HC Pawan (No. 826/NW) reached Vinayak Hospital, where deceased Sahil S/o Surender Singh (age 25, R/o H. No. 7/4, Tomar Colony, Burari) was declared brought dead per MLC No. 2265/2026 following an assault around 09:00 PM at MCD Colony near Pahari Wala Park.',
    'Medical examination noted multiple deep penetrating stab injuries (neck, left chest, infrascapular region, elbow, forearm) and blood-stained clothes. The body was preserved at BJRM Hospital mortuary, Jahangirpuri.',
    'District Crime Team and FSL Rohini inspected the crime scene (road between E-210 MCD Colony and Chokor Park, Azadpur) and sealed exhibits including blood-stained gauze, an empty cigarette box, a knife (~11 inch length) recovered near G-1/5 Model Town 3rd & MCD Store Room, white slippers, a Royal Enfield motorcycle (DL8SDR1742), and an earphone.',
    'Based on the PCR call, MLC, seized exhibits, and local inquiry, offence u/s 103(1)/3(5) BNS was registered at PS Model Town and investigation was entrusted to Insp. Sudhir Kumar.',
  ],
  actionTaken:
    'Case registered under Section 103(1)/3(5) BNS, 2023 and Insp. Sudhir Kumar (No. 16090122) directed to take up the investigation. Computerized copy of FIR provided free of cost to the complainant.',
}

function isMatchingFir(value) {
  const normalized = value.trim().toLowerCase().replace(/^fir\s*#?\s*/i, '')
  return (
    normalized === '0197' ||
    normalized === '197' ||
    normalized === '0197/2026' ||
    normalized === '197/2026'
  )
}

export default function App() {
  const [firNumber, setFirNumber] = useState('')
  const [litScene, setLitScene] = useState(0)
  const [isResultVisible, setIsResultVisible] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const inputRef = useRef(null)
  const videoRef = useRef(null)
  const pdfSectionRef = useRef(null)

  useEffect(() => {
    if (isResultVisible) return
    const timer = setInterval(() => {
      setLitScene((prev) => (prev + 1) % SCENES.length)
    }, 1500)
    return () => clearInterval(timer)
  }, [isResultVisible])

  const previewTag = firNumber.trim() ? `FIR #${firNumber.trim()}` : 'FIR #0197/2026'

  const handleFocusInput = () => {
    inputRef.current?.focus()
  }

  const handleSampleSelect = (sample) => {
    setFirNumber(sample)
    setErrorMsg('')
    inputRef.current?.focus()
  }

  const triggerFirPlayback = () => {
    setErrorMsg('')
    setIsResultVisible(true)
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0
        videoRef.current.play().catch(() => {})
      }
      pdfSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!firNumber.trim()) return

    if (isMatchingFir(firNumber)) {
      triggerFirPlayback()
    } else {
      setIsResultVisible(false)
      setErrorMsg(
        `No record found for "${firNumber.trim()}". Try FIR No. 0197/2026 (or 0197) to play the video and view the FIR PDF.`,
      )
    }
  }

  return (
    <div className="bg-grid-pattern min-h-screen flex flex-col text-[#210c02]">
      <Navbar onNewBrief={handleFocusInput} />

      {/* Hero Section */}
      <section
        id="generator"
        className="mx-auto grid w-full max-w-[1220px] grid-cols-1 items-center gap-11 px-6 pt-14 pb-14 lg:grid-cols-[1.15fr_0.85fr]"
      >
        {/* Left Column */}
        <div>
          <div className="animate-spring-1 mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#fde8e8] px-3.5 py-[7px] text-[0.82rem] font-bold tracking-[0.02em] text-[#c42121]">
            <span>⚖️</span>
            <span>Givingli-Style Legal Experience • Instant Video + UI + Link</span>
          </div>

          <h1 className="animate-spring-2 mb-5 text-[clamp(2.5rem,5.2vw,4.4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#210c02]">
            Turn any{' '}
            <span className="relative inline-block text-[#c42121]">
              FIR number
              <span className="animate-underline-sweep absolute right-0 bottom-0.5 left-0 h-[6px] origin-left rounded-full bg-[#c42121]/22" />
            </span>{' '}
            into a visual brief.
          </h1>

          <p className="animate-spring-3 mb-7 max-w-[540px] text-[1.1rem] leading-relaxed text-[#6b5d56]">
            Enter a First Information Report number below. We automatically
            generate an explainer video, display the official FIR content, and
            provide a downloadable PDF.
          </p>

          <form
            onSubmit={handleSubmit}
            className="animate-spring-4 mb-[18px] flex max-w-[590px] flex-col items-stretch gap-3 rounded-[24px] border-2 border-[#210c02] bg-white p-3.5 shadow-[0_10px_0_#210c02] transition-transform focus-within:-translate-y-0.5 sm:flex-row sm:items-center sm:rounded-full sm:py-2 sm:pr-2 sm:pl-[22px]"
          >
            <input
              ref={inputRef}
              type="text"
              value={firNumber}
              onChange={(e) => {
                setFirNumber(e.target.value)
                if (errorMsg) setErrorMsg('')
              }}
              placeholder="Enter FIR No. (e.g. 0197/2026)"
              autoComplete="off"
              required
              className="font-mono-dm min-w-0 flex-1 border-none bg-transparent text-[1.05rem] font-medium text-[#210c02] outline-none placeholder:text-[#a59891]"
            />
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#c42121] px-[22px] py-3 text-[0.95rem] font-bold text-white shadow-[0_12px_30px_rgba(196,33,33,0.18)] transition-all hover:-translate-y-0.5 hover:bg-[#9e1818] active:scale-[0.97]"
            >
              Generate Video &amp; UI →
            </button>
          </form>

          <div className="animate-spring-5 mt-3.5 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[0.84rem] font-bold text-[#6b5d56]">
              Try FIR No:
            </span>
            {SAMPLE_FIRS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => handleSampleSelect(sample)}
                className="font-mono-dm cursor-pointer rounded-full border border-[#210c02]/10 bg-[#f0ebe2] px-3 py-1.5 text-[0.82rem] font-medium text-[#210c02] transition-all hover:-translate-y-0.5 hover:bg-[#210c02] hover:text-white"
              >
                {sample}
              </button>
            ))}
          </div>

          {errorMsg && (
            <div className="mt-5 flex max-w-[590px] flex-wrap items-center justify-between gap-3 rounded-[20px] border-2 border-[#210c02] bg-white px-5 py-3.5 text-sm font-semibold text-[#c42121] shadow-[0_6px_0_#210c02]">
              <span>{errorMsg}</span>
              <button
                type="button"
                onClick={() => {
                  setFirNumber('0197/2026')
                  triggerFirPlayback()
                }}
                className="cursor-pointer rounded-full bg-[#210c02] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#3b1908]"
              >
                Load 0197/2026
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Visual Mockup Card / Live Video Player */}
        <div className="animate-pop-in group relative flex min-h-[430px] items-center justify-center px-6 py-9">
          <div className="animate-float-1 absolute top-0.5 left-3 z-10 -rotate-4 rounded-full border-2 border-[#210c02] bg-[#fef3c7] px-[13px] py-[7px] text-[0.78rem] font-bold shadow-[0_5px_0_#210c02]">
            🎬 HD Video Ready
          </div>
          <div className="animate-float-2 absolute bottom-1 left-4 z-10 rotate-3 rounded-full border-2 border-[#210c02] bg-[#dcfce7] px-[13px] py-[7px] text-[0.78rem] font-bold shadow-[0_5px_0_#210c02]">
            📄 FIR PDF Included
          </div>
          <div className="animate-float-3 absolute right-2 bottom-3.5 z-10 -rotate-3 rounded-full border-2 border-[#210c02] bg-[#e0f2fe] px-[13px] py-[7px] text-[0.78rem] font-bold shadow-[0_5px_0_#210c02]">
            📜 BNS 103(1)/3(5)
          </div>

          <div className="relative z-[2] w-full max-w-[420px] rounded-[28px] border-[2.5px] border-[#210c02] bg-white p-6 shadow-[12px_12px_0_#c42121] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:-rotate-1 group-hover:shadow-[16px_18px_0_#c42121]">
            <div className="mb-[18px] flex items-center justify-between">
              <span className="rounded-full bg-[#fde8e8] px-2.5 py-[5px] text-[0.75rem] font-extrabold tracking-[0.04em] text-[#c42121] uppercase">
                {isResultVisible ? 'Now Playing' : 'Live Case Card'}
              </span>
              <span className="font-mono-dm text-[0.82rem] font-bold text-[#210c02]">
                {previewTag}
              </span>
            </div>

            {isResultVisible ? (
              <div className="mb-4 overflow-hidden rounded-[20px] border-2 border-[#210c02] bg-black">
                <video
                  ref={videoRef}
                  src="/fir-video.mp4"
                  controls
                  autoPlay
                  playsInline
                  className="aspect-video w-full bg-black object-contain"
                />
              </div>
            ) : (
              <div className="relative mb-4 overflow-hidden rounded-[20px] bg-[#210c02] p-[22px] text-[#fcfaf4]">
                <div className="pointer-events-none absolute -top-10 -right-10 h-[140px] w-[140px] rounded-full bg-[#c42121]/28" />
                <div className="animate-pulse-ring mb-3.5 grid h-11 w-11 place-items-center rounded-full bg-[#c42121] text-base text-white">
                  ▶
                </div>
                <div className="text-[0.78rem] tracking-[0.06em] uppercase opacity-75">
                  6-Scene Legal Story
                </div>
                <div className="mt-1 text-[1.25rem] font-extrabold">
                  Case Brief &amp; Client Video
                </div>
                <div className="mt-1.5 text-[0.85rem] opacity-82">
                  Plain-language breakdown of charges, evidence, and next steps.
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2">
              {SCENES.map((scene, idx) => {
                const isLit = idx === litScene
                return (
                  <button
                    key={scene}
                    type="button"
                    onClick={() => setLitScene(idx)}
                    className={`cursor-pointer rounded-[12px] border-[1.5px] px-2 py-[9px] text-center text-[0.74rem] font-bold transition-all duration-200 ${
                      isLit
                        ? '-translate-y-0.5 scale-[1.04] border-[#210c02] bg-[#c42121] text-white'
                        : 'border-[#210c02]/10 bg-[#fcfaf4] text-[#210c02] hover:border-[#210c02]/30'
                    }`}
                  >
                    {scene}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PDF Content + Download Section (Shown when FIR 0197/2026 is submitted) */}
      {isResultVisible && (
        <section
          ref={pdfSectionRef}
          className="mx-auto w-full max-w-[1220px] px-6 pb-16"
        >
          <div className="rounded-[28px] border-[2.5px] border-[#210c02] bg-white p-6 shadow-[10px_10px_0_#210c02] sm:p-8">
            {/* Header + Download Button */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#210c02]/10 pb-5">
              <div>
                <span className="inline-block rounded-full bg-[#fde8e8] px-3 py-1 text-xs font-extrabold tracking-wider text-[#c42121] uppercase">
                  Official FIR Document (Section 173 B.N.S.S.)
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#210c02]">
                  FIR No. {FIR_0197_DATA.firNo} — PS {FIR_0197_DATA.policeStation}
                </h2>
                <p className="mt-0.5 text-sm font-medium text-[#6b5d56]">
                  {FIR_0197_DATA.district} &middot; {FIR_0197_DATA.actSection}
                </p>
              </div>

              <a
                href="/FIR-I.I.F.-I.pdf"
                download="FIR-0197-2026-Model-Town.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c42121] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(196,33,33,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#9e1818]"
              >
                ⬇ Download FIR PDF
              </a>
            </div>

            {/* Metadata Grid */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-[#210c02]/10 bg-[#fcfaf4] p-4">
                <div className="text-[0.72rem] font-bold tracking-wider text-[#6b5d56] uppercase">
                  District &amp; Police Station
                </div>
                <div className="mt-1 text-sm font-bold text-[#210c02]">
                  {FIR_0197_DATA.district} — PS {FIR_0197_DATA.policeStation}
                </div>
              </div>

              <div className="rounded-2xl border border-[#210c02]/10 bg-[#fcfaf4] p-4">
                <div className="text-[0.72rem] font-bold tracking-wider text-[#6b5d56] uppercase">
                  Date &amp; GD Reference
                </div>
                <div className="mt-1 text-sm font-bold text-[#210c02]">
                  {FIR_0197_DATA.dateFiled} ({FIR_0197_DATA.gdEntry})
                </div>
              </div>

              <div className="rounded-2xl border border-[#210c02]/10 bg-[#fcfaf4] p-4">
                <div className="text-[0.72rem] font-bold tracking-wider text-[#6b5d56] uppercase">
                  Occurrence of Offence
                </div>
                <div className="mt-1 text-sm font-bold text-[#210c02]">
                  {FIR_0197_DATA.occurrence}
                </div>
              </div>

              <div className="rounded-2xl border border-[#210c02]/10 bg-[#fcfaf4] p-4 sm:col-span-2 lg:col-span-2">
                <div className="text-[0.72rem] font-bold tracking-wider text-[#6b5d56] uppercase">
                  Place of Occurrence
                </div>
                <div className="mt-1 text-sm font-bold text-[#210c02]">
                  {FIR_0197_DATA.place}
                </div>
              </div>

              <div className="rounded-2xl border border-[#210c02]/10 bg-[#fcfaf4] p-4">
                <div className="text-[0.72rem] font-bold tracking-wider text-[#6b5d56] uppercase">
                  Information Received
                </div>
                <div className="mt-1 text-sm font-bold text-[#210c02]">
                  {FIR_0197_DATA.infoReceived}
                </div>
              </div>
            </div>

            {/* Parties & Officers */}
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-[#210c02]/10 bg-[#f0ebe2]/60 p-4">
                <div className="text-[0.72rem] font-bold tracking-wider text-[#6b5d56] uppercase">
                  Complainant / Informant
                </div>
                <div className="mt-1 text-sm font-semibold text-[#210c02]">
                  {FIR_0197_DATA.complainant}
                </div>
              </div>

              <div className="rounded-2xl border border-[#210c02]/10 bg-[#f0ebe2]/60 p-4">
                <div className="text-[0.72rem] font-bold tracking-wider text-[#6b5d56] uppercase">
                  Suspect / Accused Details
                </div>
                <div className="mt-1 text-sm font-semibold text-[#210c02]">
                  {FIR_0197_DATA.accused}
                </div>
              </div>

              <div className="rounded-2xl border border-[#210c02]/10 bg-[#f0ebe2]/60 p-4">
                <div className="text-[0.72rem] font-bold tracking-wider text-[#6b5d56] uppercase">
                  Investigating Officer (I.O.)
                </div>
                <div className="mt-1 text-sm font-semibold text-[#210c02]">
                  {FIR_0197_DATA.investigatingOfficer}
                </div>
              </div>

              <div className="rounded-2xl border border-[#210c02]/10 bg-[#f0ebe2]/60 p-4">
                <div className="text-[0.72rem] font-bold tracking-wider text-[#6b5d56] uppercase">
                  Recording Officer
                </div>
                <div className="mt-1 text-sm font-semibold text-[#210c02]">
                  {FIR_0197_DATA.recordingOfficer}
                </div>
              </div>
            </div>

            {/* Section 12 F.I.R. Contents */}
            <div className="mt-6 rounded-2xl border-2 border-[#210c02]/15 bg-[#fcfaf4] p-5">
              <h3 className="text-base font-extrabold text-[#210c02]">
                12. F.I.R. Contents (Summary from PDF)
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#210c02]/90">
                {FIR_0197_DATA.contentsSummary.map((point, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-mono-dm mt-0.5 text-xs font-bold text-[#c42121]">
                      0{idx + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 13 Action Taken */}
            <div className="mt-4 rounded-2xl border border-[#210c02]/10 bg-[#fde8e8]/60 p-4">
              <div className="text-[0.72rem] font-bold tracking-wider text-[#c42121] uppercase">
                13. Action Taken
              </div>
              <p className="mt-1 text-sm font-medium text-[#210c02]">
                {FIR_0197_DATA.actionTaken}
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
