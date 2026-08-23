import Link from "next/link";

const samplePosts = [
  {
    date: "23 AUG 2026",
    title: "The quiet machinery of an ordinary day",
    excerpt: "Notes on repetition, attention, and the small systems that keep a life moving.",
  },
  {
    date: "17 AUG 2026",
    title: "Things I learned by making it badly",
    excerpt: "A rough list of wrong turns that turned out to be useful.",
  },
  {
    date: "02 AUG 2026",
    title: "Leave some edges unfinished",
    excerpt: "Polish can erase the evidence that a person was here.",
  },
];

const directions = [
  ["01", "Pressroom zine"],
  ["02", "Specimen ledger"],
  ["03", "Red-pencil draft"],
  ["04", "Terminal field log"],
  ["05", "Receipt archive"],
] as const;

function DirectionHeading({
  number,
  name,
  note,
  dark = false,
}: {
  number: string;
  name: string;
  note: string;
  dark?: boolean;
}) {
  return (
    <div className={`mb-5 flex flex-col gap-2 border-b pb-4 sm:flex-row sm:items-end sm:justify-between ${dark ? "border-white/20" : "border-black/20"}`}>
      <div>
        <p className={`font-mono text-xs font-bold uppercase tracking-[0.22em] ${dark ? "text-[#b5d09d]" : "text-[#7c3529]"}`}>
          Direction {number}
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">{name}</h2>
      </div>
      <p className={`max-w-xl font-mono text-xs leading-5 ${dark ? "text-white/60" : "text-black/55"}`}>{note}</p>
    </div>
  );
}

function PressroomZine() {
  return (
    <section id="direction-01" className="scroll-mt-28 border-y-4 border-black bg-[#e7e1d3] px-4 py-8 text-black sm:px-8 sm:py-12">
      <DirectionHeading number="01" name="Pressroom zine" note="Photocopied, loud, crooked, and held together with tape. Best if you want the blog to feel self-published and anti-polish." />
      <div className="mx-auto max-w-5xl border-2 border-black bg-[#f4f0e7] p-4 shadow-[9px_9px_0_#111] sm:p-8">
        <header className="flex -rotate-[0.3deg] items-start justify-between border-b-[5px] border-black pb-5">
          <div>
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.3em]">Issue no. 001 / Personal matter</p>
            <h3 className="mt-2 max-w-xl font-sans text-4xl font-black uppercase leading-[0.86] tracking-[-0.07em] sm:text-7xl">Yato&apos;s<br />rough notes</h3>
          </div>
          <span className="rotate-3 border-2 border-black bg-[#d65536] px-3 py-2 font-mono text-xs font-black uppercase shadow-[3px_3px_0_#111]">Unedited</span>
        </header>
        <p className="my-7 max-w-2xl font-mono text-sm leading-6">Thoughts copied before they could become respectable. Typos, loose ends, useful mistakes.</p>
        <ol className="grid gap-5 sm:grid-cols-3">
          {samplePosts.map((post, index) => (
            <li key={post.title} className={`border-2 border-black bg-[#f9f6ee] p-4 ${index === 1 ? "rotate-[0.7deg]" : index === 2 ? "-rotate-[0.5deg]" : "rotate-[-0.2deg]"}`}>
              <article>
                <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                  <span>#{String(index + 1).padStart(2, "0")}</span><time>{post.date}</time>
                </div>
                <h4 className="mt-8 font-sans text-2xl font-black uppercase leading-[0.95] tracking-[-0.04em] underline decoration-2 underline-offset-4">{post.title}</h4>
                <p className="mt-5 font-mono text-xs leading-5">{post.excerpt}</p>
                <span className="mt-6 inline-block bg-black px-2 py-1 font-mono text-[10px] font-bold uppercase text-white">Read the mess →</span>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function SpecimenLedger() {
  return (
    <section id="direction-02" className="scroll-mt-28 bg-[#c8c3a7] px-4 py-10 text-[#242b20] sm:px-8 sm:py-14">
      <DirectionHeading number="02" name="Specimen ledger" note="Archival, earthy, and observant. It feels like notes collected outdoors, catalogued without becoming sterile." />
      <div className="mx-auto max-w-5xl border border-[#333c2d] bg-[#e7e1c9] shadow-[14px_14px_0_rgba(51,60,45,0.24)]">
        <header className="grid border-b border-[#333c2d] sm:grid-cols-[1fr_14rem]">
          <div className="p-6 sm:p-10">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-[#6d3f2c]">Private collection · Southeast field</p>
            <h3 className="mt-6 max-w-2xl text-5xl font-normal leading-[0.92] tracking-[-0.05em] sm:text-7xl">Notes from<br />where I stood.</h3>
          </div>
          <div className="relative hidden overflow-hidden border-l border-[#333c2d] sm:block" aria-hidden="true">
            <span className="absolute left-9 top-5 text-[9rem] leading-none text-[#667052]/45">⌇</span>
            <span className="absolute bottom-5 right-5 rotate-[-8deg] border border-[#6d3f2c] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#6d3f2c]">Found / kept</span>
          </div>
        </header>
        <ol>
          {samplePosts.map((post, index) => (
            <li key={post.title} className="grid border-b border-[#333c2d]/50 last:border-b-0 sm:grid-cols-[7rem_1fr_3rem]">
              <div className="border-b border-[#333c2d]/30 p-4 font-mono text-[10px] sm:border-b-0 sm:border-r">
                <span className="block text-2xl text-[#6d3f2c]">0{index + 1}</span>
                <time className="mt-2 block leading-4">{post.date}</time>
              </div>
              <article className="p-5 sm:p-7">
                <h4 className="text-2xl leading-tight tracking-[-0.025em] sm:text-3xl">{post.title}</h4>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#525b4a]">{post.excerpt}</p>
              </article>
              <span className="hidden items-center justify-center border-l border-[#333c2d]/50 font-mono text-xl sm:flex" aria-hidden="true">↗</span>
            </li>
          ))}
        </ol>
        <footer className="flex items-center justify-between border-t border-[#333c2d] px-5 py-3 font-mono text-[9px] font-bold uppercase tracking-[0.2em]">
          <span>Observed by Yato</span><span>Archive remains incomplete</span>
        </footer>
      </div>
    </section>
  );
}

function RedPencilDraft() {
  return (
    <section id="direction-03" className="scroll-mt-28 bg-[#d9d7d0] px-4 py-10 text-[#262626] sm:px-8 sm:py-14">
      <DirectionHeading number="03" name="Red-pencil draft" note="A working manuscript with corrections left visible. Quiet, literary, and human rather than decorative." />
      <div className="mx-auto max-w-4xl bg-[#f5f3eb] px-6 py-8 shadow-[0_2px_20px_rgba(20,20,20,0.16)] sm:px-14 sm:py-14">
        <header className="relative border-b border-[#9b9b91] pb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#66665f]">Draft 08 / Do not clean up</p>
          <h3 className="mt-6 font-mono text-4xl font-bold leading-tight tracking-[-0.05em] sm:text-6xl">
            Yato&apos;s <span className="relative inline-block text-[#8b3029]"><span className="absolute left-0 top-1/2 h-[2px] w-full -rotate-2 bg-[#8b3029]" aria-hidden="true" />finished</span> notes
          </h3>
          <p className="mt-5 max-w-2xl font-mono text-sm leading-6">A place for thoughts before certainty gets hold of them.</p>
          <span className="absolute -bottom-3 right-4 rotate-[-5deg] bg-[#f5f3eb] px-2 font-mono text-xs italic text-[#9d332b]">leave this part alone</span>
        </header>
        <ol className="mt-4">
          {samplePosts.map((post, index) => (
            <li key={post.title} className="relative border-b border-dashed border-[#aaa89f] py-8 last:border-b-0">
              <article className="grid gap-3 sm:grid-cols-[8rem_1fr]">
                <div className="font-mono text-[10px] uppercase leading-5 text-[#66665f]"><span>page {index + 7}</span><time className="block">{post.date}</time></div>
                <div>
                  <h4 className="font-mono text-xl font-bold leading-tight sm:text-2xl">{post.title}</h4>
                  <p className="mt-3 font-mono text-sm leading-6 text-[#4f4f4a]">{post.excerpt}</p>
                </div>
              </article>
              {index === 0 ? <span className="absolute right-0 top-4 rotate-6 font-mono text-[10px] italic text-[#9d332b]">good. keep.</span> : null}
              {index === 1 ? <span className="absolute bottom-3 right-5 -rotate-3 border-b border-[#9d332b] font-mono text-[10px] italic text-[#9d332b]">maybe the real title?</span> : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TerminalFieldLog() {
  return (
    <section id="direction-04" className="scroll-mt-28 bg-[#11130f] px-4 py-10 font-mono text-[#c7d4b5] sm:px-8 sm:py-14">
      <DirectionHeading dark number="04" name="Terminal field log" note="Raw digital rather than nostalgic paper: system output, timestamps, and plain text. Best if your thoughts often orbit technology." />
      <div className="mx-auto max-w-5xl border border-[#6f805d] bg-[#0a0c09] shadow-[0_0_0_5px_#1c2118]">
        <div className="flex items-center justify-between border-b border-[#6f805d] px-4 py-2 text-[10px] uppercase tracking-[0.16em] text-[#97a887]">
          <span>yato@field-log:~/thoughts</span><span>● live memory</span>
        </div>
        <header className="px-5 py-10 sm:px-10 sm:py-14">
          <p className="text-xs text-[#d9a85b]">$ open personal-notes.txt</p>
          <h3 className="mt-5 text-4xl font-normal leading-none tracking-[-0.06em] text-[#e5eed9] sm:text-7xl">THOUGHTS_<br />IN_PROGRESS<span className="text-[#9fc77d]">█</span></h3>
          <p className="mt-7 max-w-2xl text-sm leading-6 text-[#9da992]">Uncompiled observations. No release notes. No stable API. Read at your own risk.</p>
        </header>
        <ol className="border-t border-[#6f805d]">
          {samplePosts.map((post, index) => (
            <li key={post.title} className="group grid border-b border-[#37402f] last:border-b-0 sm:grid-cols-[10rem_1fr]">
              <div className="border-b border-[#37402f] px-5 py-5 text-[10px] leading-5 text-[#7f8f72] sm:border-b-0 sm:border-r"><span>[00:0{index + 1}]</span><time className="block">{post.date}</time><span className="block text-[#d9a85b]">STATUS: KEPT</span></div>
              <article className="px-5 py-5 sm:px-8">
                <h4 className="text-lg text-[#dbe8cc] group-hover:text-[#b7da98] sm:text-xl"><span className="text-[#6f805d]">./</span>{post.title.toLowerCase().replaceAll(" ", "-")}</h4>
                <p className="mt-2 text-xs leading-5 text-[#96a38a]">{post.excerpt}</p>
              </article>
            </li>
          ))}
        </ol>
        <p className="border-t border-[#6f805d] px-5 py-3 text-[10px] text-[#7f8f72]">3 entries found · last indexed just now · _</p>
      </div>
    </section>
  );
}

function ReceiptArchive() {
  return (
    <section id="direction-05" className="scroll-mt-28 bg-[#c5c3bc] px-4 py-10 text-[#191919] sm:px-8 sm:py-14">
      <DirectionHeading number="05" name="Receipt archive" note="Narrow, disposable, and strangely intimate. Every thought feels like a small transaction worth keeping in a pocket." />
      <div className="mx-auto max-w-[31rem] bg-[#f1f0e9] px-5 py-8 font-mono shadow-[8px_10px_0_rgba(0,0,0,0.13)] sm:px-9 sm:py-11">
        <header className="text-center">
          <p className="text-[10px] uppercase tracking-[0.35em]">Personal archive terminal</p>
          <h3 className="mt-4 text-3xl font-black uppercase leading-none tracking-[-0.06em] sm:text-5xl">Yato&apos;s<br />Notes</h3>
          <p className="mt-4 text-[10px] leading-5">NO REFUNDS ON OLD IDEAS<br />OPEN WHENEVER NEEDED</p>
        </header>
        <div className="my-7 border-t-2 border-dashed border-black" />
        <div className="flex justify-between text-[10px] uppercase"><span>Qty / Description</span><span>Date</span></div>
        <ol className="mt-3 space-y-7">
          {samplePosts.map((post, index) => (
            <li key={post.title}>
              <article className="grid grid-cols-[2rem_1fr_auto] gap-2 text-xs">
                <span>{index + 1}</span>
                <div><h4 className="font-black uppercase leading-5">{post.title}</h4><p className="mt-1 text-[10px] leading-4 text-[#4f4f4b]">{post.excerpt}</p></div>
                <time className="text-[9px]">{post.date.slice(0, 6)}</time>
              </article>
            </li>
          ))}
        </ol>
        <div className="my-7 border-t-2 border-dashed border-black" />
        <div className="space-y-1 text-[10px] uppercase">
          <p className="flex justify-between"><span>Thoughts kept</span><span>03</span></p>
          <p className="flex justify-between"><span>Conclusions reached</span><span>00</span></p>
          <p className="flex justify-between font-black"><span>Total unfinished</span><span>100%</span></p>
        </div>
        <div className="mt-9 flex h-14 items-stretch gap-[3px]" aria-hidden="true">
          {[2, 1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 4].map((width, index) => <span key={index} className="bg-black" style={{ width: `${width * 2}px` }} />)}
        </div>
        <p className="mt-2 text-center text-[9px] tracking-[0.24em]">THANK YOU FOR NOTICING</p>
      </div>
    </section>
  );
}

export default function DesignDirectionsPage() {
  return (
    <main className="min-h-screen bg-[#f3eee2] font-serif text-[#242824]">
      <header className="border-b-2 border-[#292d29] bg-[#f3eee2] px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="font-mono text-xs font-bold uppercase tracking-[0.18em] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8b4e32]">← Back to current blog</Link>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_24rem] lg:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#7c3529]">Raw UI study / 2026</p>
              <h1 className="mt-3 text-4xl font-bold leading-[0.95] tracking-[-0.055em] sm:text-7xl">Five ways to leave<br />the edges showing.</h1>
            </div>
            <p className="max-w-xl text-base leading-7 text-[#555c51]">Each direction uses the same sample posts. Compare the feeling, density, typography, and kind of imperfection—then choose a number from 01–05.</p>
          </div>
          <nav aria-label="Design directions" className="mt-8 flex flex-wrap gap-2">
            {directions.map(([number, name]) => (
              <a key={number} href={`#direction-${number}`} className="border border-[#292d29] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-[#292d29] hover:text-[#f3eee2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b4e32]">{number} {name}</a>
            ))}
          </nav>
        </div>
      </header>

      <PressroomZine />
      <SpecimenLedger />
      <RedPencilDraft />
      <TerminalFieldLog />
      <ReceiptArchive />

      <footer className="border-t-4 border-black bg-[#f3eee2] px-4 py-10 text-center sm:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em]">Choose 01, 02, 03, 04, or 05</p>
        <p className="mt-3 text-sm text-[#555c51]">We can also combine two directions—for example, specimen-ledger structure with red-pencil annotations.</p>
      </footer>
    </main>
  );
}
