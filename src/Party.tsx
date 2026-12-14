import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Plus,
  Rocket,
  WandSparkles,
  Ship,
  CakeSlice,
  Camera,
  Palette,
  PartyPopper,
} from "lucide-react";

const stories = [
  {
    id: "space",
    label: "Космос",
    icon: Rocket,
    title: "Сигнал с Марса",
    body: "Из космоса пришло письмо, но половина звёздных букв пропала. Соберём экипаж, пройдём сквозь метеоритный дождь и расшифруем послание для именинника.",
    game: "Космическая экспедиция",
  },
  {
    id: "pirate",
    label: "Пираты",
    icon: Ship,
    title: "Остров сокровищ",
    body: "Капитан нашёл в бутылке обрывок карты. Чтобы добраться до сундука, юнгам предстоит освоить морские узлы, отыскать тайные метки и придумать пароль.",
    game: "Поиск клада по карте",
  },
  {
    id: "magic",
    label: "Магия",
    icon: WandSparkles,
    title: "Школа волшебства",
    body: "Из книги исчезло самое важное заклинание. Юные волшебники научатся говорить с лесными жителями и соберут из их подсказок слова, которые исполняют желания.",
    game: "Урок лесной магии",
  },
];
const extras = [
  { name: "Мастер-класс", mins: 30, icon: Palette },
  { name: "Дискотека", mins: 15, icon: PartyPopper },
  { name: "Фото с героями", mins: 10, icon: Camera },
  { name: "Чаепитие с тортом", mins: 20, icon: CakeSlice },
];
const times = Array.from(
  { length: 25 },
  (_, i) =>
    String(9 + Math.floor(i / 2)).padStart(2, "0") + (i % 2 ? ":30" : ":00"),
);

export type Plan = { age: string; summary: string };
export function Party({ request }: { request: (plan: Plan) => void }) {
  const [theme, setTheme] = useState(0);
  const [age, setAge] = useState(1);
  const [start, setStart] = useState("15:00");
  const [selected, toggle] = useState([2, 3]);
  const story = stories[theme];
  const ages = ["3–5 лет", "6–8 лет", "9–12 лет"];
  const activities = [
    { name: "Знакомство и разминка", mins: 10 },
    { name: story.game, mins: [20, 35, 50][age] },
    ...extras.filter((_, i) => selected.includes(i)),
  ];
  const [hours, minutes] = start.split(":").map(Number);
  const startMinutes = hours * 60 + minutes;
  const clock = (n: number) =>
    String(Math.floor(n / 60)).padStart(2, "0") +
    ":" +
    String(n % 60).padStart(2, "0");
  let end = startMinutes;
  const rows = activities.map(({ name, mins }) => {
    const time = clock(end);
    end += mins;
    return { name, time };
  });
  const total = end - startMinutes;
  const duration = [
    total >= 60 && Math.floor(total / 60) + " ч",
    total % 60 > 0 && (total % 60) + " мин",
  ]
    .filter(Boolean)
    .join(" ");
  const summary = [
    "Идея праздника — " + story.title,
    ...rows.map((row) => row.time + " " + row.name),
    clock(end) + " Завершение",
  ].join("\n");
  return (
    <>
      <section id="ideas" className="wrap">
        <h2>Идеи для праздника</h2>
        <div className="options themes">
          {stories.map(({ label, icon: Icon }, i) => (
            <button
              key={label}
              aria-pressed={i === theme}
              onClick={() => setTheme(i)}
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>
        <div className="story">
          <img
            key={story.id}
            src={"./" + story.id + ".webp"}
            width="1100"
            height="733"
            alt={"Малиновый слон — " + story.label.toLowerCase()}
            loading="lazy"
          />
          <div aria-live="polite">
            <h3>{story.title}</h3>
            <p>{story.body}</p>
            <a className="cta" href="#builder">
              Хочу такой сюжет <ArrowDown />
            </a>
          </div>
        </div>
      </section>
      <section id="builder" className="wrap">
        <h2>Соберите свой праздник</h2>
        <div className="builder-grid">
          <div className="settings">
            <h3>Сколько лет детям?</h3>
            <div className="options ages">
              {ages.map((value, i) => (
                <button
                  key={value}
                  aria-pressed={age === i}
                  onClick={() => setAge(i)}
                >
                  {value}
                </button>
              ))}
            </div>
            <div className="pair">
              <label>
                Сюжет
                <select
                  value={theme}
                  onChange={(e) => setTheme(Number(e.target.value))}
                >
                  {stories.map(({ label }, i) => (
                    <option value={i} key={label}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Начало
                <select
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                >
                  {times.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>
            <h3>Что добавим?</h3>
            <div className="extras">
              {extras.map(({ name, mins, icon: Icon }, i) => {
                const on = selected.includes(i);
                return (
                  <button
                    key={name}
                    aria-pressed={on}
                    onClick={() =>
                      toggle(
                        on ? selected.filter((n) => n !== i) : [...selected, i],
                      )
                    }
                  >
                    <Icon />
                    <span>{name}</span>
                    {mins} мин{on ? <Check /> : <Plus />}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="ticket">
            <div aria-live="polite">
              <h3>{story.title}</h3>
              <p>Примерный план на {duration}</p>
              <ol>
                {[...rows, { time: clock(end), name: "Завершение" }].map(
                  ({ time, name }) => (
                    <li key={name}>
                      <time>{time}</time>
                      {name}
                    </li>
                  ),
                )}
              </ol>
            </div>
            <button
              className="cta"
              onClick={() => request({ age: ages[age], summary })}
            >
              Узнать стоимость <ArrowUpRight />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
