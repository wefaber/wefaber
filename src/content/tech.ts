export interface Bilingual {
  readonly en: string
  readonly es: string
}

export interface TechEntry {
  readonly name: string
  readonly why: Bilingual
}

export interface TechGroup {
  readonly id: string
  readonly title: Bilingual
  readonly entries: readonly TechEntry[]
}

export interface TechAvoid {
  readonly name: Bilingual
  readonly why: Bilingual
}

export const techGroups: readonly TechGroup[] = [
  {
    id: 'language',
    title: { en: 'Language & runtime', es: 'Lenguaje y runtime' },
    entries: [
      {
        name: 'TypeScript (strict)',
        why: {
          en: 'Types from the database query to the button. Strict mode turns many runtime errors into compile errors.',
          es: 'Tipos desde la consulta a la base hasta el botón. El modo estricto convierte muchos errores de ejecución en errores de compilación.',
        },
      },
      {
        name: 'Bun',
        why: {
          en: 'One binary runs the code, installs packages and runs tests, with one lockfile per repo. We do not use npm, npx, yarn or pnpm.',
          es: 'Un solo binario ejecuta el código, instala paquetes y corre los tests, con un lockfile por repo. No usamos npm, npx, yarn ni pnpm.',
        },
      },
    ],
  },
  {
    id: 'frontend',
    title: { en: 'Frontend', es: 'Frontend' },
    entries: [
      {
        name: 'React 19 with React Compiler',
        why: {
          en: 'The compiler handles memoization, so components stay short and readable.',
          es: 'El compilador se encarga de la memorización, así que los componentes quedan cortos y legibles.',
        },
      },
      {
        name: 'Vite',
        why: {
          en: 'A dev server and a plain static build. When a deploy fails, the output is files you can open.',
          es: 'Servidor de desarrollo y build estático simple. Cuando un deploy falla, lo que sale son archivos que podés abrir.',
        },
      },
      {
        name: 'Tailwind v4 with @theme tokens',
        why: {
          en: 'Color, type and spacing are tokens in one CSS file. Components use the token names, not hex values.',
          es: 'Color, tipografía y espaciado son tokens en un solo archivo CSS. Los componentes usan los nombres de los tokens, no valores hex.',
        },
      },
      {
        name: 'motion and lucide-react',
        why: {
          en: 'Motion only where it shows a change of state. One icon set, lucide-react, across all products.',
          es: 'Motion sólo donde muestra un cambio de estado. Un solo set de íconos, lucide-react, en todos los productos.',
        },
      },
      {
        name: 'Few UI layers',
        why: {
          en: 'No component library we do not control, and no CSS-in-JS. Styles ship as plain CSS we can change directly.',
          es: 'Ninguna librería de componentes que no controlemos, y nada de CSS-in-JS. Los estilos salen como CSS plano que podemos cambiar directo.',
        },
      },
    ],
  },
  {
    id: 'api',
    title: { en: 'API', es: 'API' },
    entries: [
      {
        name: 'GraphQL with Yoga and Pothos on Elysia',
        why: {
          en: 'One typed schema shared by the frontend and the tools. Clients ask for the fields they need, and the schema is the contract.',
          es: 'Un schema tipado compartido por el frontend y las herramientas. El cliente pide los campos que necesita, y el schema es el contrato.',
        },
      },
      {
        name: 'Bun.serve when it is small',
        why: {
          en: 'A small service does not need a framework. Bun.serve handles a handful of routes.',
          es: 'Un servicio chico no necesita framework. Bun.serve maneja un puñado de rutas.',
        },
      },
      {
        name: 'Plain HTTP only where needed',
        why: {
          en: 'Health checks, webhooks, server-sent events and uploads. Everything else goes through GraphQL, so auth and logging live in one place.',
          es: 'Health checks, webhooks, server-sent events y subidas de archivos. Todo lo demás pasa por GraphQL, así la autenticación y los logs viven en un solo lugar.',
        },
      },
    ],
  },
  {
    id: 'tooling',
    title: { en: 'Tooling', es: 'Herramientas de desarrollo' },
    entries: [
      {
        name: 'Oxlint and Oxfmt',
        why: {
          en: 'Lint and format from one fast toolchain. No ESLint or Prettier to configure.',
          es: 'Lint y formato desde una sola herramienta rápida. Sin ESLint ni Prettier que configurar.',
        },
      },
      {
        name: 'Checks and format in CI from the first commit',
        why: {
          en: 'Every repo runs typecheck, lint, tests and format checks on every push. A red check blocks the merge.',
          es: 'Cada repo corre typecheck, lint, tests y formato en cada push desde el primer commit. Un check rojo bloquea el merge.',
        },
      },
    ],
  },
  {
    id: 'infra',
    title: { en: 'Infrastructure', es: 'Infraestructura' },
    entries: [
      {
        name: 'Linux VPS, Nginx, rootless Podman',
        why: {
          en: 'Common, well-documented parts. Containers run without root, so a compromised app does not get the host.',
          es: 'Piezas comunes y bien documentadas. Los contenedores corren sin root, así que una app comprometida no llega al host.',
        },
      },
      {
        name: 'systemd',
        why: {
          en: 'Each service is a unit with restart rules, and its logs go to the journal. One process manager to operate.',
          es: 'Cada servicio es una unit con reglas de reinicio, y sus logs van al journal. Un solo process manager para operar.',
        },
      },
      {
        name: 'GitHub Actions, GitOps',
        why: {
          en: 'A merge to main is the deploy. Nothing ships from a laptop.',
          es: 'Un merge a main es el deploy. Nada sale desde una laptop.',
        },
      },
      {
        name: 'Blue/green with real health checks',
        why: {
          en: 'The new version starts beside the old one, is checked over HTTP on the real route, and only then takes traffic. Rolling back means switching back.',
          es: 'La versión nueva arranca al lado de la vieja, se verifica por HTTP en la ruta real y recién entonces recibe tráfico. Volver atrás es cambiar de vuelta.',
        },
      },
    ],
  },
  {
    id: 'ai',
    title: { en: 'AI and agents', es: 'IA y agentes' },
    entries: [
      {
        name: 'Applied AI, starting from the task',
        why: {
          en: 'We define the task, the data and the success metric before picking a model. The model comes last, and only if it pays for its cost.',
          es: 'Definimos la tarea, los datos y la métrica de éxito antes de elegir un modelo. El modelo va al final, y sólo si se paga solo.',
        },
      },
      {
        name: 'MCP servers for our products',
        why: {
          en: 'Each product exposes its capabilities through the Model Context Protocol, so agents call real endpoints instead of scraped pages.',
          es: 'Cada producto expone sus capacidades con Model Context Protocol, así los agentes llaman a endpoints reales en lugar de páginas raspadas.',
        },
      },
      {
        name: 'One Code Mode gateway',
        why: {
          en: 'A single gateway in front of the MCP servers, so access rules, logs and limits are set in one place.',
          es: 'Una sola puerta de entrada delante de los servidores MCP, así los permisos, los logs y los límites se definen en un solo lugar.',
        },
      },
    ],
  },
]

export const techAvoid: readonly TechAvoid[] = [
  {
    name: { en: 'npm, npx, yarn, pnpm', es: 'npm, npx, yarn, pnpm' },
    why: {
      en: 'Bun is our one package manager. Mixing managers produces lockfiles that disagree.',
      es: 'Bun es nuestro único gestor de paquetes. Mezclarlos produce lockfiles que no coinciden.',
    },
  },
  {
    name: { en: 'ESLint and Prettier', es: 'ESLint y Prettier' },
    why: {
      en: 'Oxlint and Oxfmt cover the same ground from one toolchain, and run much faster.',
      es: 'Oxlint y Oxfmt cubren lo mismo desde una sola herramienta, y corren mucho más rápido.',
    },
  },
  {
    name: { en: 'CSS-in-JS', es: 'CSS-in-JS' },
    why: {
      en: 'It adds runtime cost and styles that are hard to inspect. Tokens and plain CSS stay consistent more easily.',
      es: 'Agrega costo en runtime y estilos difíciles de inspeccionar. Los tokens y el CSS plano se mantienen consistentes más fácil.',
    },
  },
  {
    name: { en: 'REST for everything', es: 'REST para todo' },
    why: {
      en: 'Every endpoint becomes a contract to version. One typed schema is easier to change without breaking clients.',
      es: 'Cada endpoint se vuelve un contrato que hay que versionar. Un solo schema tipado se cambia más fácil sin romper clientes.',
    },
  },
  {
    name: { en: 'Manual deploys', es: 'Deploys a mano' },
    why: {
      en: 'Anything shipped without a merge cannot be reviewed or rolled back cleanly.',
      es: 'Lo que se publica sin un merge no se puede revisar ni revertir limpio.',
    },
  },
  {
    name: {
      en: 'A framework where a small server is enough',
      es: 'Un framework donde alcanza un servidor chico',
    },
    why: {
      en: 'One dependency tree fewer to upgrade and audit.',
      es: 'Un árbol de dependencias menos para actualizar y auditar.',
    },
  },
]
