
import HeroScene from "@/components/hero-scene-wrapper";
import { ArrowUpRight, Wheat, ShieldCheck, Package } from "lucide-react";

const products = [
  {
    name: "Atta",
    tag: "THE EVERYDAY ESSENTIAL",
    symbol: "✳",
    tone: "linear-gradient(145deg,#d5a65d,#80502b)",
    desc: "A familiar foundation for everyday meals."
  },
  {
    name: "Besan",
    tag: "GOLDEN & VERSATILE",
    symbol: "✺",
    tone: "linear-gradient(145deg,#e7c56c,#a56a24)",
    desc: "A pantry staple for savoury favourites."
  },
  {
    name: "Maida",
    tag: "FINE & REFINED",
    symbol: "✧",
    tone: "linear-gradient(145deg,#eee6d5,#a99c88)",
    desc: "A fine flour for a range of recipes."
  }
];

function Pack({ product }: { product: typeof products[number] }) {
  return (
    <div
      className="pack relative mx-auto flex h-[220px] w-[145px] flex-col items-center justify-between rounded-2xl border border-white/30 px-3 py-5 text-[#321b20]"
      style={{ background: product.tone }}
    >
      <span className="text-[9px] tracking-[.35em]">LCM</span>
      <span className="display text-5xl">{product.symbol}</span>
      <span className="display text-3xl">{product.name}</span>
      <span className="text-center text-[6px] tracking-[.2em]">
        THE GOODNESS IN EVERY GRAIN
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden">

      <nav className="absolute z-20 flex w-full items-center justify-between px-6 py-6 md:px-12">
        <a href="#" className="display text-4xl tracking-[-.1em] text-[#e7bd75]">
          LCM
        </a>

        <div className="hidden gap-9 text-[10px] uppercase tracking-[.2em] text-white/65 md:flex">
          <a href="#story">Our story</a>
          <a href="#products">Products</a>
          <a href="#craft">Our craft</a>
          <a href="#contact" className="rounded-full border border-[#e7bd75]/50 px-5 py-3 text-[#e7bd75]">
            Get in touch ↗
          </a>
        </div>
      </nav>

      <section className="relative grid min-h-[790px] items-center bg-[radial-gradient(ellipse_at_68%_48%,#632b32_0%,#32151e_38%,#190d11_76%)] px-6 pb-20 pt-28 md:min-h-[850px] md:grid-cols-[.85fr_1.15fr] md:px-12">

        <div className="hero-grid absolute inset-0 opacity-70" />

        <div className="relative z-10 max-w-[570px]">
          <div className="eyebrow mb-8">
            A new perspective on everyday essentials
          </div>

          <h1 className="display text-[clamp(4.5rem,10vw,9rem)] leading-[.82]">
            The good<br />
            in every <i className="text-[#e7bd75]">grain.</i>
          </h1>

          <p className="mt-9 max-w-[390px] text-sm leading-7 text-white/60">
            Three familiar essentials. One promise of thoughtful goodness.
            Explore the world of LCM Atta, Besan and Maida.
          </p>

          <a href="#products" className="mt-10 inline-flex rounded-full bg-[#e7bd75] px-7 py-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#241217]">
            Explore our products ↗
          </a>
        </div>

        <div className="relative h-[440px] md:h-[650px]">
          <HeroScene />
        </div>

        <span className="absolute bottom-8 left-6 text-[8px] tracking-[.25em] text-white/35 md:left-12">
          AN EVERYDAY STORY, REIMAGINED
        </span>
      </section>

      <section id="story" className="bg-[#f1e9d9] px-6 py-28 text-[#25151a] md:px-12 md:py-36">
        <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[.7fr_1.3fr]">
          <div>
            <span className="eyebrow !text-[#98663b]">A simple idea</span>
            <h2 className="display mt-5 text-6xl leading-[.95] md:text-7xl">
              Good food<br /><i>starts here.</i>
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="max-w-[600px] text-lg leading-8 text-[#57464a]">
              The ingredients we reach for every day deserve a little more
              attention. LCM brings three essential flours into focus,
              made for the rhythm of everyday kitchens.
            </p>
            <div className="mt-10 border-t border-[#25151a]/15 pt-6 text-[9px] uppercase tracking-[.2em] text-[#8b6b59]">
              Atta　　Besan　　Maida
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="bg-[#211117] px-6 py-28 md:px-12 md:py-36">
        <div className="mx-auto max-w-[1400px]">
          <span className="eyebrow">The LCM collection / 03 essentials</span>

          <h2 className="display mt-5 mb-16 text-6xl md:text-8xl">
            Meet your <i className="text-[#e7bd75]">everyday.</i>
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {products.map((product) => (
              <article key={product.name} className="product-card border border-white/10 bg-white/[.025] p-7">
                <div className="flex h-[290px] items-center justify-center">
                  <Pack product={product} />
                </div>

                <div className="mt-5 border-t border-white/10 pt-6">
                  <span className="eyebrow text-[8px]">{product.tag}</span>
                  <h3 className="display mt-2 text-4xl">{product.name}</h3>
                  <p className="mt-3 text-xs leading-6 text-white/45">
                    {product.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="craft" className="bg-[#3c2025] px-6 py-28 md:px-12 md:py-36">
        <div className="mx-auto grid max-w-[1200px] gap-14 md:grid-cols-2 md:items-center">
          <div>
            <span className="eyebrow">Thoughtful essentials</span>
            <h2 className="display mt-6 text-6xl leading-[.95] md:text-7xl">
              Made for the<br />
              <i className="text-[#e7bd75]">everyday ritual.</i>
            </h2>
            <p className="mt-8 max-w-[440px] text-sm leading-7 text-white/60">
              From the first knead of the morning to the last recipe of the day,
              flour is part of the moments that bring us together.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Wheat, title: "Everyday staples", desc: "Three flour essentials" },
              { icon: ShieldCheck, title: "Clear information", desc: "Product details that matter" },
              { icon: Package, title: "Product collection", desc: "A focused product range" },
              { icon: ArrowUpRight, title: "Connect with us", desc: "Business enquiries" }
            ].map((item) => (
              <div key={item.title} className="min-h-[170px] border border-[#e7bd75]/20 bg-black/10 p-5">
                <item.icon className="mb-8 text-[#e7bd75]" size={21} />
                <h3 className="display text-xl">{item.title}</h3>
                <p className="mt-2 text-[10px] leading-5 text-white/45">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#f1e9d9] px-6 py-24 text-center text-[#25151a] md:py-32">
        <span className="eyebrow !text-[#98663b]">Start a conversation</span>

        <h2 className="display mt-6 text-6xl md:text-8xl">
          Let's make<br /><i>good things.</i>
        </h2>

        <p className="mx-auto mt-6 max-w-[430px] text-sm leading-7 text-[#705e5b]">
          For product, distribution or business enquiries, connect with LCM.
        </p>

        <a href="mailto:hello@lcmfoods.example" className="mt-9 inline-flex rounded-full bg-[#351923] px-8 py-4 text-[10px] uppercase tracking-[.2em] text-[#f1e9d9]">
          Business enquiries ↗
        </a>

        <p className="mt-4 text-[9px] text-[#8c7770]">
          Replace the sample email with LCM's official contact.
        </p>
      </section>

      <footer className="flex flex-col justify-between gap-5 bg-[#190d11] px-6 py-8 text-[9px] uppercase tracking-[.18em] text-white/40 md:flex-row md:items-center md:px-12">
        <span className="display text-3xl text-[#e7bd75]">LCM</span>
        <span>Atta · Besan · Maida</span>
        <span>
          Designed & developed by{" "}
          <a className="text-[#e7bd75]" href="https://naxacreo.netlify.app">
            NaxaCreo Studio ↗
          </a>
        </span>
        <span>© {new Date().getFullYear()} LCM</span>
      </footer>

    </main>
  );
}
