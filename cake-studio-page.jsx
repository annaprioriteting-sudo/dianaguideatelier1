"use client";
import { useState, useRef } from "react";

// ─── ДАННЫЕ ───────────────────────────────────────────────

const GOALS = [
  { id: "instagram", icon: "◈", label: "Фото для Instagram", hint: "Портфолио, продажи, личный бренд" },
  { id: "process",   icon: "◇", label: "Процесс работы",     hint: "Backstage, руки мастера, кухня" },
  { id: "cut",       icon: "◉", label: "Разрез торта",        hint: "Начинка в кадре, красивая тарелка" },
];

const TIERS_LIST = [1, 2, 3, 4, 5];

const WEIGHTS = [
  { id: "s",    label: "до 2 кг" },
  { id: "m",    label: "2–4 кг" },
  { id: "l",    label: "4–8 кг" },
  { id: "xl",   label: "8–15 кг" },
  { id: "xxl",  label: "от 15 кг" },
];

const COATINGS = [
  "Крем-чиз", "Масляный крем", "Велюр", "Шоколадный ганаш",
  "Зеркальная глазурь", "Мастика", "Карамель", "Взбитые сливки",
  "Швейцарская меренга", "Итальянская меренга", "Корейский крем",
  "Муссовое покрытие", "Декор без покрытия", "Другое",
];

const FILLINGS = [
  "Малина", "Клубника", "Черника", "Вишня",
  "Фисташка", "Карамель", "Шоколад", "Ваниль",
  "Лимон", "Манго", "Маракуйя", "Фундук",
  "Крем-брюле", "Тирамису", "Чизкейк", "Медовик",
];

const LOCATIONS = [
  {
    id: "cyclorama",
    label: "Белая циклорама",
    floor: "III этаж",
    desc: "Бесшовный белый фон 9×10 м. Чистая форма торта, мягкая тень, точный цвет. Идеально для каталога, Instagram, маркетплейса.",
    zones: [
      { id: "center", label: "Центр", hint: "Торт один на фоне, строгий кадр" },
      { id: "table",  label: "Стол",  hint: "Мраморная подставка, боковой свет" },
      { id: "floor",  label: "Пол",   hint: "Низкий угол, архитектурный кадр" },
    ],
    custom: true, // можно добавить реквизит
  },
  {
    id: "kitchen",
    label: "Кухня шефа",
    floor: "III этаж",
    desc: "Мраморный остров Calacatta Viola 200×100 см, дубовые фасады, медная утварь. Живой рабочий процесс. Для процессных кадров и backstage.",
    zones: [
      { id: "island",  label: "Мраморный остров", hint: "Торт на острове, кухня в глубине" },
      { id: "hands",   label: "Руки мастера",      hint: "Крупный план, украшение, крем" },
      { id: "window",  label: "Окно",              hint: "Утренний свет, пар, атмосфера" },
    ],
    custom: false,
  },
  {
    id: "grand_hall",
    label: "Большой зал торта",
    floor: "III этаж",
    desc: "Зал 8×12 м, потолок 4 м, колонны из известняка. Для крупных ярусных и свадебных тортов. Мраморный подиум, шёлковые шторы.",
    zones: [
      { id: "podium",  label: "Мраморный подиум",  hint: "Торт на подиуме, высокий кадр" },
      { id: "arch",    label: "Арка",               hint: "Торт в арке, классическая подача" },
      { id: "window",  label: "Высокое окно",       hint: "Контровой свет, торт в силуэте" },
    ],
    custom: false,
  },
  {
    id: "silk_hall",
    label: "Зал шёлковых драпировок",
    floor: "III этаж",
    desc: "Шёлк ivory, латунные кольца, рассеянный свет. Романтика, люкс, свадебная подача. Для тортов с нежным декором и цветами.",
    zones: [
      { id: "drape",   label: "Шёлковый фон",      hint: "Торт на фоне драпировок" },
      { id: "console", label: "Консоль",            hint: "Латунный столик, свечи рядом" },
      { id: "floor",   label: "Напольный кадр",     hint: "Шёлк на полу, низкий угол" },
    ],
    custom: false,
  },
  {
    id: "limestone",
    label: "Известняковый атриум",
    floor: "III этаж",
    desc: "Тёплый известняк, окна в пол, живые растения. Естественный дневной свет. Для тортов с живыми цветами и органическим декором.",
    zones: [
      { id: "stone",   label: "Каменный стол",      hint: "Торт на известняке, зелень рядом" },
      { id: "window",  label: "Свет из окна",        hint: "Окно в пол, торт в луче света" },
      { id: "plant",   label: "Среди растений",      hint: "Ботанический кадр, живая атмосфера" },
    ],
    custom: false,
  },
];

const LIGHTS = [
  { id: "morning", label: "Утренний",    hint: "Мягкий боковой, длинные тени, нежность" },
  { id: "day",     label: "Дневной",     hint: "Чистый белый, точные цвета, каталог" },
  { id: "evening", label: "Вечерний",    hint: "Тёплый золотой, атмосфера, роскошь" },
];

// ─── КОМПОНЕНТ ────────────────────────────────────────────

export default function CakeStudioPage() {
  const [goal, setGoal]           = useState("");
  const [imageB64, setImageB64]   = useState("");
  const [imagePreview, setImgPre] = useState("");
  const [imageName, setImgName]   = useState("");
  const [tiers, setTiers]         = useState(1);
  const [tierDiams, setTierDiams] = useState({ 0: 20 });
  const [weight, setWeight]       = useState("");
  const [coating, setCoating]     = useState("");
  const [hasTopper, setHasTopper] = useState(false);
  const [fillings, setFillings]   = useState([]);
  const [location, setLocation]   = useState("");
  const [zone, setZone]           = useState("");
  const [customProp, setCustom]   = useState("");
  const [light, setLight]         = useState("");
  const [result, setResult]       = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const fileRef = useRef();

  const loc = LOCATIONS.find(l => l.id === location);

  function handleImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImgName(file.name);
    const reader = new FileReader();
    reader.onload = ev => {
      setImgPre(ev.target.result);
      setImageB64(ev.target.result.split(",")[1]);
    };
    reader.readAsDataURL(file);
  }

  function setDiam(idx, val) {
    setTierDiams(prev => ({ ...prev, [idx]: Math.max(8, Math.min(60, val)) }));
  }

  function toggleFilling(f) {
    setFillings(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]);
  }

  function buildPrompt() {
    const goalLabel = GOALS.find(g => g.id === goal)?.label || "";
    const locLabel  = loc?.label || "";
    const zoneLabel = loc?.zones.find(z => z.id === zone)?.label || "";
    const lightLabel = LIGHTS.find(l => l.id === light)?.label || "";

    const diamStr = Array.from({length: tiers}, (_, i) =>
      `ярус ${i+1}: диаметр ${tierDiams[i] || 20} см`
    ).join(", ");

    return [
      `ПРОФЕССИОНАЛЬНАЯ ФОТОСЕССИЯ ТОРТА — Diana Guide Atelier, III кондитерский этаж.`,
      ``,
      `ЦЕЛЬ СЪЁМКИ: ${goalLabel}.`,
      ``,
      `АБСОЛЮТНЫЙ РЕФЕРЕНС-ЛОК:`,
      imageB64
        ? `Загружено реальное фото торта кондитера. Это единственный источник истины.`
        : `Фото не загружено. Строить только по параметрам ниже.`,
      `НЕ переделывать торт. НЕ улучшать. НЕ добавлять то чего нет на фото.`,
      `Сохранить ТОЧНО: все ярусы, пропорции, текстуру покрытия, цвет, каждый декоративный элемент, топпер, инициалы, фигуры.`,
      `Разрешено менять ТОЛЬКО: фон, локацию, свет, угол камеры, поверхность под тортом.`,
      ``,
      `ПАРАМЕТРЫ ТОРТА (для точного масштаба в кадре):`,
      `Количество ярусов: ${tiers}.`,
      `Размеры: ${diamStr}.`,
      weight ? `Вес: ${WEIGHTS.find(w=>w.id===weight)?.label}.` : "",
      coating ? `Покрытие: ${coating}.` : "",
      hasTopper ? `На торте есть топпер / инициалы / фигура — сохранить точно как на фото.` : "",
      goal === "cut" && fillings.length ? `Начинка для разреза: ${fillings.join(", ")}. Разрез — прямоугольный кусок на дорогой тарелке, слои чёткие.` : "",
      ``,
      `ФИЗИКА ТОРТА:`,
      `Торт стоит на реальной поверхности с контактной тенью.`,
      `Крем имеет реальную текстуру: следы шпателя, вес, неровности.`,
      `Все декоративные элементы физически прикреплены, имеют тени и вес.`,
      `Доска под тортом соответствует диаметру нижнего яруса.`,
      `Никаких парящих предметов. Никакой идеальной ИИ-симметрии.`,
      ``,
      `ЛОКАЦИЯ: ${locLabel}${zoneLabel ? ` · зона: ${zoneLabel}` : ""}.`,
      loc ? loc.desc : "",
      customProp ? `Дополнительный реквизит в циклораме: ${customProp}.` : "",
      ``,
      `СВЕТ: ${lightLabel}.`,
      light === "morning" ? `Мягкий боковой свет, длинные тени, рассеянный. Температура 4500K.` : "",
      light === "day"     ? `Чистый дневной свет, нейтральный, точная передача цвета. 5500K.` : "",
      light === "evening" ? `Тёплый золотой свет, 3200K, атмосферный, контровой с заполнением.` : "",
      ``,
      `КОМАНДА: арт-директор, кондитерский арт-директор, фотограф, световой директор, сет-стилист, ретушёр.`,
      `КАЧЕСТВО: реальная editorial фотография, не AI-рендер. Физическая реальность. Никаких случайных предметов.`,
    ].filter(Boolean).join("\n");
  }

  async function generate() {
    if (!goal)     { setError("Выберите цель съёмки"); return; }
    if (!location) { setError("Выберите локацию"); return; }
    if (!light)    { setError("Выберите свет"); return; }
    setError(""); setLoading(true); setResult(null);

    const subjects = imageB64 ? [{
      name: imageName || "cake.jpg",
      type: "cake",
      preview: imageB64,
      fileName: imageName,
    }] : [];

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: buildPrompt(),
          idea: buildPrompt(),
          clientType: "confectioner",
          output: goal === "instagram" ? "instagram" : goal === "process" ? "backstage" : "editorial",
          zone: location,
          subjects,
          referenceCount: subjects.length,
          cakeTiers: tiers,
          cakeWeight: weight,
          coating,
          hasTopper,
          fillings,
          shootGoal: goal,
        })
      });
      const data = await res.json();
      setResult(data);
    } catch(e) {
      setError("Ошибка: " + e.message);
    } finally {
      setLoading(false);
    }
  }

  // ─── STYLES ───────────────────────────────────────────────
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{--cr:#FAF7F2;--ink:#1A1714;--gold:#9E7E4F;--mu:#8A7F72;--bo:rgba(158,126,79,.18);--wa:#F4EFE6;--er:#8d3d2f}
    body{background:var(--cr);color:var(--ink);font-family:'Jost',sans-serif;font-weight:300;-webkit-font-smoothing:antialiased}

    /* NAV */
    .nav{position:fixed;top:0;left:0;right:0;z-index:100;height:60px;padding:0 40px;
      display:flex;align-items:center;justify-content:space-between;
      background:rgba(250,247,242,.96);backdrop-filter:blur(16px);border-bottom:1px solid var(--bo)}
    .navBrand{font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:300;color:var(--ink);text-decoration:none}
    .navBack{font-size:9px;letter-spacing:.26em;text-transform:uppercase;color:var(--mu);text-decoration:none;transition:color .2s}
    .navBack:hover{color:var(--gold)}

    /* HERO */
    .hero{padding:96px 40px 52px;border-bottom:1px solid var(--bo);max-width:700px}
    .heroEye{font-size:9px;letter-spacing:.38em;text-transform:uppercase;color:var(--gold);margin-bottom:20px}
    .heroTitle{font-family:'Cormorant Garamond',serif;font-size:clamp(44px,5vw,68px);font-weight:300;line-height:1;margin-bottom:18px}
    .heroTitle em{font-style:italic;color:var(--gold)}
    .heroSub{font-size:14px;line-height:1.85;color:var(--mu);max-width:500px}

    /* STEPS */
    .steps{padding:0 40px 120px}

    /* STEP */
    .step{padding:52px 0;border-bottom:1px solid var(--bo)}
    .step:last-child{border-bottom:none}
    .stepNum{font-size:9px;letter-spacing:.34em;text-transform:uppercase;color:var(--gold);margin-bottom:10px}
    .stepTitle{font-family:'Cormorant Garamond',serif;font-size:30px;font-weight:300;margin-bottom:6px}
    .stepHint{font-size:13px;color:var(--mu);margin-bottom:28px;line-height:1.65}

    /* GOAL CARDS */
    .goalGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
    .goalCard{border:1px solid var(--bo);padding:28px 22px;text-align:left;cursor:pointer;
      background:transparent;transition:all .2s;color:var(--ink)}
    .goalCard:hover{border-color:var(--gold);background:var(--wa)}
    .goalCard.act{border-color:var(--gold);background:var(--wa)}
    .goalIcon{font-size:22px;margin-bottom:14px;display:block;color:var(--gold)}
    .goalLabel{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:400;display:block;margin-bottom:6px}
    .goalHint{font-size:12px;color:var(--mu);display:block;line-height:1.5}

    /* UPLOAD */
    .upload{border:1px dashed rgba(158,126,79,.35);padding:44px;text-align:center;
      cursor:pointer;transition:all .2s;position:relative;background:transparent}
    .upload:hover{border-color:var(--gold);background:var(--wa)}
    .upload input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}
    .upIcon{font-size:28px;color:var(--gold);margin-bottom:12px}
    .upLabel{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}
    .upSub{font-size:12px;color:var(--mu);margin-top:8px}
    .upPreview{width:100%;max-height:320px;object-fit:contain;margin-bottom:14px;display:block}
    .upName{font-size:11px;color:var(--gold);letter-spacing:.1em}

    /* TIERS */
    .tiersRow{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:32px}
    .tierBtn{width:52px;height:52px;border:1px solid var(--bo);background:transparent;
      font-family:'Cormorant Garamond',serif;font-size:22px;cursor:pointer;
      transition:all .18s;color:var(--ink);display:flex;align-items:center;justify-content:center}
    .tierBtn:hover{border-color:var(--gold)}
    .tierBtn.act{border-color:var(--gold);background:var(--wa)}

    /* DIAM ROWS */
    .diamRows{display:flex;flex-direction:column;gap:14px}
    .diamRow{display:flex;align-items:center;gap:16px}
    .diamLabel{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--mu);min-width:80px}
    .diamCtrl{display:flex;align-items:center;gap:0;border:1px solid var(--bo)}
    .diamBtn{width:40px;height:40px;border:none;background:transparent;font-size:18px;
      cursor:pointer;color:var(--ink);transition:background .15s}
    .diamBtn:hover{background:var(--wa)}
    .diamVal{width:56px;height:40px;text-align:center;border:none;border-left:1px solid var(--bo);
      border-right:1px solid var(--bo);background:transparent;font-family:'Jost',sans-serif;
      font-size:15px;color:var(--ink)}
    .diamUnit{font-size:12px;color:var(--mu)}

    /* WEIGHT */
    .weightRow{display:flex;gap:10px;flex-wrap:wrap}
    .wBtn{border:1px solid var(--bo);padding:11px 18px;background:transparent;
      font-size:13px;cursor:pointer;transition:all .18s;color:var(--ink);letter-spacing:.04em}
    .wBtn:hover{border-color:var(--gold)}
    .wBtn.act{border-color:var(--gold);background:var(--wa)}

    /* CHIPS */
    .chips{display:flex;flex-wrap:wrap;gap:10px}
    .chip{border:1px solid var(--bo);padding:10px 16px;background:transparent;
      font-size:12px;letter-spacing:.04em;cursor:pointer;transition:all .18s;color:var(--ink)}
    .chip:hover{border-color:var(--gold)}
    .chip.act{border-color:var(--gold);background:var(--wa)}

    /* TOPPER */
    .topperRow{display:flex;gap:12px;margin-top:20px}
    .topperBtn{border:1px solid var(--bo);padding:12px 22px;background:transparent;
      font-size:13px;cursor:pointer;transition:all .18s;color:var(--ink)}
    .topperBtn:hover{border-color:var(--gold)}
    .topperBtn.act{border-color:var(--gold);background:var(--wa)}

    /* LOCATIONS */
    .locGrid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
    .locCard{border:1px solid var(--bo);padding:0;text-align:left;cursor:pointer;
      background:transparent;transition:all .2s;color:var(--ink);overflow:hidden}
    .locCard:hover{border-color:var(--gold)}
    .locCard.act{border-color:var(--gold)}
    .locImg{width:100%;height:160px;background:var(--wa);display:flex;align-items:center;
      justify-content:center;border-bottom:1px solid var(--bo);position:relative;overflow:hidden}
    .locImgPlaceholder{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--mu)}
    .locBody{padding:20px 22px}
    .locFloor{font-size:9px;letter-spacing:.28em;text-transform:uppercase;color:var(--gold);margin-bottom:8px}
    .locName{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:400;margin-bottom:8px}
    .locDesc{font-size:12px;color:var(--mu);line-height:1.6}

    /* ZONES */
    .zones{margin-top:24px}
    .zonesTitle{font-size:10px;letter-spacing:.28em;text-transform:uppercase;color:var(--gold);margin-bottom:14px}
    .zoneRow{display:flex;gap:10px;flex-wrap:wrap}
    .zoneBtn{border:1px solid var(--bo);padding:10px 16px;background:transparent;
      font-size:12px;cursor:pointer;transition:all .18s;color:var(--ink);text-align:left}
    .zoneBtn strong{display:block;font-weight:400;margin-bottom:2px}
    .zoneBtn span{font-size:11px;color:var(--mu)}
    .zoneBtn:hover{border-color:var(--gold)}
    .zoneBtn.act{border-color:var(--gold);background:var(--wa)}

    /* CUSTOM PROP */
    .customInput{margin-top:20px}
    .customLabel{font-size:9px;letter-spacing:.28em;text-transform:uppercase;color:var(--gold);margin-bottom:10px;display:block}
    .customField{width:100%;border:none;border-bottom:1px solid rgba(26,23,20,.2);
      padding:10px 0;font-family:'Jost',sans-serif;font-size:14px;color:var(--ink);
      background:transparent;outline:none;transition:border-color .2s}
    .customField:focus{border-bottom-color:var(--gold)}

    /* LIGHT */
    .lightGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
    .lightCard{border:1px solid var(--bo);padding:24px 20px;text-align:left;cursor:pointer;
      background:transparent;transition:all .2s;color:var(--ink)}
    .lightCard:hover{border-color:var(--gold);background:var(--wa)}
    .lightCard.act{border-color:var(--gold);background:var(--wa)}
    .lightName{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:400;margin-bottom:6px}
    .lightHint{font-size:12px;color:var(--mu);line-height:1.5}

    /* ERROR */
    .err{color:var(--er);font-size:13px;padding:12px 16px;border:1px solid rgba(141,61,47,.2);
      background:rgba(141,61,47,.04);margin-bottom:16px}

    /* STICKY BOTTOM */
    .bottom{position:fixed;bottom:0;left:0;right:0;z-index:100;
      background:rgba(250,247,242,.97);backdrop-filter:blur(12px);
      border-top:1px solid var(--bo);padding:20px 40px;
      display:flex;align-items:center;justify-content:space-between;gap:20px}
    .bottomHint{font-size:12px;color:var(--mu);line-height:1.6}
    .bottomHint strong{color:var(--gold);font-weight:400}
    .submitBtn{padding:18px 48px;background:var(--ink);color:var(--cr);border:none;
      font-family:'Jost',sans-serif;font-size:10px;letter-spacing:.3em;text-transform:uppercase;
      cursor:pointer;transition:opacity .2s;white-space:nowrap;flex-shrink:0}
    .submitBtn:hover{opacity:.82}
    .submitBtn:disabled{opacity:.4;cursor:wait}

    /* RESULT */
    .resultWrap{margin:0 40px 140px;border:1px solid var(--bo);padding:40px}
    .resultEye{font-size:9px;letter-spacing:.34em;text-transform:uppercase;color:var(--gold);margin-bottom:16px}
    .resultHead{font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:300;margin-bottom:20px}
    .resultPre{font-size:12px;line-height:1.75;color:var(--mu);white-space:pre-wrap;
      max-height:280px;overflow-y:auto;border:1px solid var(--bo);padding:20px;margin-bottom:20px}
    .resultBtns{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:24px}
    .resultBtn{border:1px solid var(--bo);background:transparent;padding:12px 22px;
      font-size:10px;letter-spacing:.2em;text-transform:uppercase;cursor:pointer;
      text-decoration:none;color:var(--ink);transition:all .18s}
    .resultBtn:hover{background:var(--ink);color:var(--cr);border-color:var(--ink)}
    .resultImg{width:100%;max-width:680px;display:block;border:1px solid var(--bo);margin-top:8px}

    /* DISCLAIMER */
    .disclaimer{font-size:11px;color:var(--mu);border-top:1px solid var(--bo);
      padding:20px 40px;line-height:1.7;margin-bottom:80px}

    @media(max-width:720px){
      .nav{padding:0 20px}
      .hero{padding:88px 20px 40px}
      .steps{padding:0 20px 120px}
      .goalGrid{grid-template-columns:1fr}
      .locGrid{grid-template-columns:1fr}
      .lightGrid{grid-template-columns:1fr}
      .bottom{padding:16px 20px;flex-direction:column;align-items:stretch}
      .submitBtn{text-align:center}
      .resultWrap{margin:0 20px 120px;padding:24px}
      .disclaimer{padding:16px 20px}
    }
  `;

  return (
    <main>
      <style>{css}</style>

      {/* NAV */}
      <nav className="nav">
        <a href="/studio" className="navBrand">Diana Guide · Кондитерский этаж</a>
        <a href="/studio" className="navBack">← Студия</a>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="heroEye">III Floor · L.Karapunarly Pastry Atelier</div>
        <h1 className="heroTitle">Ваш торт<br /><em>в нашей студии</em></h1>
        <p className="heroSub">
          Загрузите фото торта, укажите параметры — и программа подготовит
          точное задание для команды. Ваш торт встанет в студии именно таким,
          каким вы его создали.
        </p>
      </section>

      <div className="steps">

        {/* ШАГ 1 — ЦЕЛЬ */}
        <div className="step">
          <div className="stepNum">01</div>
          <div className="stepTitle">Что снимаем</div>
          <div className="stepHint">Выберите одно — от этого зависит весь кадр.</div>
          <div className="goalGrid">
            {GOALS.map(g => (
              <button key={g.id} className={"goalCard" + (goal===g.id?" act":"")} onClick={()=>setGoal(g.id)}>
                <span className="goalIcon">{g.icon}</span>
                <span className="goalLabel">{g.label}</span>
                <span className="goalHint">{g.hint}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ШАГ 2 — ФОТО */}
        <div className="step">
          <div className="stepNum">02</div>
          <div className="stepTitle">Фото вашего торта</div>
          <div className="stepHint">
            Это главный референс. Система сохранит каждую деталь —
            цвет, текстуру, декор, форму. Ничего не придумает сама.
          </div>
          <div className="upload" onClick={()=>fileRef.current?.click()}>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} />
            {imagePreview ? (
              <>
                <img src={imagePreview} alt="preview" className="upPreview" />
                <div className="upName">✓ {imageName}</div>
              </>
            ) : (
              <>
                <div className="upIcon">⊕</div>
                <div className="upLabel">Загрузить фото торта</div>
                <div className="upSub">JPG, PNG · нажмите или перетащите сюда</div>
              </>
            )}
          </div>
        </div>

        {/* ШАГ 3 — ПАРАМЕТРЫ */}
        <div className="step">
          <div className="stepNum">03</div>
          <div className="stepTitle">Параметры торта</div>
          <div className="stepHint">
            Укажите то что система не видит на фото — размеры и вес.
            Это нужно для точного масштаба в кадре и выбора подставки.
          </div>

          {/* Ярусы */}
          <div style={{marginBottom:32}}>
            <div style={{fontSize:10,letterSpacing:".26em",textTransform:"uppercase",color:"var(--gold)",marginBottom:14}}>
              Количество ярусов
            </div>
            <div className="tiersRow">
              {TIERS_LIST.map(n => (
                <button key={n} className={"tierBtn"+(tiers===n?" act":"")} onClick={()=>setTiers(n)}>{n}</button>
              ))}
            </div>
          </div>

          {/* Диаметры */}
          <div style={{marginBottom:32}}>
            <div style={{fontSize:10,letterSpacing:".26em",textTransform:"uppercase",color:"var(--gold)",marginBottom:14}}>
              Диаметр каждого яруса
            </div>
            <div className="diamRows">
              {Array.from({length:tiers},(_,i)=>(
                <div className="diamRow" key={i}>
                  <div className="diamLabel">
                    {tiers===1 ? "Торт" : i===0 ? `Ярус ${i+1} (нижний)` : i===tiers-1 ? `Ярус ${i+1} (верхний)` : `Ярус ${i+1}`}
                  </div>
                  <div className="diamCtrl">
                    <button className="diamBtn" onClick={()=>setDiam(i,(tierDiams[i]||20)-2)}>−</button>
                    <input className="diamVal" type="number" value={tierDiams[i]||20}
                      onChange={e=>setDiam(i,parseInt(e.target.value)||20)} />
                    <button className="diamBtn" onClick={()=>setDiam(i,(tierDiams[i]||20)+2)}>+</button>
                  </div>
                  <div className="diamUnit">см</div>
                </div>
              ))}
            </div>
          </div>

          {/* Вес */}
          <div style={{marginBottom:32}}>
            <div style={{fontSize:10,letterSpacing:".26em",textTransform:"uppercase",color:"var(--gold)",marginBottom:14}}>
              Вес торта
            </div>
            <div className="weightRow">
              {WEIGHTS.map(w=>(
                <button key={w.id} className={"wBtn"+(weight===w.id?" act":"")} onClick={()=>setWeight(w.id)}>
                  {w.label}
                </button>
              ))}
            </div>
          </div>

          {/* Покрытие */}
          <div style={{marginBottom:32}}>
            <div style={{fontSize:10,letterSpacing:".26em",textTransform:"uppercase",color:"var(--gold)",marginBottom:14}}>
              Покрытие торта
            </div>
            <div className="chips">
              {COATINGS.map(c=>(
                <button key={c} className={"chip"+(coating===c?" act":"")} onClick={()=>setCoating(c)}>{c}</button>
              ))}
            </div>
          </div>

          {/* Топпер / инициалы */}
          <div>
            <div style={{fontSize:10,letterSpacing:".26em",textTransform:"uppercase",color:"var(--gold)",marginBottom:14}}>
              Топпер, инициалы или фигура на торте
            </div>
            <div className="topperRow">
              {[{v:true,l:"Есть — сохранить точно"},{v:false,l:"Нет"}].map(opt=>(
                <button key={String(opt.v)} className={"topperBtn"+(hasTopper===opt.v?" act":"")}
                  onClick={()=>setHasTopper(opt.v)}>{opt.l}</button>
              ))}
            </div>
          </div>

          {/* Начинка — только для разреза */}
          {goal === "cut" && (
            <div style={{marginTop:32}}>
              <div style={{fontSize:10,letterSpacing:".26em",textTransform:"uppercase",color:"var(--gold)",marginBottom:8}}>
                Начинка (для разреза)
              </div>
              <div style={{fontSize:12,color:"var(--mu)",marginBottom:14}}>
                Выберите все слои — они будут чётко видны в кадре
              </div>
              <div className="chips">
                {FILLINGS.map(f=>(
                  <button key={f} className={"chip"+(fillings.includes(f)?" act":"")} onClick={()=>toggleFilling(f)}>{f}</button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ШАГ 4 — ЛОКАЦИЯ */}
        <div className="step">
          <div className="stepNum">04</div>
          <div className="stepTitle">Локация в студии</div>
          <div className="stepHint">
            Выберите где поставим торт. Каждая локация — реальное пространство
            на III этаже. Фотографии появятся позже.
          </div>
          <div className="locGrid">
            {LOCATIONS.map(l=>(
              <button key={l.id} className={"locCard"+(location===l.id?" act":"")}
                onClick={()=>{setLocation(l.id);setZone("");setCustom("")}}>
                <div className="locImg">
                  <span className="locImgPlaceholder">Фото локации · скоро</span>
                </div>
                <div className="locBody">
                  <div className="locFloor">{l.floor}</div>
                  <div className="locName">{l.label}</div>
                  <div className="locDesc">{l.desc}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Фотозоны выбранной локации */}
          {loc && (
            <div className="zones">
              <div className="zonesTitle">Фотозона в {loc.label}</div>
              <div className="zoneRow">
                {loc.zones.map(z=>(
                  <button key={z.id} className={"zoneBtn"+(zone===z.id?" act":"")} onClick={()=>setZone(z.id)}>
                    <strong>{z.label}</strong>
                    <span>{z.hint}</span>
                  </button>
                ))}
              </div>
              {/* Кастомный реквизит только для циклорамы */}
              {loc.custom && (
                <div className="customInput">
                  <span className="customLabel">Добавить свой реквизит или пожелание (необязательно)</span>
                  <input className="customField"
                    placeholder="например: живые пионы рядом, атласная лента, свечи..."
                    value={customProp}
                    onChange={e=>setCustom(e.target.value)}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* ШАГ 5 — СВЕТ */}
        <div className="step">
          <div className="stepNum">05</div>
          <div className="stepTitle">Свет</div>
          <div className="stepHint">Выберите характер света — он определяет настроение кадра.</div>
          <div className="lightGrid">
            {LIGHTS.map(l=>(
              <button key={l.id} className={"lightCard"+(light===l.id?" act":"")} onClick={()=>setLight(l.id)}>
                <div className="lightName">{l.label}</div>
                <div className="lightHint">{l.hint}</div>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* RESULT */}
      {result && (
        <div className="resultWrap">
          <div className="resultEye">Техническое задание готово</div>
          <div className="resultHead">Промпт для съёмки</div>
          <div className="resultPre">{result.promptPreview || result.prompt || JSON.stringify(result,null,2)}</div>
          <div className="resultBtns">
            <button className="resultBtn"
              onClick={()=>navigator.clipboard.writeText(result.promptPreview||result.prompt||"")}>
              Скопировать промпт
            </button>
            {result.imageUrl && (
              <>
                <a className="resultBtn" href={result.imageUrl} target="_blank" rel="noopener noreferrer">Открыть</a>
                <a className="resultBtn" href={result.imageUrl} download>Скачать</a>
              </>
            )}
          </div>
          {result.imageUrl && <img src={result.imageUrl} alt="result" className="resultImg" />}
        </div>
      )}

      {/* DISCLAIMER */}
      <div className="disclaimer">
        AI-превью — визуализация для подготовки съёмки. Реальные фотографии создаются командой Diana Guide Atelier
        в день сессии. Все права на изображения ваших тортов остаются за вами.
      </div>

      {/* STICKY SUBMIT */}
      <div className="bottom">
        <div className="bottomHint">
          {imageB64 ? <><strong>✓ Фото загружено</strong> · {imageName}<br /></> : "Загрузите фото торта для точного результата · "}
          {goal && <>{GOALS.find(g=>g.id===goal)?.label}</>}
          {location && <> · {loc?.label}</>}
          {light && <> · {LIGHTS.find(l=>l.id===light)?.label} свет</>}
        </div>
        {error && <div className="err">{error}</div>}
        <button className="submitBtn" onClick={generate} disabled={loading}>
          {loading ? "Студия готовит кадр..." : "Подготовить съёмку →"}
        </button>
      </div>

    </main>
  );
}
