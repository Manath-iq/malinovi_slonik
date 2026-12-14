import { useRef, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  MapPin,
  Menu,
  X,
  Phone,
  Plus,
  MessageCircle,
} from "lucide-react";
import "@fontsource-variable/nunito";
import "@fontsource/dela-gothic-one/latin.css";
import "@fontsource/dela-gothic-one/cyrillic.css";
import "./style.css";
import { Confetti, useScrollReveals } from "./Motion";
import { Party, type Plan } from "./Party";

const programs = [
  [
    "birthday",
    "День рождения",
    "Придумаем историю про именинника, подберём героев и устроим поздравление с тортом.",
  ],
  [
    "artist",
    "Аниматоры",
    "Любимый персонаж придёт в гости, познакомит детей и вовлечёт их в игры, песни и танцы.",
  ],
  [
    "craft",
    "Мастер-классы",
    "Предложим занятие по возрасту, чтобы каждый успел сделать что-то своими руками и забрать домой.",
  ],
];
const questions = [
  [
    "Сколько стоит праздник?",
    "Стоимость зависит от длительности, числа артистов, площадки и оформления. Укажите дату, возраст и количество детей, чтобы мы предложили варианты с ценами.",
  ],
  [
    "Где можно провести праздник?",
    "Мы выезжаем к вам. Если места пока нет, поможем найти площадку у наших партнёров в Нижнекамске.",
  ],
  [
    "Можно провести программу на татарском?",
    "Да, выберите татарский язык при подборе программы. Уточним, какие артисты свободны в ваш день.",
  ],
  [
    "Поможете с тортом и оформлением?",
    "Да, подберём оформление, свяжемся с кондитером и поможем пригласить фотографа. Расскажите, что любит ребёнок, чтобы всё было в одной теме.",
  ],
];
const tel = "79172772146";
const links = [
  ["programs", "Программы"],
  ["ideas", "Идеи"],
  ["builder", "Конструктор"],
  ["faq", "Вопросы"],
  ["contacts", "Контакты"],
];
function Logo() {
  return (
    <a className="logo" href="#top">
      <img width="66" height="58" src="./slon.svg" alt="" />
      Малиновый
      <br />
      слон
    </a>
  );
}
function Call() {
  return (
    <a
      className="call"
      aria-label="Позвонить +7 917 277-21-46"
      href={"tel:+" + tel}
    >
      <Phone size={20} fill="currentColor" />
      <span>+7 917 277-21-46</span>
    </a>
  );
}
function Header() {
  const [open, set] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <Logo />
      <nav className={open ? "show" : ""}>
        {links.map(([id, text]) => (
          <a key={id} href={"#" + id} onClick={() => set(false)}>
            {text}
          </a>
        ))}
      </nav>
      <Call />
      <button
        className="toggle"
        aria-expanded={open}
        aria-label="Меню"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Art() {
  return (
    <div className="art">
      <svg
        viewBox="0 0 700 600"
        aria-hidden="true"
        fill="none"
        strokeLinecap="round"
        strokeWidth="9"
      >
        <path stroke="#ffcc25" d="M143 101l-31-30m63 11-9-44m-58 96-45-10" />
        <path
          stroke="#8f62fc"
          d="M534 76q58 10 54-22c-4-26-52 3-11 38q24 19 63-4M20 424l-19 16 27 16-20 23"
        />
        <path
          fill="#ffda44"
          d="M43 198Q56 251 91 257Q47 267 37 311Q31 267-9 254Q29 250 43 198M637 369Q656 427 690 424Q655 439 657 478Q638 439 600 442Q638 419 637 369"
        />
      </svg>
      <img
        src="./hero.webp"
        alt="Девочка в праздничном колпаке обнимает малинового слона"
        fetchPriority="high"
      />
      <Confetti/>
    </div>
  );
}
function Planner({
  choice,
  close,
  plan,
}: {
  choice: string;
  plan: Plan | null;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [program, select] = useState(choice);
  const [age, setAge] = useState(plan?.age ?? "");
  const [count, setCount] = useState("");
  const [date, setDate] = useState("");
  const [lang, setLang] = useState("Русский");
  const today = new Date();
  const min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  const text = [
    "Здравствуйте! Интересует детский праздник в Нижнекамске.",
    program && "Программа — " + program,
    plan?.summary,
    age && "Возраст — " + age,
    count && "Детей — " + count,
    date && "Дата — " + date.split("-").reverse().join("."),
    "Язык — " + lang,
    "Подскажите, какие есть варианты и сколько это стоит?",
  ]
    .filter(Boolean)
    .join("\n");
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          location.href =
            "https://wa.me/" + tel + "?text=" + encodeURIComponent(text);
        }}
      >
        <button
          className="close"
          type="button"
          aria-label="Закрыть"
          onClick={close}
        >
          <X />
        </button>
        <h2>{plan ? "Ваш праздник" : "Подбор программы"}</h2>
        {plan ? (
          <div className="recap">{plan.summary}</div>
        ) : (
          <label>
            Что вас интересует?
            <select value={program} onChange={(e) => select(e.target.value)}>
              <option value="">Помогите выбрать</option>
              {programs.map(([, title]) => (
                <option key={title}>{title}</option>
              ))}
            </select>
          </label>
        )}
        <div className="pair">
          <label>
            Возраст детей
            <input
              placeholder="5–7 лет"
              value={age}
              maxLength={30}
              onChange={(e) => setAge(e.target.value)}
            />
          </label>
          <label>
            Сколько детей
            <input
              type="number"
              min="1"
              placeholder="10"
              value={count}
              onChange={(e) => setCount(e.target.value)}
            />
          </label>
        </div>
        <label>
          Дата праздника
          <input
            type="date"
            min={min}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label>
          Язык программы
          <select value={lang} onChange={(e) => setLang(e.target.value)}>
            <option>Русский</option>
            <option>Татарский</option>
          </select>
        </label>
        <button className="cta">
          Обсудить в WhatsApp <ArrowUpRight />
        </button>
        <Call />
      </form>
    </dialog>
  );
}
function App() {
  useScrollReveals();
  const [plan, setPlan] = useState<Plan | null>(null);
  const [choice, set] = useState<string | null>(null);
  return (
    <>
      <main>
        <div id="top">
          <Header />
          <section className="hero">
            <div className="intro">
              <div className="city">
                <MapPin size={22} strokeWidth={2.6} />
                Нижнекамск
              </div>
              <h1>
                Детские
                <br />
                <span>
                  праздники
                  <svg viewBox="0 0 500 26" aria-hidden="true">
                    <path
                      fill="#ffcd29"
                      d="M0 22Q182 -14 484 9Q509 14 488 20Q217 5 8 26Z"
                    />
                  </svg>
                </span>
              </h1>
              <p>
                Придумаем сценарий, позовём любимых героев и устроим праздник на
                русском или татарском языке.
              </p>
              <a className="cta" href="#builder">
                Подобрать программу <ArrowUpRight size={26} />
              </a>
            </div>
            <Art />
          </section>
        </div>
        <div className="ribbon">
          <div>
            {Array.from({ length: 3 }, (_, i) =>
              [
                "Аниматоры",
                "Мастер-классы",
                "Дни рождения",
                "Аквагрим",
                "Оформление",
              ].map((s) => (
                <span key={i + s} aria-hidden={i !== 1}>
                  {s}
                </span>
              )),
            )}
          </div>
        </div>
        <section id="programs" className="wrap">
          <h2>Программы</h2>
          <div className="grid">
            {programs.map(([img, title, body]) => (
              <article key={img}>
                <img
                  loading="lazy"
                  src={"./" + img + ".webp"}
                  alt=""
                  width="960"
                  height="640"
                />
                <h3>{title}</h3>
                <p>{body}</p>
                <button onClick={() => set(title)}>
                  Узнать стоимость <ArrowUpRight />
                </button>
              </article>
            ))}
          </div>
        </section>
        <Party
          request={(value) => {
            setPlan(value);
            set("День рождения");
          }}
        />
        <section id="about" className="wrap">
          <h2>Малиновый слон</h2>
          <p>
            Мы — мастерская детских праздников в Нижнекамске. В нашей команде
            есть актёры, педагоги и поющие артисты. В костюмерной — больше сотни
            костюмов и персонажей.
          </p>
          <p>
            Расскажите, во что ребёнок любит играть. Из его любимых историй мы
            соберём сценарий, в котором главная роль достанется ему.
          </p>
        </section>
        <section id="faq" className="wrap">
          <h2>Частые вопросы</h2>
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </main>
      <footer id="contacts">
        <h2>Обсудим праздник?</h2>
        <Call />
        <div>
          <a href={"https://wa.me/" + tel}>
            <MessageCircle />
            WhatsApp
          </a>
          <a href="https://vk.com/malinoviislon">
            ВКонтакте <ArrowUpRight />
          </a>
        </div>
      </footer>
      {choice !== null && (
        <Planner
          choice={choice}
          plan={plan}
          close={() => {
            setPlan(null);
            set(null);
          }}
        />
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
