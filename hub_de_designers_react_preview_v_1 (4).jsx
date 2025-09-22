import React, { useEffect, useMemo, useRef, useState } from "react";

function formatBRL(v){
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function svgPlaceholder(title, variant=1, width=1200, height=900){
  const colors = [ ['#0f172a','#1f2937'], ['#111827','#0b1220'], ['#0a0f1f','#0b1b34'], ['#0d1222','#162033'] ];
  const [bg1,bg2] = colors[(variant-1)%colors.length];
  const text = `${title} #${variant}`;
  const svg = `<?xml version='1.0' encoding='UTF-8'?>
  <svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'>
    <defs>
      <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0%' stop-color='${bg1}'/>
        <stop offset='100%' stop-color='${bg2}'/>
      </linearGradient>
    </defs>
    <rect width='100%' height='100%' fill='url(#g)'/>
    <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='system-ui' font-size='${Math.max(20, Math.floor(Math.min(width,height)/20))}'>${text}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function bannerPlaceholder(title, w=1350, h=485, variant=1){
  return svgPlaceholder(title, variant, w, h);
}

const PRODUCTS = [
  { id: "p1", title: "Pacote Identidade Social", price: 49, cats: ["design-grafico"], desc: "Artes mensais + templates editáveis para redes sociais.", images: [1,2,3,4].map(i=>svgPlaceholder("Identidade Social", i, 1200, 900)) },
  { id: "p2", title: "Kit Anúncios Conversão", price: 39, cats: ["produtos-anuncios","kit-anuncios"], desc: "10 criativos persuasivos (1080x1350) focados em performance.", images: [1,2,3,4].map(i=>svgPlaceholder("Conversão", i, 1200, 900)) },
  { id: "p3", title: "Overlay Stream Neon", price: 29, cats: ["kit-streamer"], desc: "Overlays, alerts e painéis com estilo neon para streams.", images: [1,2,3,4].map(i=>svgPlaceholder("Neon", i, 1200, 900)) },
  { id: "p4", title: "Meta Ads: Pack Loja", price: 45, cats: ["kit-meta-ads","produtos-anuncios"], desc: "Carrosséis e stories otimizados para e-commerce na Meta.", images: [1,2,3,4].map(i=>svgPlaceholder("Meta Loja", i, 1200, 900)) },
  { id: "p5", title: "Google Ads Display Pro", price: 35, cats: ["kit-google-ads","produtos-anuncios"], desc: "Banners responsivos multi-formatos para Google Display.", images: [1,2,3,4].map(i=>svgPlaceholder("Display Pro", i, 1200, 900)) },
  { id: "p6", title: "Kit Branding Essencial", price: 50, cats: ["design-grafico"], desc: "Logo, paleta e tipografia base para sua marca.", images: [1,2,3,4].map(i=>svgPlaceholder("Branding", i, 1200, 900)) },
  { id: "p7", title: "Kit Anúncios Black Week", price: 25, cats: ["kit-anuncios","produtos-anuncios"], desc: "Criativos prontos para escalar ofertas em Black Week.", images: [1,2,3,4].map(i=>svgPlaceholder("Black Week", i, 1200, 900)) },
  { id: "p8", title: "Alerts Minimal", price: 27, cats: ["kit-streamer"], desc: "Alerts minimalistas com sons e animações sutis.", images: [1,2,3,4].map(i=>svgPlaceholder("Alerts", i, 1200, 900)) },
  { id: "p9", title: "Meta Ads: Lookalike Pack", price: 31, cats: ["kit-meta-ads"], desc: "Criativos específicos para públicos semelhantes (LAL).", images: [1,2,3,4].map(i=>svgPlaceholder("Lookalike", i, 1200, 900)) },
  { id: "p10", title: "Google Ads: Pesquisa+", price: 33, cats: ["kit-google-ads"], desc: "Extensões e variações de texto para campanhas de pesquisa.", images: [1,2,3,4].map(i=>svgPlaceholder("Pesquisa+", i, 1200, 900)) },
  { id: "p11", title: "Pack Carrosséis IG", price: 28, cats: ["design-grafico"], desc: "Templates 1080×1350 prontos para Instagram.", images: [1,2,3,4].map(i=>svgPlaceholder("Carrosséis IG", i, 1200, 900)) },
  { id: "p12", title: "Kit CPL Baixo", price: 30, cats: ["produtos-anuncios","kit-anuncios"], desc: "Anúncios focados em redução de custo por lead.", images: [1,2,3,4].map(i=>svgPlaceholder("CPL Baixo", i, 1200, 900)) },
];

const PRODUCTS3D = [
  { id: "d1", title: "Pack Renders Tech", price: 50, desc: "10 cenas high‑poly (FBX+PNG)", images: [1,2,3,4].map(i=>svgPlaceholder("Renders Tech", i, 1200, 900)) },
  { id: "d2", title: "Model Kit Produto", price: 45, desc: "Pack garrafas & caixas (OBJ)", images: [1,2,3,4].map(i=>svgPlaceholder("Model Kit", i, 1200, 900)) },
  { id: "d3", title: "HDRIs Studio", price: 27, desc: "6 mapas HDRI 8K", images: [1,2,3,4].map(i=>svgPlaceholder("HDRIs", i, 1200, 900)) },
  { id: "d4", title: "Texturas Procedurais", price: 29, desc: "Madeira, metal, tecido 4K", images: [1,2,3,4].map(i=>svgPlaceholder("Texturas", i, 1200, 900)) },
];

const CATS = [
  { key: "todos", label: "Todos" },
  { key: "design-grafico", label: "Design Gráfico" },
  { key: "produtos-anuncios", label: "Produtos de Anúncios" },
  { key: "kit-anuncios", label: "Kit de Anúncios" },
  { key: "kit-streamer", label: "Kit para Streamer" },
  { key: "kit-meta-ads", label: "Kit p/ Meta Ads" },
  { key: "kit-google-ads", label: "Kit p/ Google Ads" },
];

const BANNERS = [
  { h: "Pacotes de Design Gráfico", p: "Identidades visuais e artes para redes sociais", cta: { href: "#produtos", label: "Ver pacotes" }, img: bannerPlaceholder("Design Gráfico", 1350, 485, 1) },
  { h: "Kits de Anúncios Prontos", p: "Formatos para Meta e Google Ads", cta: { href: "#produtos", label: "Explorar kits" }, img: bannerPlaceholder("Kits de Anúncios", 1350, 485, 2) },
  { h: "Assets para Streamers", p: "Overlays, alerts e painéis", cta: { href: "#produtos", label: "Ver assets" }, img: bannerPlaceholder("Assets Stream", 1350, 485, 3) },
  { h: "Modelos 3D Exclusivos", p: "Renders e packs prontos para compra", cta: { href: "#sec3d", label: "Conferir 3D" }, img: bannerPlaceholder("Modelos 3D", 1350, 485, 4) },
];

function GlobalStyles(){
  const css = `
    :root{ --bg:#0b0c0f; --bg-soft:#11131a; --text:#e7ebf0; --text-muted:#a6adbb; --border:#1f2430; --blue:#3b82f6; --green:#22c55e; --chip:#171a22; --chip-active:#0f1728; }
    [data-theme="light"]{ --bg:#f7f8fb; --bg-soft:#ffffff; --text:#0b0c0f; --text-muted:#525e77; --border:#e5e7ee; --chip:#eef1f8; --chip-active:#e3e9f7; }
    .btn{ transition: transform .15s ease, filter .2s ease; }
    .btn:hover{ transform: translateY(-1px); }
    .shadow-soft{ box-shadow: 0 10px 30px rgba(0,0,0,.25); }
    .collapse{ overflow: hidden; transition: height .28s ease, opacity .24s ease; }
    .modal-enter{ opacity:0; transform: translateY(10px) scale(.98); }
    .modal-enter-active{ opacity:1; transform: translateY(0) scale(1); transition: opacity .18s ease, transform .18s ease; }
  `;
  return <style dangerouslySetInnerHTML={{__html: css}}/>;
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("theme") || "dark";
  });
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    localStorage.setItem("theme", theme);
  }, [theme]);
  return { theme, toggle: () => setTheme(t => (t === "dark" ? "light" : "dark")) };
}

function classNames(...arr) { return arr.filter(Boolean).join(" "); }

export default function VictorDrown(){
  const { theme, toggle } = useTheme();
  useEffect(()=>{ document.title = "Victor Draw"; }, []);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("todos");
  const filtered = useMemo(() => {
    const norm = (t) => t.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
    const qn = norm(q.trim());
    return PRODUCTS.filter(p => {
      const byCat = cat === "todos" || p.cats.includes(cat);
      const text = norm(`${p.title} R$${p.price} ${p.cats.join(' ')}`);
      const byQ = !qn || text.includes(qn);
      return byCat && byQ;
    });
  }, [q, cat]);

  const realSlides = BANNERS;
  const [index, setIndex] = useState(1);
  const realCount = realSlides.length;
  const trackRef = useRef(null);
  const autoRef = useRef(null);

  const slides = useMemo(() => {
    const first = realSlides[0];
    const last = realSlides[realSlides.length - 1];
    return [ { ...last, _clone: true }, ...realSlides, { ...first, _clone: true } ];
  }, [realSlides]);

  const moveTo = (i, animated = true) => {
    if (!trackRef.current) return;
    trackRef.current.style.transition = animated ? "transform .6s ease" : "none";
    trackRef.current.style.transform = `translateX(-${i * 100}%)`;
    setIndex(i);
  };

  const next = () => moveTo(index + 1, true);
  const prev = () => moveTo(index - 1, true);

  useEffect(() => { moveTo(1, false); }, []);

  useEffect(() => {
    const track = trackRef.current; if (!track) return;
    const onEnd = () => {
      const current = index;
      if (slides[current]?._clone) {
        if (current === 0) moveTo(realCount, false);
        if (current === realCount + 1) moveTo(1, false);
      }
    };
    track.addEventListener("transitionend", onEnd);
    return () => track.removeEventListener("transitionend", onEnd);
  }, [index, realCount, slides]);

  useEffect(() => {
    const start = () => (autoRef.current = setInterval(() => next(), 3000));
    const stop = () => { if (autoRef.current) clearInterval(autoRef.current); };
    start();
    return stop;
  }, [index]);

  const CHECKOUT_LINKS = useMemo(() => ({
    "Pacote Identidade Social": "#checkout/p1",
    "Kit Anúncios Conversão": "#checkout/p2",
    "Overlay Stream Neon": "#checkout/p3",
    "Meta Ads: Pack Loja": "#checkout/p4",
    "Google Ads Display Pro": "#checkout/p5",
    "Kit Branding Essencial": "#checkout/p6",
    "Kit Anúncios Black Week": "#checkout/p7",
    "Alerts Minimal": "#checkout/p8",
    "Meta Ads: Lookalike Pack": "#checkout/p9",
    "Google Ads: Pesquisa+": "#checkout/p10",
    "Pack Carrosséis IG": "#checkout/p11",
    "Kit CPL Baixo": "#checkout/p12",
  }), []);

  const handleBuy = (title) => {
    const url = CHECKOUT_LINKS[title];
    if (!url) return alert("Produto indisponível no momento.");
    window.location.href = url;
  };

    const [selected, setSelected] = useState(null);
  const [modalImgIdx, setModalImgIdx] = useState(0);
  useEffect(()=>{ setModalImgIdx(0); }, [selected]);
  useEffect(()=>{
    if(selected){ document.body.style.overflow = 'hidden'; }
    else { document.body.style.overflow = ''; }
    const onEsc = (e)=>{ if(e.key==='Escape') setSelected(null); };
    window.addEventListener('keydown', onEsc);
    return ()=> window.removeEventListener('keydown', onEsc);
  }, [selected]);

  return (
    <div className={classNames("min-h-screen bg-[color:var(--bg)] text-[color:var(--text)]")}> 
      <GlobalStyles />
      <header className="sticky top-0 z-50 border-b border-[color:var(--border)] backdrop-blur-md bg-[color:color-mix(in_oklab,var(--bg),transparent_28%)]">
        <div className="max-w-[1200px] w-[92%] mx-auto flex items-center gap-3 py-2">
          <div className="flex items-center gap-2 font-bold">
            <img src="/mnt/data/logo%20png.png" alt="Victor Draw" className="h-10 w-auto select-none pointer-events-none" />
          </div>

          <nav className="flex-1 min-w-[240px] flex gap-3 items-center">
            <a href="#inicio" className="px-2 py-1 rounded hover:bg-[color:var(--chip)] transition">Início</a>
            <a href="#produtos" className="px-2 py-1 rounded hover:bg-[color:var(--chip)] transition">Produtos</a>
            <a href="#sec3d" className="px-2 py-1 rounded hover:bg-[color:var(--chip)] transition">3D</a>
            <a href="#faq" className="px-2 py-1 rounded hover:bg-[color:var(--chip)] transition">FAQ</a>
          </nav>

          <div className="flex-1 min-w-[260px] flex items-center gap-2 bg-[color:var(--bg-soft)] border border-[color:var(--border)] rounded-xl px-2 py-1">
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
            <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Buscar produtos…" className="bg-transparent outline-none flex-1" />
          </div>

          <div className="flex items-center gap-2">
            <a className="btn px-3 py-2 rounded-[10px] bg-[color:var(--chip)] hover:bg-[color:var(--chip-active)]" href="#cadastro">Cadastro</a>
            <a className="btn px-3 py-2 rounded-[10px] bg-[color:var(--chip)] hover:bg-[color:var(--chip-active)]" href="#login">Login</a>
            <button className="btn px-3 py-2 rounded-[10px] bg-[color:var(--chip)] hover:bg-[color:var(--chip-active)]" onClick={toggle} title="Alternar tema" aria-label="Alternar tema">
              <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z"/></svg>
            </button>
            
          </div>
        </div>
      </header>

      <main id="inicio" className="max-w-[1200px] w-[92%] mx-auto">
        <section className="my-7">
          <div className="relative rounded-2xl overflow-hidden border border-[color:var(--border)] bg-[color:var(--bg-soft)] shadow-soft">
            <div className="h-[clamp(220px,40vw,485px)]">
              <div ref={trackRef} className="flex h-full" style={{transform: `translateX(-${index*100}%)`}}>
                {slides.map((s, i) => (
                  <div key={i} className="min-w-full relative flex items-center justify-center">
                    <img src={s.img} alt={s.h} className="absolute inset-0 w-full h-full object-cover"/>
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-black/30"/>
                    <div className="relative z-10 text-center">
                      <h3 className="text-[clamp(18px,2.4vw,28px)] text-[color:var(--blue)]">{s.h}</h3>
                      <p className="text-[color:var(--text-muted)] mb-2">{s.p}</p>
                      <a href={s.cta.href} className="inline-block px-3 py-2 rounded-[10px] bg-[color:var(--blue)] text-white transition hover:brightness-110">{s.cta.label}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={prev} aria-label="Anterior" className="absolute top-1/2 -translate-y-1/2 left-2 w-[38px] h-[38px] rounded-full border border-[color:var(--border)] grid place-items-center bg-[color:color-mix(in_oklab,var(--bg),white_5%)] shadow-soft">‹</button>
            <button onClick={next} aria-label="Próximo" className="absolute top-1/2 -translate-y-1/2 right-2 w-[38px] h-[38px] rounded-full border border-[color:var(--border)] grid place-items-center bg-[color:color-mix(in_oklab,var(--bg),white_5%)] shadow-soft">›</button>
            <div className="absolute bottom-2 left-0 right-0 flex gap-2 justify-center">
              {Array.from({length: realCount}).map((_, i) => {
                let currentReal = index-1; if(index===0) currentReal=realCount-1; if(index===realCount+1) currentReal=0;
                const active = currentReal === i;
                return <span key={i} className={classNames("w-2 h-2 rounded-full border border-[color:var(--border)]", active ? "bg-[color:var(--blue)]" : "bg-[#3b3f4a]")}/>;
              })}
            </div>
          </div>
        </section>

        <section id="produtos" className="my-7">
          <h2 className="text-[clamp(18px,2.2vw,26px)]">Produtos</h2>
          <p className="text-[color:var(--text-muted)] mb-3">Filtre por categoria ou use a busca acima.</p>
          <div role="tablist" className="flex flex-wrap gap-2">
            {CATS.map(c => (
              <button key={c.key} role="tab" aria-selected={cat===c.key} onClick={()=>setCat(c.key)}
                className={classNames("px-3 py-1 rounded-full border transition", cat===c.key? "bg-[color:var(--chip-active)] border-[color:var(--border)]" : "bg-[color:var(--chip)] border-[color:var(--border)] hover:brightness-110")}>{c.label}</button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-3">
            {filtered.map(p => (
              <article key={p.id} data-test="card" onClick={()=>setSelected({product:p})}
                className="cursor-pointer rounded-2xl overflow-hidden border border-[color:var(--border)] bg-[color:var(--bg-soft)] shadow-soft flex flex-col hover:brightness-[1.03] transition">
                <div className="aspect-[4/3] relative">
                  <img src={p.images[0]} alt={p.title} className="absolute inset-0 w-full h-full object-cover"/>
                </div>
                <div className="p-3">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-[color:var(--text-muted)]">{p.cats.join(" • ")}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-extrabold">{formatBRL(p.price)}</span>
                    <button onClick={(e)=>{e.stopPropagation(); handleBuy(p.title);}} className="btn px-3 py-2 rounded-[10px] bg-[color:var(--green)] text-[#07120a] font-semibold hover:brightness-95">Comprar</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="sec3d" className="my-7">
          <h2 className="text-[clamp(18px,2.2vw,26px)]">Produtos 3D</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-3">
            {PRODUCTS3D.map(p => (
              <article key={p.id} onClick={()=>setSelected({product:p, from3D:true})}
                className="cursor-pointer rounded-2xl overflow-hidden border border-[color:var(--border)] bg-[color:var(--bg-soft)] shadow-soft flex flex-col hover:brightness-[1.03] transition">
                <div className="aspect-[4/3] relative">
                  <img src={p.images[0]} alt={p.title} className="absolute inset-0 w-full h-full object-cover"/>
                </div>
                <div className="p-3">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-[color:var(--text-muted)]">Assets 3D</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-extrabold">{formatBRL(p.price)}</span>
                    <button onClick={(e)=>{e.stopPropagation(); handleBuy(p.title);}} className="btn px-3 py-2 rounded-[10px] bg-[color:var(--green)] text-[#07120a] font-semibold hover:brightness-95">Comprar</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="my-7">
          <h2 className="text-[clamp(18px,2.2vw,26px)]">FAQ</h2>
          <div className="rounded-2xl overflow-hidden border border-[color:var(--border)]">
            {[
              {q: "Como funciona a entrega dos arquivos?", a: "Após a compra, você recebe um link para download imediato e um e-mail com o acesso. Em produtos atualizáveis, avisamos por e-mail."},
              {q: "Posso usar os kits em projetos de clientes?", a: "Sim, o uso comercial é permitido para projetos de clientes, mas a revenda direta dos arquivos é proibida."},
              {q: "Quais formas de pagamento vocês aceitam?", a: "Cartão, Pix e boleto. Em breve, carteira digital."},
            ].map((item, idx) => <FaqItem key={idx} {...item} />)}
          </div>
        </section>
      </main>

      <footer className="max-w-[1200px] w-[92%] mx-auto py-5 border-t border-[color:var(--border)] text-[color:var(--text-muted)]">
        © {new Date().getFullYear()} Victor Draw — Todos os direitos reservados.
      </footer>

      <div className="fixed right-4 bottom-4 flex flex-col gap-2 z-50">
        <a
          href="https://wa.me/556281020265?text=Ol%C3%A1%2C%20tenho%20interesse%20nos%20seus%20designs"
          target="_blank" rel="noreferrer"
          className="w-12 h-12 grid place-items-center rounded-xl bg-[color:var(--blue)] text-white shadow-soft hover:brightness-110"
          title="Falar no WhatsApp" aria-label="WhatsApp"
        >
          <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11 11 0 0 0 3 19.1L2 22l3-1a11 11 0 0 0 15.5-17.6Zm-8 17a9 9 0 0 1-4.6-1.3l-.3-.2-2.8.9.9-2.7-.2-.3A9 9 0 1 1 12.5 20.5Zm5-6.1c-.3-.2-1.7-.8-2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a7.3 7.3 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-2.1c-.2-.4 0-.6.2-.8h.4c.2 0 .3 0 .5.4s.6 1 .7 1 .2 0 .4 0l.4-.5c0-.2 0-.4 0-.5s0-.4-.2-.5l-.6-.7c-.2-.2-.5-.2-.7-.2h-.5c-.3.1-.8.3-1 .7s-.6.9-.6 1.5.6 1.7 1.4 2.5a10 10 0 0 0 2.4 1.8c1 .5 1.3.5 1.8.4a3 3 0 0 0 1.2-.8c.3-.5.3-1 .2-1.2Z"/></svg>
        </a>
        <button onClick={()=>window.scrollTo({top:0, behavior:'smooth'})} className="w-12 h-12 grid place-items-center rounded-xl bg-[color:var(--chip)] text-[color:var(--text)] shadow-soft border border-[color:var(--border)] hover:brightness-110" title="Voltar ao topo">↑</button>
      </div>

      {selected && (
        <ProductModal data={selected.product} onClose={()=>setSelected(null)} imgIdx={modalImgIdx} setImgIdx={setModalImgIdx} handleBuy={handleBuy} />
      )}
    </div>
  );
}

function ProductModal({ data, onClose, imgIdx, setImgIdx, handleBuy }){
  const [tipo, setTipo] = useState('padrao');
  const [cep, setCep] = useState('');
  const [frete, setFrete] = useState(null);

  function calcFrete(){
    if(!/^\d{8}$/.test(cep.replace(/\D/g,''))){ setFrete({erro:true, msg:'CEP inválido (use 8 dígitos).'}); return; }
    const base = data.price < 30 ? 14.9 : data.price < 40 ? 9.9 : 0;
    setFrete({erro:false, valor: base, prazo: base===0? '3-6 dias' : '5-9 dias'});
  }

  const parcelas = 12;
  const valorParcela = Math.max(1, Math.ceil((data.price/parcelas)*100)/100);

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div role="dialog" aria-modal="true" className="absolute inset-0 flex items-center justify-center p-4">
        <div className="modal-enter-active max-w-7xl w-full bg-[color:var(--bg-soft)] border border-[color:var(--border)] rounded-2xl shadow-soft overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[color:var(--border)]">
            <h3 className="text-xl font-bold">{data.title}</h3>
            <button onClick={onClose} className="btn px-3 py-1 rounded-lg bg-[color:var(--chip)] hover:bg-[color:var(--chip-active)]">Fechar ✕</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-0">
            <div className="p-4">
              <div className="aspect-[4/3] md:aspect-[16/10] rounded-xl overflow-hidden border border-[color:var(--border)] relative">
                <img src={data.images[imgIdx]} alt={`${data.title} imagem ${imgIdx+1}`} className="absolute inset-0 w-full h-full object-cover"/>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {data.images.slice(0,4).map((src, i)=> (
                  <button key={i} onClick={()=>setImgIdx(i)} className={classNames("relative aspect-[4/3] rounded-lg overflow-hidden border", i===imgIdx? "border-[color:var(--blue)]" : "border-[color:var(--border)] hover:brightness-110")}> 
                    <img src={src} alt={`Thumb ${i+1}`} className="absolute inset-0 w-full h-full object-cover"/>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 border-t md:border-t-0 md:border-l border-[color:var(--border)]">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold">{data.title}</h4>
                <div className="text-2xl font-extrabold">{formatBRL(data.price)}</div>
              </div>
              <p className="mt-1 text-[color:var(--text-muted)]">{data.desc}</p>

              <div className="mt-4">
                <div className="text-sm mb-2">Tipo de compra</div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={()=>setTipo('padrao')} className={classNames("px-3 py-1 rounded-full border", tipo==='padrao'? "bg-[color:var(--chip-active)] border-[color:var(--border)]" : "bg-[color:var(--chip)] border-[color:var(--border)]")}>Licença Padrão</button>
                  <button onClick={()=>setTipo('estendida')} className={classNames("px-3 py-1 rounded-full border", tipo==='estendida'? "bg-[color:var(--chip-active)] border-[color:var(--border)]" : "bg-[color:var(--chip)] border-[color:var(--border)]")}>Licença Estendida</button>
                  <button onClick={()=>setTipo('assinatura')} className={classNames("px-3 py-1 rounded-full border", tipo==='assinatura'? "bg-[color:var(--chip-active)] border-[color:var(--border)]" : "bg-[color:var(--chip)] border-[color:var(--border)]")}>Assinatura</button>
                </div>
              </div>

              <div className="mt-4 text-sm">
                <div className="font-semibold">Opções de parcelamento</div>
                <div className="mt-1 text-[color:var(--text-muted)]">em até {parcelas}x de {formatBRL(valorParcela)} sem juros (exemplo)</div>
              </div>

              <div className="mt-4 text-sm">
                <div className="font-semibold">Calcular frete (teste)</div>
                <div className="flex gap-2 mt-1">
                  <input value={cep} onChange={e=>setCep(e.target.value)} placeholder="CEP (apenas números)" className="flex-1 px-3 py-2 rounded-lg bg-[color:var(--bg)] border border-[color:var(--border)] outline-none"/>
                  <button onClick={calcFrete} className="btn px-3 py-2 rounded-lg bg-[color:var(--blue)] text-white">Calcular</button>
                </div>
                {frete && (
                  <div className={classNames("mt-2 text-sm", frete.erro? "text-red-400" : "text-[color:var(--text-muted)]")}> 
                    {frete.erro? frete.msg : (frete.valor===0? "Frete grátis • " : `Frete ${formatBRL(frete.valor)} • `)}Prazo: {frete.prazo}
                  </div>
                )}
              </div>

              <div className="mt-5 flex gap-2">
                <button onClick={()=>handleBuy(data.title)} className="btn px-4 py-3 rounded-xl bg-[color:var(--green)] text-[#07120a] font-semibold">Comprar agora</button>
                <button onClick={onClose} className="btn px-4 py-3 rounded-xl bg-[color:var(--chip)]">Voltar</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function FaqItem({ q, a }){
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const [h, setH] = useState(0);

  useEffect(()=>{ if(open && ref.current){ setH(ref.current.scrollHeight); } }, [open]);

  return (
    <div className="border-b last:border-b-0 border-[color:var(--border)]">
      <button onClick={()=>setOpen(o=>!o)} className="w-full text-left px-4 py-4 flex items-center justify-between bg-[color:var(--bg-soft)] font-bold">
        {q}<span>{open?"–":"+"}</span>
      </button>
      <div className="collapse px-4" style={{height: open? h : 0, opacity: open? 1 : 0}}>
        <div ref={ref} className="pb-4 text-[color:var(--text-muted)]">{a}</div>
      </div>
    </div>
  );
}
