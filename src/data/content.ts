// Весь текст сайта лежит здесь, чтобы править его в одном месте.

export const profile = {
  name: "Бекжан Болат",
  nick: "teenosh",
  study: "Computer Science, AITU, 3 курс",
  intro:
    "Пишу бэкенд на Java Spring Boot и NestJS, делаю игры на Unity и Unreal Engine. Люблю придумывать новые механики и доводить их до удобных функций.",
};

export const contacts = [
  { label: "Мои проекты", href: "/projects" },
  { label: "Резюме", href: "/resume.pdf" },
  { label: "GitHub", href: "https://github.com/teenosh" },
  { label: "Telegram", href: "https://t.me/teenosh" },
  { label: "bekzhan1900@gmail.com", href: "mailto:bekzhan1900@gmail.com" },
];

export const stack = [
  { group: "Языки", items: ["Python", "C++", "Java", "TypeScript", "C#"] },
  {
    group: "Бэкенд",
    items: ["Spring Boot", "NestJS", "PostgreSQL", "Postman"],
  },
  { group: "Игры", items: ["Unity", "Unreal Engine", "Aseprite"] },
  {
    group: "Инструменты",
    items: [
      "Git",
      "GitHub",
      "GitHub Desktop",
      "Gitea",
      "PyCharm",
      "IntelliJ IDEA",
      "Visual Studio",
    ],
  },
];

export type Project = {
  title: string;
  status?: string;
  description: string;
  role: string;
  stack: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "Бэкенд магазина на двух стеках",
    description:
      "Авторизация, просмотр товаров, хеширование паролей и база данных: одни и те же функции я сделал дважды. FoundersPC на Spring Boot пишу по своей инициативе для друга, чья компания продаёт компьютеры и комплектующие. nest-js-auth-api на NestJS это учебный бэкенд для вымышленного магазина фэнтези-вещей.",
    role: "Разработчик",
    stack: ["Java", "Spring Boot", "TypeScript", "NestJS", "PostgreSQL", "JWT"],
    links: [
      {
        label: "FoundersPC на GitHub",
        href: "https://github.com/teenosh/FoundersPC-backend",
      },
      {
        label: "nest-js-auth-api на GitHub",
        href: "https://github.com/teenosh/nest-js-auth-api",
      },
    ],
  },
  {
    title: "evtol-ai-management",
    status: "Диплом, в разработке",
    description:
      "Дипломный проект: симулятор полёта eVTOL (схема Lift+Cruise) и ИИ-модель, которая прогнозирует энергозатраты и время полёта. Проверяем гипотезу, что ИИ справляется лучше классического управления. Репозиторий приватный.",
    role: "Разработчик в команде из двух человек",
    stack: ["Python", "NumPy", "pandas", "scikit-learn", "Matplotlib"],
  },
  {
    title: "Игра для школьников в АФМ",
    status: "Закрытый проект",
    description:
      "В рамках дуального обучения помогал делать игру для школьников: писал код, тестировал и подключался туда, где нужна была помощь.",
    role: "Программист, тестировщик, разработчик",
    stack: ["Unity", "Unreal Engine", "GitHub", "Gitea"],
  },
  {
    title: "Лабораторные Вселенные (Lab Universe)",
    description:
      "Моя инди-игра с видом сверху в жанре RPG, которую я целиком сделал сам четыре года назад: от идеи и уровней до арта и кода.",
    role: "Соло: разработка, гейм-дизайн, левел-дизайн, арт",
    stack: ["Unity", "Aseprite", "Visual Studio"],
    links: [
      { label: "Играть на itch.io", href: "https://bekzhanbolat.itch.io/" },
    ],
  },
];

export const interests = [
  "Больше всего меня драйвит придумывать и внедрять в проект новые механики и фишки.",
  "Мне нравится делать функции, которые удобны и полезны людям.",
  "И ещё разбирать задачу: как её спроектировать и каким путём лучше решить.",
];

export const goals = [
  {
    title: "Продакшен-разработка с AI-агентами",
    text: "Хочу научиться использовать агентов в реальной работе, а не только в учебных проектах.",
  },
  {
    title: "Next.js",
    text: "Глубже разобраться в App Router, серверных компонентах и архитектуре приложения.",
  },
  {
    title: "Firebase и Stripe",
    text: "Освоить интеграции: авторизацию, данные и платежи.",
  },
  {
    title: "Работа в команде",
    text: "Научиться доводить фичи до реальных пользователей вместе с командой.",
  },
];

export const aiNote =
  "Сайт собран на Next.js и Tailwind CSS, задеплоен на Vercel. Я делал его в диалоге с Claude в браузере: описывал контент и вкус, Claude писал код блоками, а я проверял, правил и коммитил сам.";
