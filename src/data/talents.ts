import luaImg from "@/assets/lua-sansat.webp";
import spikyImg from "@/assets/spiky2.webp";
import felbuckImg from "@/assets/felbuck.webp";
import goddermannImg from "@/assets/goddermann.webp";
import lowkeyImg from "@/assets/lowkey.webp";
import retornadosImg from "@/assets/retornados.webp";
import repegadosImg from "@/assets/repegados.webp";
import patitoImg from "@/assets/patito-bernardi.webp";
import ludmilaImg from "@/assets/ludmila-garcia.webp";
import kevinImg from "@/assets/kevin-rapp.webp";
import valentinoImg from "@/assets/valentino-cabanas.webp";
import nachoImg from "@/assets/nacho-detail-oeste.webp";
import fabiImg from "@/assets/fabi.webp";
import ianImg from "@/assets/ian-diaz.webp";
import ezequielImg from "@/assets/ezequiel-vedrovnik.webp";
import elianaImg from "@/assets/eliana-jorge.webp";
import kentaImg from "@/assets/kenta.webp";
import fuksImg from "@/assets/fukstv.webp";
import maxImg from "@/assets/max-asmr.webp";
import luchoImg from "@/assets/lucho-x-argentina.webp";
import tomiImg from "@/assets/tomi-firpo.webp";
import ilayImg from "@/assets/ilay-ventura.webp";
import clementinoImg from "@/assets/clementino-gimenez.webp";
import chiaraImg from "@/assets/chiara-mancuso.webp";
import mateoImg from "@/assets/mateo-bellini.webp";
import agosImg from "@/assets/agos-pieroni.webp";
import type { Lang } from "@/lib/i18n";
import type { MetricFormat } from "@/lib/metric-format";

// Single source of truth for creator profiles. Add a new object to TALENTS to
// publish a new creator: the cards, profile page, forms and sitemap pick it up.

type L = Record<Lang, string>;

export interface Metric {
  value: string | number;
  format?: MetricFormat;
  /** "≈" approximate, "+" rounded down; shown before numeric values. */
  prefix?: "+" | "≈";
  label: L;
  note?: L;
}
export interface MetricGroup {
  title: L;
  period?: L;
  metrics: Metric[];
}
export interface Share {
  label: L;
  value: number; // percent
}
export interface AudienceShare extends Share {
  flag?: string;
}
export interface FeaturedVideo {
  title: L;
  platform: "Instagram" | "TikTok" | "YouTube";
  url: string;
  /** Vertical player; omitted for horizontal videos, which show only a link. */
  embedUrl?: string;
  sourceUrl: string;
}
/**
 * Metrics shown on talent cards. Exact numbers; display helpers handle locale.
 * `followersPrefix` / `viewsApprox` flag figures summed across platforms or periods.
 */
export interface KeyStats {
  /** Omitted when no follower count was reported; the card then hides that figure. */
  followers?: number;
  followersPrefix?: "+" | "≈";
  /** Omitted when no views were reported; the card then hides that figure. */
  monthlyViews?: number;
  viewsApprox?: boolean;
}
export interface Strength {
  k: L;
  v: string | number;
  format?: MetricFormat;
  prefix?: "+" | "≈";
  d: L;
}
export type TalentSection =
  | "humor"
  | "entertainment"
  | "beauty"
  | "sports"
  | "music"
  | "food"
  | "cars"
  | "wellness"
  | "adventure"
  | "travel"
  | "lifestyle";
export interface Talent {
  slug: string;
  /** Old URLs of this profile; they redirect to the current slug. */
  previousSlugs?: string[];
  /** Menu section; see TALENT_SECTIONS. Omitted until confirmed: the talent is then left out of the menu. */
  section?: TalentSection;
  /** Further menu sections that also list this talent. */
  alsoIn?: TalentSection[];
  name: string;
  /** Used in "Sobre …", "Por qué trabajar con …" and the CTAs; defaults to the first word of name. */
  shortName?: string;
  /** Omitted until the exact account is confirmed. */
  handle?: string;
  photo?: string; // real photo only; undefined shows a labelled upload slot
  /** Defaults to the name. */
  photoAlt?: L;
  /** Crop from the top, for full-body photos whose face sits near the edge. */
  photoTop?: boolean;
  featured?: boolean;
  categories: L[];
  intro: L;
  bio?: L[];
  location?: L;
  audienceReach?: L;
  audienceNote?: L;
  audienceDecimals?: number;
  languages?: Share[];
  socials: {
    platform: "Instagram" | "TikTok" | "Twitch" | "Facebook" | "YouTube" | "Kick" | "X";
    url: string;
  }[];
  videos?: FeaturedVideo[];
  sources?: { url: string; label: L }[];
  headline?: { value: string | number; label: L };
  whyWork: L[];
  skills: L[];
  groups: MetricGroup[];
  age?: { title: L; highlight?: L; items: Share[] };
  gender?: { items: Share[]; note?: L };
  /** Further audience breakdowns (e.g. TikTok when the main one is Instagram). */
  extraAudiences?: {
    title: L;
    note: L;
    age: AudienceShare[];
    /** Omitted when not reported; its panel is then hidden. */
    gender?: AudienceShare[];
    countries: AudienceShare[];
  }[];
  countries?: { flag: string; label: L; value: number }[];
  pillars?: { title: L; text?: L }[];
  pendingReview?: L[];
  /** Feeds the home totals, and the card unless `cardStats` is set. */
  keyStats: KeyStats;
  /** The two figures for the card and profile hero when they need their own labels. */
  cardStats?: Metric[];
  /** Big-number band right after the bio. */
  highlights?: Metric[];
  greeting?: L;
  platformFollowers?: {
    platform: "TikTok" | "Instagram" | "Facebook" | "YouTube";
    value: number;
  }[];
  geo?: { title: L; text: L };
  pillarsIntro?: { title: L; text: L };
  pillarsNote?: L;
  pitch?: { title: L; text: L; strengths: Strength[] };
  /** Shows the December 2026 data note instead of the default one. */
  reportedDec2026?: boolean;
  /** Omit the featured-videos block entirely when there are no videos. */
  hideEmptyVideos?: boolean;
}

const l = (es: string, en: string): L => ({ es, en });

export const TALENTS: Talent[] = [
  {
    slug: "lua-sansat",
    section: "beauty",
    photo: luaImg,
    name: "Lua Sansat",
    handle: "@luasansat",
    featured: true,
    categories: [
      l("Lifestyle", "Lifestyle"),
      l("Beauty", "Beauty"),
      l("Entretenimiento", "Entertainment"),
      l("Viajes", "Travel"),
      l("Experiencias", "Experiences"),
      l("Moda", "Fashion"),
    ],
    intro: l(
      "Transformo ideas, experiencias y productos en contenido que entretiene, genera curiosidad y conecta con las personas.",
      "I turn ideas, experiences and products into content that entertains, sparks curiosity and connects with people.",
    ),
    bio: [
      l(
        "Soy creadora de contenido argentina y me dedico a transformar ideas, experiencias y productos en videos que entretienen, generan curiosidad y conectan con las personas.",
        "I'm an Argentine content creator and I turn ideas, experiences and products into videos that entertain, spark curiosity and connect with people.",
      ),
      l(
        "Mi contenido combina creatividad, storytelling, guiones dinámicos y edición para captar la atención desde los primeros segundos.",
        "My content blends creativity, storytelling, dynamic scripts and editing to capture attention from the very first seconds.",
      ),
      l(
        "Cuando trabajo con una marca, mi objetivo no es simplemente mostrar un producto, sino integrarlo de forma natural a una historia o experiencia que mi audiencia quiera ver, disfrutar y recordar.",
        "When I work with a brand, my goal isn't just to show a product, but to weave it naturally into a story or experience my audience wants to watch, enjoy and remember.",
      ),
      l(
        "Disfruto explorar nuevos formatos, contar historias y crear propuestas que despierten curiosidad y mantengan a la audiencia involucrada.",
        "I enjoy exploring new formats, telling stories and creating ideas that spark curiosity and keep the audience engaged.",
      ),
    ],
    location: l("Argentina · 22 años", "Argentina · 22 years old"),
    audienceReach: l(
      "Argentina y Latinoamérica, con presencia también en otros países.",
      "Argentina and Latin America, with presence in other countries too.",
    ),
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/luasansat/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@luasansat" },
    ],
    headline: {
      value: "≈1.6M",
      label: l("seguidores entre TikTok e Instagram", "followers across TikTok and Instagram"),
    },
    // Monthly views ≈ Instagram 4.62M (30 days) + TikTok 13.6M / 2 (60 days).
    keyStats: {
      followers: 1590000,
      followersPrefix: "≈",
      monthlyViews: 11420000,
      viewsApprox: true,
    },
    greeting: l("Hola, soy Luana.", "Hi, I'm Luana."),
    highlights: [
      { value: "1.4M", label: l("seguidores en TikTok", "TikTok followers") },
      { value: "190K", label: l("seguidores en Instagram", "Instagram followers") },
      { value: "13.6M", label: l("visualizaciones TikTok · 60 días", "TikTok views · 60 days") },
      {
        value: "4.62M",
        label: l("visualizaciones Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 73.5,
        format: "percent",
        label: l("audiencia de 18 a 34 años", "audience aged 18–34"),
      },
    ],
    platformFollowers: [
      { platform: "TikTok", value: 1400000 },
      { platform: "Instagram", value: 190000 },
    ],
    geo: {
      title: l(
        "Una comunidad que conecta con Argentina y Latinoamérica.",
        "A community that connects with Argentina and Latin America.",
      ),
      text: l(
        "Lua combina una identidad de creadora argentina con una audiencia que también se extiende a otros mercados de Latinoamérica y España.",
        "Lua combines an Argentine creator identity with an audience that also reaches other markets in Latin America and Spain.",
      ),
    },
    pillarsIntro: {
      title: l(
        "Contenido que entretiene, conecta y genera curiosidad.",
        "Content that entertains, connects and sparks curiosity.",
      ),
      text: l(
        "Mi contenido combina entretenimiento, espontaneidad y una mirada personal sobre las tendencias y experiencias del día a día. Me gusta experimentar con ideas, formatos y recursos narrativos para crear videos que inviten a mirar, participar y compartir.",
        "My content blends entertainment, spontaneity and a personal take on everyday trends and experiences. I like experimenting with ideas, formats and storytelling devices to create videos that invite people to watch, join in and share.",
      ),
    },
    pillarsNote: l(
      "2,9M visualizaciones en contenido de juegos y entretenimiento informado.",
      "2.9M views on the reported games & entertainment content.",
    ),
    pitch: {
      title: l(
        "Una creadora que convierte ideas en experiencias.",
        "A creator who turns ideas into experiences.",
      ),
      text: l(
        "Con una comunidad de aproximadamente 1,6 millones de seguidores entre TikTok e Instagram, Lua desarrolla contenido de lifestyle, entretenimiento, moda, beauty y experiencias. Su estilo combina storytelling, creatividad y formatos dinámicos para integrar marcas en historias que despiertan curiosidad y conectan con una audiencia joven.",
        "With a community of roughly 1.6 million followers across TikTok and Instagram, Lua creates lifestyle, entertainment, fashion, beauty and experience content. Her style blends storytelling, creativity and dynamic formats to integrate brands into stories that spark curiosity and connect with a young audience.",
      ),
      strengths: [
        {
          k: l("Escala", "Scale"),
          v: "≈1.6M",
          d: l("seguidores entre TikTok e Instagram", "followers across TikTok and Instagram"),
        },
        {
          k: l("Atención", "Attention"),
          v: "13.6M",
          d: l(
            "visualizaciones en TikTok · últimos 60 días informados",
            "TikTok views · last 60 reported days",
          ),
        },
        {
          k: l("Diversidad", "Range"),
          v: "4.62M",
          d: l(
            "visualizaciones en Instagram · últimos 30 días informados",
            "Instagram views · last 30 reported days",
          ),
        },
      ],
    },
    groups: [
      {
        title: l("Comunidad", "Community"),
        metrics: [
          { value: "1.4M", label: l("Seguidores en TikTok", "TikTok followers") },
          { value: "190K", label: l("Seguidores en Instagram", "Instagram followers") },
          {
            value: "≈1.6M",
            label: l("Comunidad total aproximada", "Approximate total community"),
            note: l(
              "Suma de seguidores (1,59M). Puede haber personas que sigan ambas cuentas.",
              "Sum of followers (1.59M). Some people may follow both accounts.",
            ),
          },
        ],
      },
      {
        title: l("TikTok · últimos 60 días", "TikTok · last 60 days"),
        metrics: [
          { value: "13.6M", label: l("Visualizaciones de videos", "Video views") },
          { value: "1.3M", label: l("Likes", "Likes") },
          { value: "25.3K", label: l("Compartidos", "Shares") },
          { value: "10.5K", label: l("Comentarios", "Comments") },
          {
            value: "1.4M",
            label: l("Alcance / nuevos espectadores", "Reach / new viewers"),
            note: l("Según la información suministrada.", "As reported in the data provided."),
          },
        ],
      },
      {
        title: l("Instagram · últimos 30 días", "Instagram · last 30 days"),
        metrics: [
          { value: "4.62M", label: l("Visualizaciones totales", "Total views") },
          { value: "1.2M", label: l("Cuentas alcanzadas", "Accounts reached") },
          { value: "3.1M", label: l("Visualizaciones de Reels", "Reels views") },
          { value: "1.4M", label: l("Visualizaciones de Stories", "Stories views") },
        ],
      },
    ],
    age: {
      title: l("Distribución por edades", "Age distribution"),
      highlight: l(
        "El 73,5% de la audiencia tiene entre 18 y 34 años.",
        "73.5% of the audience is between 18 and 34.",
      ),
      items: [
        { label: l("18–24 años", "18–24"), value: 32.7 },
        { label: l("25–34 años", "25–34"), value: 40.8 },
        { label: l("35–44 años", "35–44"), value: 18.1 },
        { label: l("45–54 años", "45–54"), value: 6.2 },
        { label: l("55 años o más", "55+"), value: 2.2 },
      ],
    },
    gender: {
      items: [
        { label: l("Hombres", "Men"), value: 57 },
        { label: l("Mujeres", "Women"), value: 42 },
        { label: l("Sin clasificar", "Unclassified"), value: 1 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 26.7 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 14.6 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 4.0 },
      { flag: "🇪🇸", label: l("España", "Spain"), value: 3.8 },
      { flag: "🇨🇴", label: l("Colombia", "Colombia"), value: 3.6 },
    ],
    pillars: [
      {
        title: l("Lifestyle y vida cotidiana", "Lifestyle & everyday life"),
        text: l(
          "Rutinas, tendencias, experiencias personales y situaciones con las que la audiencia se identifica.",
          "Routines, trends, personal experiences and situations the audience relates to.",
        ),
      },
      {
        title: l("Viajes y experiencias", "Travel & experiences"),
        text: l(
          "Destinos, actividades, lugares y experiencias contadas desde una perspectiva cercana y entretenida.",
          "Destinations, activities, places and experiences told from a close, entertaining perspective.",
        ),
      },
      {
        title: l("Entretenimiento y storytelling", "Entertainment & storytelling"),
        text: l(
          "Ideas originales, juegos, opiniones, anécdotas y guiones pensados para despertar curiosidad y mantener la atención.",
          "Original ideas, games, opinions, anecdotes and scripts designed to spark curiosity and hold attention.",
        ),
      },
      {
        title: l("Contenido para marcas", "Branded content"),
        text: l(
          "Videos creativos que integran productos, servicios y experiencias de forma natural, sin perder la identidad de la creadora ni la esencia de la marca.",
          "Creative videos that integrate products, services and experiences naturally, without losing the creator's identity or the brand's essence.",
        ),
      },
    ],
    whyWork: [
      l(
        "Integra la marca dentro de una historia, no como un aviso aparte.",
        "Weaves the brand into a story, not a separate ad.",
      ),
      l(
        "Comunidad grande y joven: el 73,5% tiene entre 18 y 34 años.",
        "Large, young community: 73.5% is aged 18–34.",
      ),
      l(
        "Alcance en Argentina, México, Chile, España y Colombia.",
        "Reach across Argentina, Mexico, Chile, Spain and Colombia.",
      ),
    ],
    skills: [
      l("Storytelling", "Storytelling"),
      l("Guiones dinámicos", "Dynamic scripts"),
      l("Edición", "Editing"),
      l("Ganchos en los primeros segundos", "First-second hooks"),
      l("Nuevos formatos", "New formats"),
    ],
    videos: [
      {
        title: l("Video destacado de Lua", "Lua's featured video"),
        platform: "TikTok",
        url: "https://www.tiktok.com/@luasansat/video/7702910257969909000",
        embedUrl: "https://www.tiktok.com/player/v1/7702910257969909000",
        sourceUrl: "https://www.tiktok.com/@luasansat/video/7702910257969909000",
      },
    ],
  },
  {
    slug: "spiky",
    section: "humor",
    photo: spikyImg,
    name: "Spiky",
    handle: "@juanilecot",
    categories: [
      l("Humor urbano", "Urban humor"),
      l("Formato corto", "Short-form"),
      l("Tendencias", "Trends"),
    ],
    intro: l(
      "Hago contenido corto de humor urbano y tendencias que la gente comparte.",
      "I make short-form urban humor and trend content that people share.",
    ),
    socials: [
      { platform: "TikTok", url: "https://www.tiktok.com/@spikiiiii" },
      { platform: "Instagram", url: "https://www.instagram.com/juanilecot/" },
    ],
    headline: {
      value: "+460K",
      label: l("audiencia acumulada TikTok + Instagram", "combined TikTok + Instagram audience"),
    },
    // Monthly views = TikTok 26.4M + Instagram 8.5M.
    keyStats: { followers: 460000, followersPrefix: "+", monthlyViews: 34900000 },
    highlights: [
      { value: "+460K", label: l("audiencia TikTok + Instagram", "TikTok + Instagram audience") },
      { value: "26.4M", label: l("vistas mensuales en TikTok", "monthly TikTok views") },
      { value: "8.5M", label: l("vistas mensuales en Instagram", "monthly Instagram views") },
      {
        value: 79.9,
        format: "percent",
        label: l("audiencia TikTok de 18 a 34 años", "TikTok audience aged 18–34"),
      },
    ],
    geo: {
      title: l(
        "Una comunidad que conecta con Argentina y Latinoamérica.",
        "A community that connects with Argentina and Latin America.",
      ),
      text: l(
        "El 42,7% de su audiencia está en Argentina, con presencia en México, Chile, Perú y Colombia.",
        "42.7% of his audience is in Argentina, with presence in Mexico, Chile, Peru and Colombia.",
      ),
    },
    pitch: {
      title: l("Humor urbano que la gente comparte.", "Urban humor people share."),
      text: l(
        "Con más de 460K seguidores entre TikTok e Instagram, Spiky hace videos cortos de humor urbano y tendencias. Suma 26,4M de vistas mensuales en TikTok y le habla a una audiencia joven: el 79,9% tiene entre 18 y 34 años.",
        "With 460K+ followers across TikTok and Instagram, Spiky makes short urban-humor and trend videos. He gets 26.4M monthly views on TikTok and speaks to a young audience: 79.9% is aged 18–34.",
      ),
      strengths: [
        {
          k: l("Escala", "Scale"),
          v: "+460K",
          d: l("audiencia acumulada TikTok + Instagram", "combined TikTok + Instagram audience"),
        },
        {
          k: l("Atención", "Attention"),
          v: "26.4M",
          d: l("vistas mensuales en TikTok", "monthly TikTok views"),
        },
        {
          k: l("Alcance", "Reach"),
          v: "8.2M",
          d: l(
            "vistas mensuales de no seguidores en Instagram",
            "monthly Instagram views from non-followers",
          ),
        },
      ],
    },
    groups: [
      {
        title: l("Métricas mensuales", "Monthly metrics"),
        metrics: [
          {
            value: "+460K",
            label: l(
              "Audiencia acumulada (TikTok + Instagram)",
              "Combined audience (TikTok + Instagram)",
            ),
          },
          {
            value: "26.4M",
            label: l("Vistas mensuales en TikTok", "Monthly TikTok views"),
            note: l("14,1M espectadores únicos", "14.1M unique viewers"),
          },
          {
            value: "8.5M",
            label: l("Vistas mensuales en Instagram", "Monthly Instagram views"),
            note: l("8,2M no seguidores", "8.2M non-followers"),
          },
          { value: "2.4M+", label: l("Me gusta en TikTok (mensual)", "Monthly TikTok likes") },
        ],
      },
    ],
    age: {
      title: l("Rango etario (TikTok)", "Age range (TikTok)"),
      highlight: l(
        "El 79,9% de su audiencia en TikTok tiene entre 18 y 34 años.",
        "79.9% of his TikTok audience is between 18 and 34.",
      ),
      items: [
        { label: l("18–24 años", "18–24"), value: 35.2 },
        { label: l("25–34 años", "25–34"), value: 44.7 },
        { label: l("35–44 años", "35–44"), value: 11.8 },
      ],
    },
    gender: {
      items: [
        { label: l("Hombres", "Men"), value: 72 },
        { label: l("Mujeres", "Women"), value: 27 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 42.7 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 9.9 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 4.2 },
      { flag: "🇵🇪", label: l("Perú", "Peru"), value: 4.2 },
      { flag: "🇨🇴", label: l("Colombia", "Colombia"), value: 4.1 },
    ],
    bio: [
      l(
        "Soy Spiky. Hago videos cortos para TikTok e Instagram combinando humor urbano y tendencias: me encanta tomar lo que está pasando y darle mi propio giro.",
        "I'm Spiky. I make short videos for TikTok and Instagram blending urban humor and trends: I love taking what's happening and giving it my own twist.",
      ),
      l(
        "Además de crear contenido, soy socio y cofundador de Conexa, así que conozco de cerca cómo se arma una buena colaboración entre una marca y un creador.",
        "Besides creating content, I'm a partner and co-founder of Conexa, so I know first-hand what makes a good brand–creator collaboration.",
      ),
      l(
        "Mi comunidad está en Argentina, México, Chile, Perú y Colombia, y me gusta hablarle como si estuviéramos charlando entre amigos.",
        "My community is in Argentina, Mexico, Chile, Peru and Colombia, and I like talking to them as if we were chatting among friends.",
      ),
    ],
    sources: [
      {
        url: "https://www.conexa-agency.com.ar/#spiky",
        label: l("Perfil y equipo de Conexa", "Conexa profile and team"),
      },
    ],
    whyWork: [
      l("26,4M de vistas mensuales en TikTok.", "26.4M monthly views on TikTok."),
      l(
        "Audiencia joven: el 79,9% tiene entre 18 y 34 años.",
        "Young audience: 79.9% is aged 18–34.",
      ),
      l(
        "Experiencia en contenido corto y desarrollo creativo como cofundador de Conexa.",
        "Short-form content and creative development experience as Conexa's co-founder.",
      ),
    ],
    skills: [
      l("Humor", "Comedy"),
      l("Lectura de tendencias", "Trend spotting"),
      l("Formato corto", "Short-form"),
      l("Alcance a no seguidores", "Reach beyond followers"),
    ],
    videos: [
      {
        title: l("Video destacado de Spiky", "Spiky's featured video"),
        platform: "TikTok",
        url: "https://www.tiktok.com/@spikiiiii/video/7691810806278753544",
        embedUrl: "https://www.tiktok.com/player/v1/7691810806278753544",
        sourceUrl: "https://www.tiktok.com/@spikiiiii/video/7691810806278753544",
      },
    ],
  },
  {
    slug: "felbuck",
    section: "humor",
    photo: felbuckImg,
    name: "FelBuck_",
    handle: "@felbuck_",
    categories: [
      l("Entretenimiento", "Entertainment"),
      l("Experimentos sociales", "Social experiments"),
      l("Formato corto", "Short-form"),
    ],
    intro: l(
      "Hago entretenimiento y experimentos sociales en la calle, con situaciones que nadie espera.",
      "I make entertainment and street social experiments built on situations nobody expects.",
    ),
    socials: [
      { platform: "TikTok", url: "https://www.tiktok.com/@felbuck" },
      { platform: "Instagram", url: "https://www.instagram.com/felbuck_/" },
    ],
    headline: {
      value: "+205K",
      label: l("audiencia acumulada TikTok + Instagram", "combined TikTok + Instagram audience"),
    },
    // Monthly views = TikTok 9.6M + Instagram 11.7M.
    keyStats: { followers: 205000, followersPrefix: "+", monthlyViews: 21300000 },
    highlights: [
      { value: "+205K", label: l("audiencia TikTok + Instagram", "TikTok + Instagram audience") },
      { value: "9.6M", label: l("vistas mensuales en TikTok", "monthly TikTok views") },
      { value: "11.7M", label: l("vistas mensuales en Instagram", "monthly Instagram views") },
      {
        value: 80.1,
        format: "percent",
        label: l("audiencia TikTok de 18 a 34 años", "TikTok audience aged 18–34"),
      },
    ],
    geo: {
      title: l("Una comunidad con base en Argentina.", "A community rooted in Argentina."),
      text: l(
        "El 55,3% de su audiencia está en Argentina; también lo siguen desde España, México, Perú y Chile.",
        "55.3% of his audience is in Argentina; he's also followed from Spain, Mexico, Peru and Chile.",
      ),
    },
    pitch: {
      title: l("Experimentos sociales que nadie espera.", "Social experiments nobody sees coming."),
      text: l(
        "FelBuck_ hace entretenimiento y experimentos sociales en la calle. Suma 21,3M de vistas mensuales entre TikTok e Instagram, con una audiencia equilibrada entre mujeres y hombres, y formatos donde la marca forma parte de la dinámica.",
        "FelBuck_ makes entertainment and street social experiments. He reaches 21.3M monthly views across TikTok and Instagram, with an audience balanced between women and men, and formats where the brand is part of the game.",
      ),
      strengths: [
        {
          k: l("Escala", "Scale"),
          v: "+205K",
          d: l("audiencia acumulada TikTok + Instagram", "combined TikTok + Instagram audience"),
        },
        {
          k: l("Atención", "Attention"),
          v: "11.7M",
          d: l(
            "vistas mensuales en Instagram, sobre todo Reels",
            "monthly Instagram views, mostly Reels",
          ),
        },
        {
          k: l("Equilibrio", "Balance"),
          v: "49% / 48%",
          d: l("audiencia de mujeres y hombres", "women and men in the audience"),
        },
      ],
    },
    groups: [
      {
        title: l("Métricas mensuales", "Monthly metrics"),
        metrics: [
          {
            value: "+205K",
            label: l(
              "Audiencia acumulada (TikTok + Instagram)",
              "Combined audience (TikTok + Instagram)",
            ),
          },
          { value: "9.6M", label: l("Vistas mensuales en TikTok", "Monthly TikTok views") },
          {
            value: "11.7M",
            label: l("Vistas mensuales en Instagram", "Monthly Instagram views"),
            note: l("Principalmente en Reels", "Mostly on Reels"),
          },
          { value: "692K+", label: l("Me gusta en TikTok (mensual)", "Monthly TikTok likes") },
        ],
      },
    ],
    age: {
      title: l("Rango etario (TikTok)", "Age range (TikTok)"),
      highlight: l(
        "El 80,1% de su audiencia en TikTok tiene entre 18 y 34 años.",
        "80.1% of his TikTok audience is between 18 and 34.",
      ),
      items: [
        { label: l("18–24 años", "18–24"), value: 41.7 },
        { label: l("25–34 años", "25–34"), value: 38.4 },
        { label: l("35–44 años", "35–44"), value: 10.4 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 49 },
        { label: l("Hombres", "Men"), value: 48 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 55.3 },
      { flag: "🇪🇸", label: l("España", "Spain"), value: 7.2 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 6.8 },
      { flag: "🇵🇪", label: l("Perú", "Peru"), value: 4.2 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 3.4 },
    ],
    bio: [
      l(
        "Soy FelBuck_. Hago videos cortos de humor situacional: interacciones cotidianas, propuestas inesperadas y reacciones espontáneas. Me encontrás como @felbuck en TikTok y @felbuck_ en Instagram.",
        "I'm FelBuck_. I make short situational-humor videos: everyday interactions, unexpected requests and spontaneous reactions. You'll find me as @felbuck on TikTok and @felbuck_ on Instagram.",
      ),
      l(
        "Un ejemplo de mi estilo es el video en el que pido cargar diez pesos de nafta y juego con la confusión de los playeros; La Plata 1 lo publicó en octubre de 2025. El humor nace del intercambio y de lo absurdo de la situación.",
        "One example of my style is the video where I ask to buy ten pesos of fuel and play on the attendants' confusion; La Plata 1 covered it in October 2025. The humor comes from the exchange and the absurdity of the situation.",
      ),
      l(
        "Me gusta llevar las ideas de marca a escenas cotidianas, para que formen parte de la dinámica sin perder naturalidad.",
        "I like bringing brand ideas into everyday scenes, so they become part of the game without losing authenticity.",
      ),
    ],
    videos: [
      {
        title: l("¿Diez mil? No, diez", "Ten thousand? No, ten"),
        platform: "TikTok",
        url: "https://www.tiktok.com/@felbuck/video/7539353314798914872",
        embedUrl: "https://www.tiktok.com/player/v1/7539353314798914872",
        sourceUrl:
          "https://www.laplata1.com/2025-10-11/diez-mil-no-diez-un-joven-fue-a-cargar-10-pesos-de-nafta-los-playeros-no-lo-podian-creer-y-se-volvio-viral-120137/",
      },
    ],
    sources: [
      { url: "https://www.conexa-agency.com.ar/", label: l("Perfil de Conexa", "Conexa profile") },
      {
        url: "https://www.laplata1.com/2025-10-11/diez-mil-no-diez-un-joven-fue-a-cargar-10-pesos-de-nafta-los-playeros-no-lo-podian-creer-y-se-volvio-viral-120137/",
        label: l("La Plata 1 · video destacado", "La Plata 1 · featured video"),
      },
    ],
    whyWork: [
      l(
        "11,7M de vistas mensuales en Instagram, sobre todo en Reels.",
        "11.7M monthly views on Instagram, mostly on Reels.",
      ),
      l(
        "Audiencia equilibrada: 49% mujeres y 48% hombres.",
        "Balanced audience: 49% women and 48% men.",
      ),
      l(
        "Formatos participativos donde la marca forma parte de la dinámica.",
        "Participatory formats where the brand is part of the game.",
      ),
    ],
    skills: [
      l("Experimentos sociales", "Social experiments"),
      l("Contenido en la calle", "Street content"),
      l("Humor situacional", "Situational humor"),
      l("Formato corto", "Short-form"),
    ],
  },
  {
    slug: "goddermann",
    section: "humor",
    photo: goddermannImg,
    name: "Goddermann",
    handle: "@goddermann",
    categories: [
      l("Creador de contenido", "Content creator"),
      l("Audiencia Italia", "Italian audience"),
    ],
    intro: l(
      "Soy creador italiano y le hablo a una comunidad adulta que no para de crecer: +11,6M de visualizaciones en 30 días.",
      "I'm an Italian creator speaking to a fast-growing adult community: 11.6M+ views in 30 days.",
    ),
    location: l("Italia", "Italy"),
    audienceReach: l(
      "93% de su audiencia está en Italia; 94% habla italiano.",
      "93% of his audience is in Italy; 94% speaks Italian.",
    ),
    socials: [{ platform: "Instagram", url: "https://www.instagram.com/goddermann/" }],
    // videos: [
    //   {
    //     title: l("Video destacado de Goddermann", "Goddermann's featured video"),
    //     platform: "Instagram",
    //     url: "https://www.instagram.com/p/DdKA0tfRvY0/",
    //     embedUrl: "https://www.instagram.com/p/DdKA0tfRvY0/embed",
    //     sourceUrl: "https://www.instagram.com/p/DdKA0tfRvY0/",
    //   },
    // ],
    headline: {
      value: "11.6M",
      label: l("visualizaciones en Instagram (30 días)", "Instagram views (30 days)"),
    },
    keyStats: { followers: 48762, monthlyViews: 11658802 },
    highlights: [
      { value: 48762, label: l("seguidores en Instagram", "Instagram followers") },
      { value: "11.6M", label: l("visualizaciones · 30 días", "views · 30 days") },
      {
        value: 18.7,
        format: "percent",
        label: l("crecimiento de seguidores · 30 días", "follower growth · 30 days"),
      },
      { value: 93.3, format: "percent", label: l("audiencia en Italia", "audience in Italy") },
    ],
    geo: {
      title: l("Una puerta directa al mercado italiano.", "A direct door to the Italian market."),
      text: l(
        "El 93,3% de su audiencia está en Italia y el 93,9% habla italiano.",
        "93.3% of his audience is in Italy and 93.9% speaks Italian.",
      ),
    },
    pitch: {
      title: l("Alcance viral en Italia.", "Viral reach in Italy."),
      text: l(
        "Goddermann le habla a una comunidad italiana, masculina y adulta. Con menos de 50K seguidores alcanzó 11,6M de visualizaciones en 30 días, 11M solo en Reels.",
        "Goddermann speaks to an Italian, male, adult community. With under 50K followers he reached 11.6M views in 30 days, 11M from Reels alone.",
      ),
      strengths: [
        {
          k: l("Atención", "Attention"),
          v: "11.6M",
          d: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
        },
        {
          k: l("Crecimiento", "Growth"),
          v: "+18.7%",
          d: l("seguidores en el último mes", "followers in the last month"),
        },
        {
          k: l("Mercado", "Market"),
          v: "93.3%",
          d: l("de la audiencia en Italia", "of the audience in Italy"),
        },
      ],
    },
    groups: [
      {
        title: l("Instagram — últimos 30 días", "Instagram — last 30 days"),
        period: l("Últimos 30 días", "Last 30 days"),
        metrics: [
          {
            value: "11.658.802",
            label: l("Visualizaciones de contenidos", "Content views"),
            note: l("11M solo en Reels", "11M from Reels alone"),
          },
          {
            value: "48.762",
            label: l("Seguidores totales", "Total followers"),
            note: l("+18,7% en 30 días", "+18.7% in 30 days"),
          },
          { value: "+7.687", label: l("Crecimiento neto de seguidores", "Net follower growth") },
          { value: "93.9%", label: l("Audiencia de habla italiana", "Italian-speaking audience") },
        ],
      },
    ],
    age: {
      title: l("Rango etario (Instagram)", "Age range (Instagram)"),
      highlight: l(
        "Más del 61% de su público tiene entre 25 y 44 años.",
        "Over 61% of his audience is aged 25–44.",
      ),
      items: [
        { label: l("25–34 años", "25–34"), value: 32.3 },
        { label: l("35–44 años", "35–44"), value: 29.2 },
        { label: l("45–54 años", "45–54"), value: 15.7 },
      ],
    },
    gender: {
      items: [
        { label: l("Hombres", "Men"), value: 81.7 },
        { label: l("Mujeres", "Women"), value: 18.3 },
      ],
    },
    countries: [
      { flag: "🇮🇹", label: l("Italia", "Italy"), value: 93.3 },
      { flag: "🇨🇭", label: l("Suiza", "Switzerland"), value: 1.0 },
      { flag: "🇩🇪", label: l("Alemania", "Germany"), value: 0.9 },
      { flag: "🇪🇸", label: l("España", "Spain"), value: 0.5 },
      { flag: "🇬🇧", label: l("Reino Unido", "United Kingdom"), value: 0.4 },
    ],
    bio: [
      l(
        "Soy Goddermann, creador de contenido italiano. Mi comunidad es mayoritariamente italiana, masculina y adulta, y se identifica con lo que cuento.",
        "I'm Goddermann, an Italian content creator. My community is mostly Italian, male and adult, and it relates to what I share.",
      ),
      l(
        "Mi alcance va mucho más allá de mis seguidores: 11,6M de visualizaciones en un mes con menos de 50K seguidores, impulsado por Reels.",
        "My reach goes far beyond my followers: 11.6M views in one month with under 50K followers, driven by Reels.",
      ),
    ],
    whyWork: [
      l(
        "Alcance viral: 11,6M de visualizaciones en 30 días, 11M en Reels.",
        "Viral reach: 11.6M views in 30 days, 11M from Reels.",
      ),
      l(
        "Comunidad en crecimiento: +18,7% de seguidores en el último mes.",
        "Growing community: +18.7% followers in the last month.",
      ),
      l(
        "Acceso directo al mercado italiano: 93% de la audiencia en Italia.",
        "Direct access to the Italian market: 93% of the audience in Italy.",
      ),
      l(
        "Público adulto: más del 61% tiene entre 25 y 44 años.",
        "Adult audience: over 61% is aged 25–44.",
      ),
    ],
    skills: [
      l("Reels de alto alcance", "High-reach Reels"),
      l("Audiencia masculina 25–44", "Male audience 25–44"),
      l("Mercado italiano", "Italian market"),
      l("Crecimiento orgánico", "Organic growth"),
    ],
  },
  {
    slug: "lowkey",
    section: "music",
    photo: lowkeyImg,
    name: "Lowkey Santo",
    handle: "@lowkeysanto.stz",
    categories: [
      l("Música urbana", "Urban music"),
      l("Producción musical", "Music production"),
      l("Drill", "Drill"),
    ],
    intro: l(
      "Artista y productor de la escena urbana y drill argentina, parte del colectivo All Santoz.",
      "Artist and producer from Argentina's urban and drill scene, part of the All Santoz collective.",
    ),
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/lowkeysanto.stz/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@lowkeysanto.stz" },
    ],
    videos: [
      {
        title: l("Video destacado de Lowkey Santo", "Lowkey Santo's featured video"),
        platform: "TikTok",
        url: "https://www.tiktok.com/@lowkeysanto.stz/video/7602372812128521493",
        embedUrl: "https://www.tiktok.com/player/v1/7602372812128521493",
        sourceUrl: "https://www.tiktok.com/@lowkeysanto.stz/video/7602372812128521493",
      },
    ],
    headline: { value: 52812, label: l("seguidores totales", "total followers") },
    // Monthly views ≈ Instagram 4,452,764 (30 days) + TikTok 3.7M (28 days).
    keyStats: { followers: 52812, monthlyViews: 8152764, viewsApprox: true },
    highlights: [
      { value: 52812, label: l("seguidores totales", "total followers") },
      {
        value: "4.45M",
        label: l("reproducciones Instagram · 30 días", "Instagram plays · 30 days"),
      },
      { value: "3.7M", label: l("visualizaciones TikTok · 28 días", "TikTok views · 28 days") },
      {
        value: 96.6,
        format: "percent",
        label: l("alcance en no seguidores (Instagram)", "reach among non-followers (Instagram)"),
      },
    ],
    geo: {
      title: l("Una comunidad hispanohablante.", "A Spanish-speaking community."),
      text: l(
        "El 98,6% de su audiencia habla español y la mitad está en Argentina; también lo siguen desde México, Chile, España y Colombia.",
        "98.6% of his audience speaks Spanish and half is in Argentina; he's also followed from Mexico, Chile, Spain and Colombia.",
      ),
    },
    pitch: {
      title: l("Alcance más allá de sus seguidores.", "Reach beyond his followers."),
      text: l(
        "Lowkey Santo crea contenido en Instagram y TikTok para una comunidad de 52.812 seguidores. En Instagram, el 96,6% del alcance llega a personas que todavía no lo siguen.",
        "Lowkey Santo creates content on Instagram and TikTok for a community of 52,812 followers. On Instagram, 96.6% of his reach goes to people who don't follow him yet.",
      ),
      strengths: [
        { k: l("Comunidad", "Community"), v: 52812, d: l("seguidores totales", "total followers") },
        {
          k: l("Atención", "Attention"),
          v: "4.45M",
          d: l("reproducciones en Instagram · 30 días", "Instagram plays · 30 days"),
        },
        {
          k: l("Alcance", "Reach"),
          v: "96.6%",
          d: l("en no seguidores (Instagram)", "among non-followers (Instagram)"),
        },
      ],
    },
    groups: [
      {
        title: l("Comunidad", "Community"),
        metrics: [{ value: 52812, label: l("Seguidores totales", "Total followers") }],
      },
      {
        title: l("Instagram", "Instagram"),
        period: l("Últimos 30 días", "Last 30 days"),
        metrics: [
          { value: 4452764, label: l("Reproducciones", "Plays") },
          {
            value: 96.6,
            format: "percent",
            label: l("Alcance en no seguidores", "Reach among non-followers"),
          },
        ],
      },
      {
        title: l("TikTok", "TikTok"),
        period: l("Últimos 28 días", "Last 28 days"),
        metrics: [
          { value: 3700000, label: l("Visualizaciones de publicaciones", "Post views") },
          { value: 444700, label: l("Me gusta", "Likes") },
          { value: 19700, label: l("Compartidos", "Shares") },
          { value: 1900, label: l("Comentarios", "Comments") },
        ],
      },
    ],
    audienceDecimals: 1,
    age: {
      title: l("Distribución por edades", "Age distribution"),
      highlight: l(
        "El 68,8% de la audiencia tiene entre 18 y 34 años.",
        "68.8% of the audience is between 18 and 34.",
      ),
      items: [
        { label: l("13–17 años", "13–17"), value: 14.7 },
        { label: l("18–24 años", "18–24"), value: 30.6 },
        { label: l("25–34 años", "25–34"), value: 38.2 },
        { label: l("35–44 años", "35–44"), value: 11.1 },
      ],
    },
    gender: {
      items: [
        { label: l("Hombres", "Men"), value: 85.8 },
        { label: l("Mujeres", "Women"), value: 14.2 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 50.0 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 14.6 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 5.4 },
      { flag: "🇪🇸", label: l("España", "Spain"), value: 4.2 },
      { flag: "🇨🇴", label: l("Colombia", "Colombia"), value: 4.0 },
    ],
    languages: [{ label: l("Español", "Spanish"), value: 98.6 }],
    bio: [
      l(
        "Soy Lowkey Santo, artista, productor musical y creador de contenido argentino. Formo parte del colectivo All Santoz y de la escena urbana y drill local.",
        "I'm Lowkey Santo, an Argentine artist, music producer and content creator. I'm part of the All Santoz collective and the local urban and drill scene.",
      ),
      l(
        "Además de lanzar música, trabajo como influencer, community manager y estratega digital. En Instagram y TikTok me siguen 52.812 personas.",
        "Besides releasing music, I work as an influencer, community manager and digital strategist. 52,812 people follow me on Instagram and TikTok.",
      ),
      l(
        "Mi comunidad habla español (98,6%) y la mitad está en Argentina; también me siguen desde México, Chile, España y Colombia.",
        "My community speaks Spanish (98.6%) and half of it is in Argentina; people also follow me from Mexico, Chile, Spain and Colombia.",
      ),
    ],
    whyWork: [
      l(
        "Audiencia de habla hispana con presencia en Argentina y otros mercados.",
        "Spanish-speaking audience spanning Argentina and other markets.",
      ),
      l(
        "El 68,8% de la audiencia informada tiene entre 18 y 34 años.",
        "68.8% of the reported audience is aged 18–34.",
      ),
      l(
        "Instagram registra un 96,6% de alcance en no seguidores durante los 30 días informados.",
        "Instagram records 96.6% reach among non-followers during the reported 30 days.",
      ),
    ],
    skills: [
      l("Producción musical", "Music production"),
      l("Community management", "Community management"),
      l("Estrategia digital", "Digital strategy"),
      l("Formato corto", "Short-form"),
      l("Audiencia hispanohablante", "Spanish-speaking audience"),
      l("TikTok + Instagram", "TikTok + Instagram"),
    ],
  },
  {
    slug: "retornados",
    section: "entertainment",
    photo: retornadosImg,
    name: "Los Retornados",
    shortName: "Retornados",
    handle: "@losretorna2",
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [
      l("Animé", "Anime"),
      l("Entretenimiento", "Entertainment"),
      l("Streaming", "Streaming"),
    ],
    intro: l(
      "Hablamos de animé en videos y en vivo para una comunidad que se extiende por toda Latinoamérica.",
      "We talk about anime in videos and live streams for a community that spans all of Latin America.",
    ),
    socials: [
      { platform: "TikTok", url: "https://www.tiktok.com/@losretorna2" },
      { platform: "Instagram", url: "https://www.instagram.com/losretorna2/" },
      { platform: "Twitch", url: "https://www.twitch.tv/losretornados" },
    ],
    // Card values supplied: "+20K" (Instagram 20,461) and "≈1,4M" monthly views.
    keyStats: { followers: 20000, followersPrefix: "+", monthlyViews: 1400000, viewsApprox: true },
    highlights: [
      { value: 20461, label: l("seguidores en Instagram", "Instagram followers") },
      {
        value: 860102,
        format: "compact",
        label: l("visualizaciones en Instagram", "Instagram views"),
      },
      {
        value: 87.6,
        format: "percent",
        label: l(
          "de las vistas en Instagram llega a no seguidores",
          "of Instagram views come from non-followers",
        ),
      },
      {
        value: 82.4,
        format: "percent",
        label: l("audiencia TikTok de 18 a 34 años", "TikTok audience aged 18–34"),
      },
    ],
    geo: {
      title: l("Una comunidad latinoamericana.", "A Latin American community."),
      text: l(
        "Argentina (23,3%) y México (21,6%) reúnen casi la mitad de su audiencia en TikTok; también los siguen desde Venezuela, Colombia, Perú y Chile.",
        "Argentina (23.3%) and Mexico (21.6%) make up almost half of their TikTok audience; they're also followed from Venezuela, Colombia, Peru and Chile.",
      ),
    },
    pitch: {
      title: l("Animé contado entre dos.", "Anime, told by two."),
      text: l(
        "Los Retornados son dos creadores que hablan de animé en TikTok, Instagram y Facebook, y hacen streams en Twitch. Suman ≈1,4M de vistas por mes y le hablan a una audiencia joven y latinoamericana: el 82,4% tiene entre 18 y 34 años, con México casi a la par de Argentina.",
        "Los Retornados are two creators who talk about anime on TikTok, Instagram and Facebook, and stream on Twitch. They get ≈1.4M views a month and speak to a young Latin American audience: 82.4% is aged 18–34, with Mexico almost level with Argentina.",
      ),
      strengths: [
        {
          k: l("Escala", "Scale"),
          v: 1400000,
          format: "compact",
          prefix: "≈",
          d: l("vistas por mes entre plataformas", "monthly views across platforms"),
        },
        {
          k: l("Atención", "Attention"),
          v: 860102,
          format: "compact",
          d: l("visualizaciones en Instagram, 98,1% en Reels", "Instagram views, 98.1% on Reels"),
        },
        {
          k: l("Latinoamérica", "Latin America"),
          v: 21.6,
          format: "percent",
          d: l(
            "de la audiencia en México, casi a la par de Argentina (23,3%)",
            "of the audience in Mexico, almost level with Argentina (23.3%)",
          ),
        },
      ],
    },
    groups: [
      {
        title: l("Instagram", "Instagram"),
        metrics: [
          { value: 20461, label: l("Seguidores", "Followers") },
          {
            value: 860102,
            label: l("Visualizaciones", "Views"),
            note: l(
              "98,1% en Reels · 87,6% de no seguidores",
              "98.1% on Reels · 87.6% from non-followers",
            ),
          },
          { value: 155485, label: l("Interacciones", "Interactions") },
          { value: 81843, label: l("Cuentas alcanzadas", "Accounts reached") },
        ],
      },
      {
        title: l("TikTok", "TikTok"),
        period: l("Últimos 7 días", "Last 7 days"),
        metrics: [
          { value: 135600, format: "compact", label: l("Vistas", "Views") },
          {
            value: 130300,
            format: "compact",
            label: l("Espectadores", "Viewers"),
            note: l("72,3K nuevos espectadores", "72.3K new viewers"),
          },
          { value: 7600, format: "compact", label: l("Me gusta", "Likes") },
          { value: 765, label: l("Comentarios", "Comments") },
          { value: 356, label: l("Compartidos", "Shares") },
        ],
      },
      {
        title: l("Facebook", "Facebook"),
        period: l("Últimos 28 días", "Last 28 days"),
        metrics: [
          {
            value: 190207,
            label: l("Visualizaciones", "Views"),
            note: l(
              "100% en Reels · 96,1% de no seguidores",
              "100% on Reels · 96.1% from non-followers",
            ),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    age: {
      title: l("Rango etario (TikTok)", "Age range (TikTok)"),
      highlight: l(
        "El 82,4% de su audiencia en TikTok tiene entre 18 y 34 años.",
        "82.4% of their TikTok audience is between 18 and 34.",
      ),
      items: [
        { label: l("18–24 años", "18–24"), value: 37.2 },
        { label: l("25–34 años", "25–34"), value: 45.2 },
        { label: l("35–44 años", "35–44"), value: 10.4 },
        { label: l("45–54 años", "45–54"), value: 3.3 },
        { label: l("55 años o más", "55+"), value: 3.9 },
      ],
    },
    gender: {
      items: [
        { label: l("Hombres", "Men"), value: 71 },
        { label: l("Mujeres", "Women"), value: 29 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 23.3 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 21.6 },
      { flag: "🇻🇪", label: l("Venezuela", "Venezuela"), value: 6.7 },
      { flag: "🇨🇴", label: l("Colombia", "Colombia"), value: 6.0 },
      { flag: "🇵🇪", label: l("Perú", "Peru"), value: 4.2 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 3.5 },
    ],
    bio: [
      l(
        "Somos Los Retornados, dos creadores que hacen videos sobre animé para TikTok, Instagram y Facebook, y streams en vivo en Twitch.",
        "We're Los Retornados, two creators making anime videos for TikTok, Instagram and Facebook, plus live streams on Twitch.",
      ),
      l(
        "Nuestra comunidad está repartida por Latinoamérica: Argentina y México casi a la par, y también nos siguen desde Venezuela, Colombia, Perú y Chile.",
        "Our community is spread across Latin America: Argentina and Mexico almost level, and people also follow us from Venezuela, Colombia, Peru and Chile.",
      ),
      l(
        "La mayoría de nuestras vistas llega a personas que todavía no nos siguen: en Instagram, el 87,6% de las visualizaciones viene de no seguidores.",
        "Most of our views reach people who don't follow us yet: on Instagram, 87.6% of views come from non-followers.",
      ),
    ],
    whyWork: [
      l(
        "Audiencia latinoamericana: México (21,6%) casi a la par de Argentina (23,3%).",
        "Latin American audience: Mexico (21.6%) almost level with Argentina (23.3%).",
      ),
      l(
        "Audiencia joven: el 82,4% tiene entre 18 y 34 años.",
        "Young audience: 82.4% is aged 18–34.",
      ),
      l(
        "Alcance más allá de sus seguidores: el 87,6% de las vistas en Instagram llega a no seguidores.",
        "Reach beyond their followers: 87.6% of Instagram views come from non-followers.",
      ),
    ],
    skills: [
      l("Animé", "Anime"),
      l("Contenido en dúo", "Duo content"),
      l("Streaming en vivo", "Live streaming"),
      l("Formato corto", "Short-form"),
      l("Alcance a no seguidores", "Reach beyond followers"),
    ],
  },
  {
    slug: "repegados",
    section: "adventure",
    photo: repegadosImg,
    name: "Repegados",
    handle: "@repegados.iman",
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [
      l("Pesca magnética", "Magnet fishing"),
      l("Hallazgos", "Finds"),
      l("Formato corto", "Short-form"),
    ],
    intro: l(
      "Somos padre e hijo: hacemos pesca magnética y detección, y mostramos cada hallazgo.",
      "We're father and son: we do magnet fishing and metal detecting, and show every find.",
    ),
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/repegados.iman/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@repegados_pescamagnetica" },
    ],
    // Followers ≈ 91,900 (IG 49,000 + TikTok 30,200 + YouTube 12,700), shown as "≈92K".
    // Monthly views = IG 4,623,210 + TikTok 3.7M + Facebook 3,500,693 + YouTube 283.5K.
    keyStats: { followers: 92000, followersPrefix: "≈", monthlyViews: 12107403, viewsApprox: true },
    highlights: [
      {
        value: 92000,
        format: "compact",
        prefix: "≈",
        label: l(
          "seguidores entre Instagram, TikTok y YouTube",
          "followers across Instagram, TikTok and YouTube",
        ),
      },
      {
        value: 12107403,
        format: "compact",
        prefix: "≈",
        label: l("visualizaciones por mes entre plataformas", "monthly views across platforms"),
      },
      {
        value: 4623210,
        format: "compact",
        label: l("visualizaciones en Instagram", "Instagram views"),
      },
      {
        value: 91.7,
        format: "percent",
        label: l("audiencia de Instagram en Argentina", "Instagram audience in Argentina"),
      },
    ],
    geo: {
      title: l("Una comunidad con base en Argentina.", "A community rooted in Argentina."),
      text: l(
        "El 91,7% de su audiencia en Instagram está en Argentina; en TikTok también los siguen desde México, Bolivia y Perú.",
        "91.7% of their Instagram audience is in Argentina; on TikTok they're also followed from Mexico, Bolivia and Peru.",
      ),
    },
    pitch: {
      title: l("Padre e hijo, imán en mano.", "Father and son, magnet in hand."),
      text: l(
        "Repegados son padre e hijo y hacen pesca magnética y detección. Suman ≈92K seguidores entre Instagram, TikTok y YouTube y ≈12,1M de visualizaciones por mes entre plataformas, con una audiencia adulta y mayormente argentina.",
        "Repegados are a father and son who do magnet fishing and metal detecting. They have ≈92K followers across Instagram, TikTok and YouTube and ≈12.1M monthly views across platforms, with an adult, mostly Argentine audience.",
      ),
      strengths: [
        {
          k: l("Escala", "Scale"),
          v: 92000,
          format: "compact",
          prefix: "≈",
          d: l(
            "seguidores entre Instagram, TikTok y YouTube",
            "followers across Instagram, TikTok and YouTube",
          ),
        },
        {
          k: l("Atención", "Attention"),
          v: 12107403,
          format: "compact",
          prefix: "≈",
          d: l(
            "visualizaciones por mes en Instagram, TikTok, Facebook y YouTube",
            "monthly views on Instagram, TikTok, Facebook and YouTube",
          ),
        },
        {
          k: l("Crecimiento", "Growth"),
          v: 7174,
          prefix: "+",
          d: l(
            "seguidores netos en Instagram · último mes",
            "net Instagram followers · last month",
          ),
        },
      ],
    },
    groups: [
      {
        title: l("Comunidad", "Community"),
        metrics: [
          {
            value: 49000,
            format: "compact",
            label: l("Seguidores en Instagram", "Instagram followers"),
          },
          { value: 30200, format: "compact", label: l("Seguidores en TikTok", "TikTok followers") },
          {
            value: 12700,
            format: "compact",
            label: l("Suscriptores en YouTube", "YouTube subscribers"),
          },
          {
            value: 91900,
            format: "compact",
            prefix: "≈",
            label: l("Comunidad total aproximada", "Approximate total community"),
            note: l(
              "Suma de seguidores. Puede haber personas que sigan más de una cuenta.",
              "Sum of followers. Some people may follow more than one account.",
            ),
          },
        ],
      },
      {
        title: l("Instagram", "Instagram"),
        period: l("Últimos 28–30 días", "Last 28–30 days"),
        metrics: [
          { value: 4623210, label: l("Visualizaciones", "Views") },
          { value: 1511305, label: l("Espectadores", "Viewers") },
          { value: 7174, prefix: "+", label: l("Seguidores netos", "Net followers") },
        ],
      },
      {
        title: l("TikTok", "TikTok"),
        period: l("Últimos 28–30 días", "Last 28–30 days"),
        metrics: [
          {
            value: 3700000,
            format: "compact",
            label: l("Vistas", "Views"),
            note: l("+36,8% respecto del período anterior", "+36.8% vs. the previous period"),
          },
          { value: 51000, format: "compact", label: l("Me gusta", "Likes") },
          { value: 1000, format: "compact", label: l("Compartidos", "Shares") },
          { value: 473, label: l("Comentarios", "Comments") },
        ],
      },
      {
        title: l("Facebook y YouTube", "Facebook & YouTube"),
        period: l("Últimos 28–30 días", "Last 28–30 days"),
        metrics: [
          { value: 3500693, label: l("Visualizaciones en Facebook", "Facebook views") },
          {
            value: 283500,
            format: "compact",
            label: l("Visualizaciones en YouTube", "YouTube views"),
          },
          {
            value: 3700,
            format: "compact",
            label: l("Horas de visualización en YouTube", "YouTube watch hours"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l(
      "Datos de Instagram, su red principal. En TikTok la audiencia es 62% hombres y 37% mujeres, con presencia en Argentina, México, Bolivia y Perú; en YouTube, 82,4% hombres y 85,6% en Argentina.",
      "Instagram data, their main platform. On TikTok the audience is 62% men and 37% women, spread across Argentina, Mexico, Bolivia and Peru; on YouTube, 82.4% men and 85.6% in Argentina.",
    ),
    age: {
      title: l("Rango etario (Instagram)", "Age range (Instagram)"),
      highlight: l(
        "El 65,7% de su audiencia en Instagram tiene entre 25 y 44 años.",
        "65.7% of their Instagram audience is aged 25–44.",
      ),
      items: [
        { label: l("25–34 años", "25–34"), value: 34.7 },
        { label: l("35–44 años", "35–44"), value: 31.0 },
        { label: l("45–54 años", "45–54"), value: 13.6 },
      ],
    },
    gender: {
      items: [
        { label: l("Hombres", "Men"), value: 80.4 },
        { label: l("Mujeres", "Women"), value: 19.6 },
      ],
    },
    countries: [{ flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 91.7 }],
    bio: [
      l(
        "Somos Repegados, padre e hijo. Hacemos pesca magnética y detección, y mostramos en videos cortos todo lo que vamos encontrando.",
        "We're Repegados, a father and son. We do magnet fishing and metal detecting, and show everything we find in short videos.",
      ),
      l(
        "Publicamos en Instagram, TikTok, Facebook y YouTube, donde sumamos cerca de 92 mil seguidores.",
        "We post on Instagram, TikTok, Facebook and YouTube, where we have close to 92 thousand followers.",
      ),
      l(
        "Nuestra comunidad es mayormente argentina y adulta: en Instagram, el 91,7% está en Argentina y el 65,7% tiene entre 25 y 44 años.",
        "Our community is mostly Argentine and adult: on Instagram, 91.7% is in Argentina and 65.7% is aged 25–44.",
      ),
    ],
    whyWork: [
      l(
        "≈12,1M de visualizaciones por mes entre Instagram, TikTok, Facebook y YouTube.",
        "≈12.1M monthly views across Instagram, TikTok, Facebook and YouTube.",
      ),
      l(
        "Audiencia adulta: el 65,7% tiene entre 25 y 44 años (Instagram).",
        "Adult audience: 65.7% is aged 25–44 (Instagram).",
      ),
      l(
        "Comunidad en crecimiento: +7.174 seguidores netos en Instagram en el último mes.",
        "Growing community: +7,174 net Instagram followers in the last month.",
      ),
    ],
    skills: [
      l("Pesca magnética", "Magnet fishing"),
      l("Detección", "Metal detecting"),
      l("Hallazgos", "Finds"),
      l("Formato corto", "Short-form"),
      l("Multiplataforma", "Multi-platform"),
    ],
  },
  {
    slug: "patito-bernardi",
    section: "food",
    photo: patitoImg,
    name: "Patito Bernardi",
    handle: "@bernardipatito",
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [l("Cocina", "Cooking"), l("Recetas", "Recipes")],
    intro: l(
      "Comparto recetas y cocina con una comunidad que no para de crecer en Instagram y TikTok.",
      "I share recipes and cooking with a fast-growing community on Instagram and TikTok.",
    ),
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/bernardipatito/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@patitobernardi" },
    ],
    // Followers ≈ IG 120K + TikTok 119.1K. Monthly views = IG 6,307,040 + TikTok 6.1M.
    keyStats: {
      followers: 239100,
      followersPrefix: "≈",
      monthlyViews: 12407040,
      viewsApprox: true,
    },
    highlights: [
      {
        value: 239100,
        format: "compact",
        prefix: "≈",
        label: l("seguidores entre Instagram y TikTok", "followers across Instagram and TikTok"),
      },
      {
        value: 6307040,
        format: "compact",
        label: l("visualizaciones en Instagram", "Instagram views"),
      },
      { value: 6100000, format: "compact", label: l("vistas en TikTok", "TikTok views") },
      {
        value: 86.7,
        format: "percent",
        label: l("audiencia femenina en Instagram", "female audience on Instagram"),
      },
    ],
    geo: {
      title: l("Una comunidad con base en Argentina.", "A community rooted in Argentina."),
      text: l(
        "El 85,5% de su audiencia en Instagram está en Argentina; también la siguen desde Chile, Uruguay, Venezuela y Paraguay.",
        "85.5% of her Instagram audience is in Argentina; she's also followed from Chile, Uruguay, Venezuela and Paraguay.",
      ),
    },
    pitch: {
      title: l("Recetas que se comparten.", "Recipes people share."),
      text: l(
        "Patito Bernardi comparte recetas y cocina en Instagram y TikTok. Suma ≈239K seguidores y ≈12,4M de visualizaciones por mes entre las dos plataformas, con una audiencia mayormente femenina y argentina.",
        "Patito Bernardi shares recipes and cooking on Instagram and TikTok. She has ≈239K followers and ≈12.4M monthly views across both platforms, with a mostly female, Argentine audience.",
      ),
      strengths: [
        {
          k: l("Escala", "Scale"),
          v: 239100,
          format: "compact",
          prefix: "≈",
          d: l("seguidores entre Instagram y TikTok", "followers across Instagram and TikTok"),
        },
        {
          k: l("Atención", "Attention"),
          v: 12407040,
          format: "compact",
          prefix: "≈",
          d: l(
            "visualizaciones por mes entre Instagram y TikTok",
            "monthly views across Instagram and TikTok",
          ),
        },
        {
          k: l("Audiencia", "Audience"),
          v: 86.7,
          format: "percent",
          d: l("de mujeres en Instagram", "women on Instagram"),
        },
      ],
    },
    groups: [
      {
        title: l("Comunidad", "Community"),
        metrics: [
          {
            value: 120000,
            format: "compact",
            label: l("Seguidores en Instagram", "Instagram followers"),
          },
          {
            value: 119100,
            format: "compact",
            label: l("Seguidores en TikTok", "TikTok followers"),
          },
          {
            value: 239100,
            format: "compact",
            prefix: "≈",
            label: l("Comunidad total aproximada", "Approximate total community"),
            note: l(
              "Suma de seguidores. Puede haber personas que sigan ambas cuentas.",
              "Sum of followers. Some people may follow both accounts.",
            ),
          },
        ],
      },
      {
        title: l("Instagram", "Instagram"),
        period: l("Últimos 28–30 días", "Last 28–30 days"),
        metrics: [
          { value: 6307040, label: l("Visualizaciones", "Views") },
          { value: 2761166, label: l("Espectadores", "Viewers") },
          {
            value: 14655,
            prefix: "+",
            label: l("Seguidores netos", "Net followers"),
            note: l("+14,2% en el período", "+14.2% in the period"),
          },
        ],
      },
      {
        title: l("TikTok", "TikTok"),
        period: l("Últimos 28–30 días", "Last 28–30 days"),
        metrics: [
          {
            value: 6100000,
            format: "compact",
            label: l("Vistas", "Views"),
            note: l("+15,8% respecto del período anterior", "+15.8% vs. the previous period"),
          },
          {
            value: 2900000,
            format: "compact",
            label: l("Espectadores", "Viewers"),
            note: l("1,4M nuevos espectadores", "1.4M new viewers"),
          },
          { value: 178300, format: "compact", label: l("Me gusta", "Likes") },
          { value: 44000, format: "compact", label: l("Compartidos", "Shares") },
          { value: 968, label: l("Comentarios", "Comments") },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l(
      "Datos de Instagram. En TikTok, la audiencia es 62% mujeres y 37% hombres, y el 93,2% está en Argentina.",
      "Instagram data. On TikTok, the audience is 62% women and 37% men, and 93.2% is in Argentina.",
    ),
    age: {
      title: l("Rango etario (Instagram)", "Age range (Instagram)"),
      highlight: l(
        "El 59,1% de su audiencia en Instagram tiene entre 25 y 44 años.",
        "59.1% of her Instagram audience is aged 25–44.",
      ),
      items: [
        { label: l("18–24 años", "18–24"), value: 7.4 },
        { label: l("25–34 años", "25–34"), value: 29.7 },
        { label: l("35–44 años", "35–44"), value: 29.4 },
        { label: l("45–54 años", "45–54"), value: 18.5 },
        { label: l("55–64 años", "55–64"), value: 9.1 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 86.7 },
        { label: l("Hombres", "Men"), value: 13.3 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 85.5 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 3.7 },
      { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 2.5 },
      { flag: "🇻🇪", label: l("Venezuela", "Venezuela"), value: 1.9 },
      { flag: "🇵🇾", label: l("Paraguay", "Paraguay"), value: 1.6 },
    ],
    bio: [
      l(
        "Soy Patito Bernardi y comparto recetas y cocina en Instagram y TikTok, donde me siguen cerca de 239 mil personas.",
        "I'm Patito Bernardi and I share recipes and cooking on Instagram and TikTok, where close to 239 thousand people follow me.",
      ),
      l(
        "Mi comunidad es mayormente femenina y argentina: el 86,7% son mujeres y el 85,5% está en Argentina, con presencia también en Chile, Uruguay, Venezuela y Paraguay.",
        "My community is mostly female and Argentine: 86.7% are women and 85.5% is in Argentina, with presence in Chile, Uruguay, Venezuela and Paraguay too.",
      ),
      l(
        "En el último mes sumé +14.655 seguidores en Instagram y mis videos se compartieron 44K veces en TikTok.",
        "In the last month I gained 14,655 net Instagram followers and my videos were shared 44K times on TikTok.",
      ),
    ],
    whyWork: [
      l(
        "≈12,4M de visualizaciones por mes entre Instagram y TikTok.",
        "≈12.4M monthly views across Instagram and TikTok.",
      ),
      l(
        "Contenido que se comparte: 44K compartidos en TikTok en un mes.",
        "Content people share: 44K TikTok shares in one month.",
      ),
      l(
        "Audiencia femenina y adulta: 86,7% mujeres y el 59,1% entre 25 y 44 años.",
        "Female, adult audience: 86.7% women and 59.1% aged 25–44.",
      ),
    ],
    skills: [
      l("Recetas", "Recipes"),
      l("Cocina", "Cooking"),
      l("Contenido que se comparte", "Shareable content"),
      l("Instagram + TikTok", "Instagram + TikTok"),
    ],
  },
  {
    slug: "ludmila-garcia",
    section: "beauty",
    photo: ludmilaImg,
    name: "Ludmila García",
    handle: "@ludmilaeegarcia",
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [l("Beauty", "Beauty"), l("Lifestyle", "Lifestyle")],
    intro: l(
      "Comparto contenido de beauty y lifestyle con una comunidad de 78,9K seguidores en TikTok.",
      "I share beauty and lifestyle content with a community of 78.9K TikTok followers.",
    ),
    socials: [
      { platform: "TikTok", url: "https://www.tiktok.com/@ludmilaeegarcia" },
      { platform: "Instagram", url: "https://www.instagram.com/ludmilaeegarcia" },
    ],
    // Card values supplied: "+78K" (TikTok 78.9K) and "≈330K" monthly views
    // (82.2K views in the week of 24–30 Nov).
    keyStats: { followers: 78000, followersPrefix: "+", monthlyViews: 330000, viewsApprox: true },
    highlights: [
      { value: 78900, format: "compact", label: l("seguidores en TikTok", "TikTok followers") },
      {
        value: 906700,
        format: "compact",
        label: l("likes acumulados en TikTok", "total TikTok likes"),
      },
      {
        value: 82200,
        format: "compact",
        label: l("vistas en TikTok · 7 días", "TikTok views · 7 days"),
      },
      { value: "79%", label: l("audiencia femenina en TikTok", "female audience on TikTok") },
    ],
    geo: {
      title: l("Una comunidad argentina.", "An Argentine community."),
      text: l(
        "El 95% de su audiencia en TikTok está en Argentina, con presencia también en Uruguay y México.",
        "95% of her TikTok audience is in Argentina, with presence in Uruguay and Mexico too.",
      ),
    },
    pitch: {
      title: l(
        "Beauty y lifestyle para una audiencia argentina.",
        "Beauty and lifestyle for an Argentine audience.",
      ),
      text: l(
        "Ludmila García crea contenido de beauty y lifestyle en TikTok e Instagram. Tiene 78,9K seguidores y 906,7K likes acumulados en TikTok, con una audiencia mayormente femenina y argentina.",
        "Ludmila García creates beauty and lifestyle content on TikTok and Instagram. She has 78.9K followers and 906.7K total likes on TikTok, with a mostly female, Argentine audience.",
      ),
      strengths: [
        {
          k: l("Escala", "Scale"),
          v: 78900,
          format: "compact",
          d: l("seguidores en TikTok", "TikTok followers"),
        },
        {
          k: l("Atención", "Attention"),
          v: 330000,
          format: "compact",
          prefix: "≈",
          d: l("vistas por mes en TikTok", "monthly TikTok views"),
        },
        {
          k: l("Interacción", "Engagement"),
          v: 906700,
          format: "compact",
          d: l("likes acumulados en su perfil de TikTok", "total likes on her TikTok profile"),
        },
      ],
    },
    groups: [
      {
        title: l("Comunidad", "Community"),
        metrics: [
          { value: 78900, format: "compact", label: l("Seguidores en TikTok", "TikTok followers") },
          {
            value: 906700,
            format: "compact",
            label: l("Likes acumulados en el perfil", "Total profile likes"),
          },
        ],
      },
      {
        title: l("TikTok", "TikTok"),
        period: l("Últimos 7 días", "Last 7 days"),
        metrics: [
          { value: 82200, format: "compact", label: l("Vistas", "Views") },
          { value: 84700, format: "compact", label: l("Espectadores", "Viewers") },
          { value: 4300, format: "compact", label: l("Me gusta", "Likes") },
        ],
      },
    ],
    audienceDecimals: 1,
    age: {
      title: l("Rango etario (TikTok)", "Age range (TikTok)"),
      highlight: l(
        "El 66,6% de su audiencia en TikTok tiene entre 18 y 34 años.",
        "66.6% of her TikTok audience is between 18 and 34.",
      ),
      items: [
        { label: l("18–24 años", "18–24"), value: 24.1 },
        { label: l("25–34 años", "25–34"), value: 42.5 },
        { label: l("35–44 años", "35–44"), value: 22.0 },
        { label: l("45–54 años", "45–54"), value: 9.0 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 79 },
        { label: l("Hombres", "Men"), value: 20 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 95.0 },
      { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 2.6 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 0.6 },
    ],
    bio: [
      l(
        "Soy Ludmila García y creo contenido de beauty y lifestyle en TikTok e Instagram.",
        "I'm Ludmila García and I create beauty and lifestyle content on TikTok and Instagram.",
      ),
      l(
        "En TikTok me siguen 78,9K personas y mi perfil suma 906,7K likes. Mi comunidad es mayormente femenina (79%) y argentina (95%).",
        "On TikTok 78.9K people follow me and my profile has 906.7K likes. My community is mostly female (79%) and Argentine (95%).",
      ),
    ],
    whyWork: [
      l(
        "906,7K likes acumulados en su perfil de TikTok.",
        "906.7K total likes on her TikTok profile.",
      ),
      l(
        "Audiencia femenina: el 79% son mujeres y el 66,6% tiene entre 18 y 34 años.",
        "Female audience: 79% are women and 66.6% is aged 18–34.",
      ),
      l(
        "Alcance concentrado en Argentina: 95% de la audiencia.",
        "Reach concentrated in Argentina: 95% of the audience.",
      ),
    ],
    skills: [
      l("Beauty", "Beauty"),
      l("Lifestyle", "Lifestyle"),
      l("Audiencia femenina", "Female audience"),
      l("TikTok + Instagram", "TikTok + Instagram"),
    ],
  },
  // PENDIENTE (interno, no se publica): confirmación del nombre artístico, edad y
  // ubicación si quiere publicarlas, y links directos a videos destacados.
  // Candidatos: un Reel de Instagram de 1,5M de vistas y tres TikToks de «Cuando te roban…»
  // (municipalidad 1,2M · salud 1,1M · educación 614,7K vistas).
  {
    slug: "kevin-rapp",
    previousSlugs: ["kevin-rap"],
    section: "entertainment",
    photo: kevinImg,
    name: "Kevin Rapp",
    handle: "@kevinalainrp",
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [
      l("Humor", "Comedy"),
      l("Entretenimiento", "Entertainment"),
      l("Vida cotidiana", "Everyday life"),
    ],
    intro: l(
      "Hago humor con esas situaciones de todos los días que seguro te pasaron alguna vez.",
      "I make comedy out of those everyday situations that have surely happened to you at some point.",
    ),
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/kevinalainrp/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@kevinalainrp" },
    ],
    // Home totals: Instagram 51,089 + TikTok 4,111 followers (may include people following both);
    // Instagram 10,988,612 views (30 days) + TikTok ≈1.1M (28 days).
    keyStats: { followers: 55200, followersPrefix: "≈", monthlyViews: 12088612, viewsApprox: true },
    cardStats: [
      {
        value: 51089,
        format: "compact",
        label: l("Seguidores en Instagram", "Instagram followers"),
      },
      {
        value: 10988612,
        format: "compact2",
        label: l("Vistas en Instagram · 30 días", "Instagram views · 30 days"),
      },
    ],
    highlights: [
      {
        value: 55200,
        format: "compact",
        prefix: "≈",
        label: l("seguidores entre Instagram y TikTok", "followers across Instagram and TikTok"),
      },
      {
        value: 10988612,
        format: "compact",
        prefix: "≈",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 31900,
        format: "compact",
        prefix: "≈",
        label: l("compartidos en TikTok · 28 días", "TikTok shares · 28 days"),
      },
      {
        value: 70.6,
        format: "percent",
        label: l("seguidores de Instagram en Argentina", "Instagram followers in Argentina"),
      },
    ],
    pillars: [
      {
        title: l("Hábitos y situaciones cotidianas", "Habits & everyday situations"),
        text: l(
          "Esas cosas de todos los días que seguro te pasaron alguna vez.",
          "Those everyday things that have surely happened to you at some point.",
        ),
      },
      {
        title: l("Sketches sobre el trabajo", "Workplace sketches"),
        text: l(
          "Una charla o algo que pasa en el trabajo, convertido en sketch.",
          "A chat or something that happens at work, turned into a sketch.",
        ),
      },
      {
        title: l("Fechas y planes", "Dates & plans"),
        text: l(
          "Humor sobre fechas y planes de todos los días, como un plan de fin de año.",
          "Comedy about everyday dates and plans, like an end-of-year plan.",
        ),
      },
    ],
    geo: {
      title: l("Una comunidad con base en Argentina.", "A community rooted in Argentina."),
      text: l(
        "El 70,6% de sus seguidores de Instagram está en Argentina, con Posadas y Buenos Aires como ciudades principales; también hay seguidores en México, Chile, Uruguay y Paraguay.",
        "70.6% of Kevin's Instagram followers are in Argentina, with Posadas and Buenos Aires as the top cities; there are also followers in Mexico, Chile, Uruguay and Paraguay.",
      ),
    },
    pitch: {
      title: l("Humor de todos los días.", "Everyday comedy."),
      text: l(
        "Kevin hace sketches de humor a partir de situaciones cotidianas. Suma ≈55,2K seguidores entre Instagram y TikTok y casi 11M de visualizaciones en Instagram en 30 días, con una comunidad mayormente argentina.",
        "Kevin makes comedy sketches out of everyday situations. Kevin has ≈55.2K followers across Instagram and TikTok and almost 11M Instagram views in 30 days, with a mostly Argentine community.",
      ),
      strengths: [
        {
          k: l("Escala", "Scale"),
          v: 55200,
          format: "compact",
          prefix: "≈",
          d: l("seguidores entre Instagram y TikTok", "followers across Instagram and TikTok"),
        },
        {
          k: l("Atención", "Attention"),
          v: 10800000,
          format: "compact",
          prefix: "≈",
          d: l("visualizaciones de Reels · 30 días", "Reels views · 30 days"),
        },
        {
          k: l("Compartidos", "Shares"),
          v: 31900,
          format: "compact",
          prefix: "≈",
          d: l("veces compartidos sus videos de TikTok · 28 días", "TikTok video shares · 28 days"),
        },
      ],
    },
    groups: [
      {
        title: l("Comunidad", "Community"),
        metrics: [
          {
            value: 55200,
            label: l(
              "Seguidores entre Instagram y TikTok",
              "Followers across Instagram and TikTok",
            ),
            note: l(
              "Puede incluir personas que siguen ambas cuentas.",
              "May include people who follow both accounts.",
            ),
          },
        ],
      },
      {
        title: l("Instagram", "Instagram"),
        period: l("3 nov – 2 dic 2026 · 30 días", "Nov 3 – Dec 2, 2026 · 30 days"),
        metrics: [
          { value: 51089, label: l("Seguidores", "Followers") },
          { value: 2758, prefix: "+", label: l("Seguidores netos", "Net followers") },
          { value: 10988612, label: l("Visualizaciones totales", "Total views") },
          { value: 5752882, label: l("Espectadores", "Viewers") },
          { value: 12111, label: l("Visitas al perfil", "Profile visits") },
          {
            value: 10800000,
            format: "compact",
            prefix: "≈",
            label: l("Visualizaciones de Reels", "Reels views"),
          },
          {
            value: 157000,
            format: "compact",
            prefix: "≈",
            label: l("Visualizaciones de historias", "Stories views"),
          },
          {
            value: 888000,
            format: "compact",
            prefix: "≈",
            label: l("Interacciones en Reels", "Reels interactions"),
          },
          {
            value: 2800,
            format: "compact",
            prefix: "≈",
            label: l("Interacciones en historias", "Stories interactions"),
          },
        ],
      },
      {
        title: l("TikTok · rendimiento", "TikTok · performance"),
        period: l("5 nov – 2 dic 2026 · 28 días", "Nov 5 – Dec 2, 2026 · 28 days"),
        metrics: [
          {
            value: 1100000,
            format: "compact",
            prefix: "≈",
            label: l("Visualizaciones", "Views"),
          },
          {
            value: 721200,
            format: "compact",
            prefix: "≈",
            label: l("Espectadores", "Viewers"),
            note: l("≈353,8K espectadores nuevos", "≈353.8K new viewers"),
          },
          {
            value: 79900,
            format: "compact",
            prefix: "≈",
            label: l("Me gusta", "Likes"),
          },
          { value: 403, label: l("Comentarios", "Comments") },
          {
            value: 31900,
            format: "compact",
            prefix: "≈",
            label: l("Compartidos", "Shares"),
          },
          {
            value: 96.4,
            format: "percent",
            label: l("Tráfico desde «Para ti»", "Traffic from For You"),
          },
        ],
      },
      {
        title: l("TikTok · comunidad", "TikTok · community"),
        period: l("11 nov – 8 dic 2026 · 28 días", "Nov 11 – Dec 8, 2026 · 28 days"),
        metrics: [
          { value: 4111, label: l("Seguidores", "Followers") },
          { value: 147, prefix: "+", label: l("Seguidores netos", "Net followers") },
          { value: 413200, format: "compact", prefix: "≈", label: l("Espectadores", "Viewers") },
          {
            value: 238200,
            format: "compact",
            prefix: "≈",
            label: l("Espectadores nuevos", "New viewers"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l(
      "Datos de seguidores de Instagram. Los de TikTok figuran más abajo.",
      "Instagram follower data. TikTok data is shown below.",
    ),
    extraAudiences: [
      {
        title: l("TikTok · espectadores", "TikTok · viewers"),
        note: l(
          "Edad y género: 5 nov – 2 dic 2026. Países: 11 nov – 8 dic 2026.",
          "Age and gender: Nov 5 – Dec 2, 2026. Countries: Nov 11 – Dec 8, 2026.",
        ),
        age: [
          { label: l("18–24 años", "18–24"), value: 25.9 },
          { label: l("25–34 años", "25–34"), value: 45.8 },
          { label: l("35–44 años", "35–44"), value: 19.1 },
          { label: l("45–54 años", "45–54"), value: 7 },
          { label: l("55 años o más", "55+"), value: 2.2 },
        ],
        gender: [
          { label: l("Mujeres", "Women"), value: 66 },
          { label: l("Hombres", "Men"), value: 34 },
        ],
        countries: [
          { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 82.2 },
          { flag: "🇵🇾", label: l("Paraguay", "Paraguay"), value: 5.6 },
          { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 3.8 },
          { flag: "🇲🇽", label: l("México", "Mexico"), value: 2.3 },
          { flag: "🇧🇴", label: l("Bolivia", "Bolivia"), value: 1.9 },
        ],
      },
      {
        title: l("TikTok · seguidores", "TikTok · followers"),
        note: l("11 nov – 8 dic 2026.", "Nov 11 – Dec 8, 2026."),
        age: [
          { label: l("18–24 años", "18–24"), value: 7.6 },
          { label: l("25–34 años", "25–34"), value: 32.2 },
          { label: l("35–44 años", "35–44"), value: 33.3 },
          { label: l("45–54 años", "45–54"), value: 18.7 },
          { label: l("55 años o más", "55+"), value: 8.2 },
        ],
        gender: [
          { label: l("Mujeres", "Women"), value: 51 },
          { label: l("Hombres", "Men"), value: 49 },
        ],
        countries: [
          { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 81.3 },
          { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 1.6 },
          { flag: "🇺🇸", label: l("Estados Unidos", "United States"), value: 1.3 },
          { flag: "🇲🇽", label: l("México", "Mexico"), value: 0.9 },
          { flag: "🇵🇾", label: l("Paraguay", "Paraguay"), value: 0.8 },
        ],
      },
    ],
    age: {
      title: l("Rango etario (Instagram)", "Age range (Instagram)"),
      highlight: l(
        "El 60,6% de sus seguidores de Instagram tiene entre 25 y 44 años.",
        "60.6% of Kevin's Instagram followers are aged 25–44.",
      ),
      items: [
        { label: l("13–17 años", "13–17"), value: 1.3 },
        { label: l("18–24 años", "18–24"), value: 5.3 },
        { label: l("25–34 años", "25–34"), value: 28.1 },
        { label: l("35–44 años", "35–44"), value: 32.5 },
        { label: l("45–54 años", "45–54"), value: 18.5 },
        { label: l("55–64 años", "55–64"), value: 9.2 },
        { label: l("65 años o más", "65+"), value: 5.1 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 70 },
        { label: l("Hombres", "Men"), value: 30 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 70.6 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 5.0 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 3.8 },
      { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 3.4 },
      { flag: "🇵🇾", label: l("Paraguay", "Paraguay"), value: 2.8 },
    ],
    languages: [{ label: l("Español", "Spanish"), value: 98.9 }],
    bio: [
      l(
        "Soy Kevin, creador de contenido digital enfocado en humor y entretenimiento.",
        "I'm Kevin, a digital content creator focused on comedy and entertainment.",
      ),
      l(
        "Me definen la creatividad, la espontaneidad y la cercanía con la gente que me sigue: cada video busca entretener y generar conexión.",
        "Creativity, spontaneity and closeness with the people who follow me define what I do: every video aims to entertain and build a connection.",
      ),
      l(
        "Una charla, algo que pasa en el trabajo o un plan de fin de año pueden terminar en un sketch.",
        "A chat, something that happens at work or an end-of-year plan can all end up as a sketch.",
      ),
    ],
    whyWork: [
      l(
        "Sus Reels registraron ≈10,8M de visualizaciones en 30 días.",
        "Kevin's Reels got ≈10.8M views in 30 days.",
      ),
      l(
        "El 70,6% de sus seguidores de Instagram está en Argentina.",
        "70.6% of Kevin's Instagram followers are in Argentina.",
      ),
      l(
        "Sus videos de TikTok se compartieron ≈31,9K veces en 28 días.",
        "Kevin's TikTok videos were shared ≈31.9K times in 28 days.",
      ),
    ],
    skills: [
      l("Sketches", "Sketches"),
      l("Humor cotidiano", "Everyday humor"),
      l("Reels", "Reels"),
      l("TikTok + Instagram", "TikTok + Instagram"),
    ],
  },
  // PENDIENTE (interno, no se publica): preferencia entre
  // «Valen» y «Valentino Cabanas», y links a Reels destacados. Reels candidatos: «te regalaste…» (662K
  // reproducciones, 42K Me gusta) y «todo tonto…» (31K reproducciones).
  {
    slug: "valentino-cabanas",
    section: "entertainment",
    photo: valentinoImg,
    name: "Valentino Cabanas",
    shortName: "Valen",
    handle: "@valen.cabanaas",
    location: l("Tandil, Buenos Aires, Argentina", "Tandil, Buenos Aires, Argentina"),
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [
      l("Humor", "Comedy"),
      l("Entretenimiento", "Entertainment"),
      l("Vida cotidiana", "Everyday life"),
    ],
    intro: l(
      "Humor y situaciones cotidianas desde Tandil.",
      "Comedy and everyday situations from Tandil.",
    ),
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/valen.cabanaas/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@valen.cabanaas" },
    ],
    // Home totals: Instagram 83,433 + TikTok 234,722 followers (may include people following both);
    // Instagram 7,036,714 views (30 days) + TikTok ≈9.9M (28 days).
    keyStats: {
      followers: 318155,
      followersPrefix: "≈",
      monthlyViews: 16936714,
      viewsApprox: true,
    },
    cardStats: [
      { value: 234722, format: "compact", label: l("Seguidores en TikTok", "TikTok followers") },
      {
        value: 9900000,
        format: "compact",
        prefix: "≈",
        label: l("Vistas en TikTok · 28 días", "TikTok views · 28 days"),
      },
    ],
    platformFollowers: [
      { platform: "TikTok", value: 234722 },
      { platform: "Instagram", value: 83433 },
    ],
    highlights: [
      { value: 234722, label: l("seguidores en TikTok", "TikTok followers") },
      {
        value: 9900000,
        format: "compact",
        prefix: "≈",
        label: l("visualizaciones en TikTok · 28 días", "TikTok views · 28 days"),
      },
      { value: 83433, label: l("seguidores en Instagram", "Instagram followers") },
      {
        value: 7036714,
        format: "compact",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
    ],
    geo: {
      title: l("Una comunidad con base en Argentina.", "A community rooted in Argentina."),
      text: l(
        "El 82,5% de sus seguidores de Instagram y el 69,4% de los de TikTok están en Argentina; también lo siguen desde México, Uruguay y Chile.",
        "82.5% of his Instagram followers and 69.4% of his TikTok followers are in Argentina; he's also followed from Mexico, Uruguay and Chile.",
      ),
    },
    pitch: {
      title: l("Humor cotidiano desde Tandil.", "Everyday comedy from Tandil."),
      text: l(
        "Valen hace humor y comparte situaciones cotidianas desde Tandil. Tiene 234,7K seguidores en TikTok, donde sumó ≈9,9M de visualizaciones en 28 días, y 83,4K en Instagram, con 7M de visualizaciones en 30 días.",
        "Valen makes comedy and shares everyday situations from Tandil. He has 234.7K TikTok followers, with ≈9.9M views there in 28 days, and 83.4K on Instagram, with 7M views in 30 days.",
      ),
      strengths: [
        {
          k: l("Escala", "Scale"),
          v: 234722,
          format: "compact",
          d: l("seguidores en TikTok", "TikTok followers"),
        },
        {
          k: l("Atención", "Attention"),
          v: 9900000,
          format: "compact",
          prefix: "≈",
          d: l("visualizaciones en TikTok · 28 días", "TikTok views · 28 days"),
        },
        {
          k: l("Alcance", "Reach"),
          v: 67.5,
          format: "percent",
          d: l(
            "de las visualizaciones en Instagram vino de no seguidores",
            "of Instagram views came from non-followers",
          ),
        },
      ],
    },
    groups: [
      {
        title: l("TikTok", "TikTok"),
        period: l("11 nov – 8 dic 2026 · 28 días", "Nov 11 – Dec 8, 2026 · 28 days"),
        metrics: [
          { value: 234722, label: l("Seguidores", "Followers") },
          { value: 867, prefix: "+", label: l("Seguidores netos", "Net followers") },
          {
            value: 9900000,
            format: "compact",
            prefix: "≈",
            label: l("Visualizaciones de publicaciones", "Post views"),
            note: l("La publicación más vista sumó ≈3,4M", "The most-viewed post reached ≈3.4M"),
          },
          {
            value: 4700000,
            format: "compact",
            prefix: "≈",
            label: l("Espectadores", "Viewers"),
            note: l("≈2,3M espectadores nuevos", "≈2.3M new viewers"),
          },
          { value: 1600000, format: "compact", prefix: "≈", label: l("Me gusta", "Likes") },
          { value: 431500, format: "compact", prefix: "≈", label: l("Compartidos", "Shares") },
          { value: 4300, format: "compact", prefix: "≈", label: l("Comentarios", "Comments") },
          {
            value: 83800,
            format: "compact",
            prefix: "≈",
            label: l("Visualizaciones del perfil", "Profile views"),
          },
          {
            value: 87.3,
            format: "percent",
            label: l("Tráfico desde «Para ti»", "Traffic from For You"),
          },
        ],
      },
      {
        title: l("Instagram · comunidad y alcance", "Instagram · community & reach"),
        period: l("3 nov – 2 dic 2026 · 30 días", "Nov 3 – Dec 2, 2026 · 30 days"),
        metrics: [
          {
            value: 83433,
            label: l("Seguidores", "Followers"),
            note: l("Variación informada: +3,1%", "Reported change: +3.1%"),
          },
          { value: 2400, prefix: "+", label: l("Seguidores netos", "Net followers") },
          { value: 7036714, label: l("Visualizaciones totales", "Total views") },
          { value: 2407256, label: l("Espectadores", "Viewers") },
          {
            value: 4753304,
            label: l("Visualizaciones de no seguidores", "Views from non-followers"),
          },
          {
            value: 39000,
            format: "compact",
            prefix: "≈",
            label: l("Visitas al perfil", "Profile visits"),
          },
          { value: 103, label: l("Toques en el enlace de la bio", "Bio link taps") },
        ],
      },
      {
        title: l("Instagram · por formato", "Instagram · by format"),
        period: l("3 nov – 2 dic 2026 · 30 días", "Nov 3 – Dec 2, 2026 · 30 days"),
        metrics: [
          {
            value: 4900000,
            format: "compact",
            prefix: "≈",
            label: l("Visualizaciones de Reels", "Reels views"),
            note: l("≈590K interacciones", "≈590K interactions"),
          },
          {
            value: 1400000,
            format: "compact",
            prefix: "≈",
            label: l("Visualizaciones de historias", "Stories views"),
            note: l("≈45K interacciones", "≈45K interactions"),
          },
          {
            value: 643000,
            format: "compact",
            prefix: "≈",
            label: l("Visualizaciones de publicaciones", "Post views"),
            note: l("≈31K interacciones", "≈31K interactions"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l(
      "Datos de seguidores de Instagram. Los de TikTok figuran más abajo.",
      "Instagram follower data. TikTok data is shown below.",
    ),
    extraAudiences: [
      {
        title: l("TikTok · espectadores", "TikTok · viewers"),
        note: l("11 nov – 8 dic 2026.", "Nov 11 – Dec 8, 2026."),
        age: [
          { label: l("18–24 años", "18–24"), value: 43.6 },
          { label: l("25–34 años", "25–34"), value: 37.3 },
          { label: l("35–44 años", "35–44"), value: 10.5 },
          { label: l("45–54 años", "45–54"), value: 4.7 },
          { label: l("55 años o más", "55+"), value: 3.9 },
        ],
        gender: [
          { label: l("Hombres", "Men"), value: 51 },
          { label: l("Mujeres", "Women"), value: 48 },
          { label: l("Otro", "Other"), value: 1 },
        ],
        countries: [
          { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 88.3 },
          { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 3 },
          { flag: "🇨🇱", label: l("Chile", "Chile"), value: 1.9 },
          { flag: "🇲🇽", label: l("México", "Mexico"), value: 1.6 },
          { flag: "🇵🇾", label: l("Paraguay", "Paraguay"), value: 1.2 },
        ],
      },
      {
        title: l("TikTok · seguidores", "TikTok · followers"),
        note: l("11 nov – 8 dic 2026.", "Nov 11 – Dec 8, 2026."),
        age: [
          { label: l("18–24 años", "18–24"), value: 45 },
          { label: l("25–34 años", "25–34"), value: 32.7 },
          { label: l("35–44 años", "35–44"), value: 11.5 },
          { label: l("45–54 años", "45–54"), value: 5.2 },
          { label: l("55 años o más", "55+"), value: 5.6 },
        ],
        gender: [
          { label: l("Mujeres", "Women"), value: 62 },
          { label: l("Hombres", "Men"), value: 38 },
        ],
        countries: [
          { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 69.4 },
          { flag: "🇲🇽", label: l("México", "Mexico"), value: 3.3 },
          { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 2 },
          { flag: "🇨🇱", label: l("Chile", "Chile"), value: 1.8 },
          { flag: "🇪🇸", label: l("España", "Spain"), value: 1.6 },
        ],
      },
    ],
    age: {
      title: l("Rango etario (Instagram)", "Age range (Instagram)"),
      highlight: l(
        "El 63,6% de sus seguidores de Instagram tiene entre 18 y 34 años.",
        "63.6% of his Instagram followers are aged 18–34.",
      ),
      items: [
        { label: l("13–17 años", "13–17"), value: 21.2 },
        { label: l("18–24 años", "18–24"), value: 38.1 },
        { label: l("25–34 años", "25–34"), value: 25.5 },
        { label: l("35–44 años", "35–44"), value: 9.6 },
        { label: l("45–54 años", "45–54"), value: 3.7 },
        { label: l("55–64 años", "55–64"), value: 1.2 },
        { label: l("65 años o más", "65+"), value: 0.8 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 70.2 },
        { label: l("Hombres", "Men"), value: 29.8 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 82.5 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 3.4 },
      { flag: "🇧🇷", label: l("Brasil", "Brazil"), value: 2.5 },
      { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 1.8 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 1.3 },
    ],
    bio: [
      l("Soy Valen, creador de contenido de Tandil.", "I'm Valen, a content creator from Tandil."),
      l(
        "En Instagram comparto videos de humor y momentos del día a día a través de Reels e historias.",
        "On Instagram I share comedy videos and everyday moments through Reels and Stories.",
      ),
    ],
    whyWork: [
      l(
        "Sus videos de TikTok se compartieron ≈431,5K veces en 28 días.",
        "His TikTok videos were shared ≈431.5K times in 28 days.",
      ),
      l(
        "El 67,5% de sus visualizaciones en Instagram vino de personas que no lo seguían.",
        "67.5% of his Instagram views came from people who didn't follow him.",
      ),
      l(
        "El 88,3% de sus espectadores de TikTok está en Argentina.",
        "88.3% of his TikTok viewers are in Argentina.",
      ),
    ],
    skills: [
      l("Humor", "Comedy"),
      l("Reels e historias", "Reels & Stories"),
      l("Alcance a no seguidores", "Reach beyond followers"),
    ],
  },
  // PENDIENTE (interno, no se publica): nombre a mostrar (Nacho Bailone, de Detail Oeste),
  // ubicación, pilares, videos destacados y capturas con seguidores,
  // visualizaciones, interacciones y países.
  {
    slug: "nacho-detail-oeste",
    section: "cars",
    photo: nachoImg,
    name: "Nacho Detail Oeste",
    handle: "@nachobailone_",
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [l("Detailing", "Detailing"), l("Autos", "Cars")],
    intro: l("Detailing automotor, de cerca.", "Car detailing, up close."),
    bio: [
      l("Soy Nacho, de Detail Oeste.", "I'm Nacho, from Detail Oeste."),
      l(
        "En TikTok muestro de cerca el trabajo de detailing automotor.",
        "On TikTok I show car detailing work up close.",
      ),
    ],
    socials: [{ platform: "TikTok", url: "https://www.tiktok.com/@nachobailone_" }],
    // TikTok followers reported as "47K" in December 2026; no view count yet.
    keyStats: { followers: 47000, followersPrefix: "≈" },
    cardStats: [
      {
        value: 47000,
        format: "compact",
        prefix: "≈",
        label: l("Seguidores en TikTok", "TikTok followers"),
      },
      {
        value: 1300000,
        format: "compact",
        prefix: "≈",
        label: l("Especta­dores en TikTok · 28 días", "TikTok viewers · 28 days"),
      },
    ],
    highlights: [
      {
        value: 47000,
        format: "compact",
        prefix: "≈",
        label: l("seguidores en TikTok", "TikTok followers"),
      },
      {
        value: 1300000,
        format: "compact",
        prefix: "≈",
        label: l("espectadores en TikTok · 28 días", "TikTok viewers · 28 days"),
      },
      {
        value: 639900,
        format: "compact",
        prefix: "≈",
        label: l("espectadores nuevos · 28 días", "new viewers · 28 days"),
      },
      {
        value: 71.3,
        format: "percent",
        label: l("espectadores de 18 a 34 años", "viewers aged 18–34"),
      },
    ],
    pitch: {
      title: l("Un alcance que suma espectadores nuevos.", "Reach that keeps adding new viewers."),
      text: l(
        "Nacho muestra de cerca el trabajo de detailing automotor para una comunidad de ≈47K seguidores en TikTok. Del 3 al 30 de noviembre, su contenido registró aproximadamente 1,3 millones de espectadores en TikTok, entre ellos 639,9 mil nuevos. El 71,3% de sus espectadores tenía entre 18 y 34 años.",
        "Nacho shows car detailing work up close to a community of ≈47K TikTok followers. From November 3 to 30, that content reached roughly 1.3 million viewers on TikTok, 639.9 thousand of them new. 71.3% of those viewers were aged 18 to 34.",
      ),
      strengths: [
        {
          k: l("Alcance", "Reach"),
          v: 1300000,
          format: "compact",
          prefix: "≈",
          d: l("espectadores en TikTok · 28 días", "TikTok viewers · 28 days"),
        },
        {
          k: l("Descubrimiento", "Discovery"),
          v: 639900,
          format: "compact",
          prefix: "≈",
          d: l("espectadores nuevos · 28 días", "new viewers · 28 days"),
        },
        {
          k: l("Audiencia", "Audience"),
          v: 71.3,
          format: "percent",
          d: l("de los espectadores tiene entre 18 y 34 años", "of viewers are aged 18–34"),
        },
      ],
    },
    groups: [
      {
        title: l("TikTok · comunidad", "TikTok · community"),
        period: l("Diciembre 2026", "December 2026"),
        metrics: [
          {
            value: 47000,
            format: "compact",
            prefix: "≈",
            label: l("Seguidores", "Followers"),
          },
        ],
      },
      {
        title: l("TikTok · alcance", "TikTok · reach"),
        period: l("3 – 30 nov 2026 · 28 días", "Nov 3 – 30, 2026 · 28 days"),
        metrics: [
          {
            value: 1300000,
            format: "compact",
            prefix: "≈",
            label: l("Espectadores totales", "Total viewers"),
          },
          {
            value: 639900,
            format: "compact",
            prefix: "≈",
            label: l("Espectadores nuevos", "New viewers"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    age: {
      title: l("Rango etario (TikTok · espectadores)", "Age range (TikTok · viewers)"),
      highlight: l(
        "El 71,3% de sus espectadores tiene entre 18 y 34 años.",
        "71.3% of the viewers are aged 18–34.",
      ),
      items: [
        { label: l("18–24 años", "18–24"), value: 30.5 },
        { label: l("25–34 años", "25–34"), value: 40.8 },
        { label: l("35–44 años", "35–44"), value: 15.5 },
        { label: l("45–54 años", "45–54"), value: 8.0 },
        { label: l("55 años o más", "55+"), value: 5.2 },
      ],
    },
    // Independent bars (max 100): the capture shows 58% and 41%, which do not add up to 100.
    gender: {
      items: [
        { label: l("Hombres", "Men"), value: 58 },
        { label: l("Mujeres", "Women"), value: 41 },
      ],
    },
    whyWork: [
      l("≈1,3M de espectadores en TikTok en 28 días.", "≈1.3M TikTok viewers in 28 days."),
      l(
        "≈639,9K espectadores nuevos en ese mismo período.",
        "≈639.9K new viewers in that same period.",
      ),
      l(
        "El 71,3% de sus espectadores tiene entre 18 y 34 años.",
        "71.3% of the viewers are aged 18–34.",
      ),
    ],
    skills: [l("Detailing automotor", "Car detailing"), l("TikTok", "TikTok")],
  },
  // PENDIENTE (interno, no se publica): ubicación, videos destacados, interacciones y audiencia actualizada.
  {
    slug: "fabi",
    section: "sports",
    photo: fabiImg,
    name: "Fabi Natalio",
    handle: "@fabinatalio",
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [l("Fútbol", "Football"), l("Periodismo deportivo", "Sports journalism")],
    intro: l(
      "Periodista especializada en fútbol, con una mirada cercana para la comunidad futbolera.",
      "A journalist specialized in football, with an approachable voice for the football community.",
    ),
    bio: [
      l(
        "Soy Fabi Natalio, periodista especializada en fútbol y creadora de contenido.",
        "I'm Fabi Natalio, a journalist specialized in football and a content creator.",
      ),
      l(
        "Trabajé en coberturas y transmisiones de grandes eventos deportivos, y llevo esa experiencia a las redes con una comunicación cercana y auténtica.",
        "I've worked on coverage and broadcasts of major sporting events, and I bring that experience to social media with a close, authentic voice.",
      ),
      l(
        "Combino el trabajo periodístico con contenido pensado para conectar con la comunidad futbolera.",
        "I combine journalism with content made to connect with the football community.",
      ),
    ],
    socials: [{ platform: "Instagram", url: "https://www.instagram.com/fabinatalio/" }],
    // Instagram, 10 Nov – 9 Dec 2026 (30 days).
    keyStats: { followers: 94019, monthlyViews: 2780850 },
    cardStats: [
      {
        value: 94019,
        format: "compact",
        label: l("Seguidores en Instagram", "Instagram followers"),
      },
      {
        value: 2780850,
        format: "compact2",
        label: l("Vistas en Instagram · 30 días", "Instagram views · 30 days"),
      },
    ],
    highlights: [
      { value: 94019, label: l("seguidores en Instagram", "Instagram followers") },
      {
        value: 2780850,
        format: "compact2",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 9523,
        prefix: "+",
        label: l("seguidores netos · 30 días", "net followers · 30 days"),
      },
      {
        value: 67.7,
        format: "percent",
        label: l("de su comunidad en Argentina", "of the community in Argentina"),
      },
    ],
    geo: {
      title: l("Una comunidad con base en Argentina.", "A community rooted in Argentina."),
      text: l(
        "El 67,7% de su comunidad está en Argentina; también hay seguidores en Chile, Estados Unidos, Uruguay y México.",
        "67.7% of Fabi's community is in Argentina; there are also followers in Chile, the United States, Uruguay and Mexico.",
      ),
    },
    pitch: {
      title: l("Periodismo de fútbol, de cerca.", "Football journalism, up close."),
      text: l(
        "Fabi es periodista especializada en fútbol y suma la experiencia de coberturas y transmisiones de grandes eventos deportivos. Reúne a más de 94 mil seguidores en Instagram y superó los 2,7M de visualizaciones en 30 días. De su comunidad, el 67,7% está en Argentina, el 94,4% son hombres y el 68,5% tiene entre 25 y 44 años.",
        "Fabi is a journalist specialized in football, with experience covering and broadcasting major sporting events. Fabi brings together more than 94 thousand Instagram followers and passed 2.7M views in 30 days. Of that community, 67.7% are in Argentina, 94.4% are men and 68.5% are aged 25 to 44.",
      ),
      strengths: [
        {
          k: l("Escala", "Scale"),
          v: 94019,
          format: "compact",
          d: l("seguidores en Instagram", "Instagram followers"),
        },
        {
          k: l("Atención", "Attention"),
          v: 2780850,
          format: "compact2",
          d: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
        },
        {
          k: l("Audiencia", "Audience"),
          v: 68.5,
          format: "percent",
          d: l("tiene entre 25 y 44 años", "are aged 25–44"),
        },
      ],
    },
    groups: [
      {
        title: l("Instagram", "Instagram"),
        period: l("10 nov – 9 dic 2026 · 30 días", "Nov 10 – Dec 9, 2026 · 30 days"),
        metrics: [
          {
            value: 94019,
            label: l("Seguidores", "Followers"),
            note: l("Variación informada: +11,3%", "Reported change: +11.3%"),
          },
          { value: 9523, prefix: "+", label: l("Seguidores netos", "Net followers") },
          {
            value: 2780850,
            label: l("Visualizaciones totales", "Total views"),
            note: l("Variación informada: +293%", "Reported change: +293%"),
          },
          {
            value: 792600,
            label: l("Espectadores", "Viewers"),
            note: l("Variación informada: +543,9%", "Reported change: +543.9%"),
          },
          {
            value: 1600000,
            format: "compact",
            prefix: "≈",
            label: l("Visualizaciones de Reels", "Reels views"),
          },
          {
            value: 740000,
            format: "compact",
            prefix: "≈",
            label: l("Visualizaciones de publicaciones", "Post views"),
          },
          {
            value: 431000,
            format: "compact",
            prefix: "≈",
            label: l("Visualizaciones de historias", "Stories views"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l(
      "Datos de seguidores de Instagram, de una captura anterior al período informado.",
      "Instagram follower data, captured before the reported period.",
    ),
    age: {
      title: l("Rango etario (Instagram)", "Age range (Instagram)"),
      highlight: l(
        "El 68,5% tiene entre 25 y 44 años; el grupo más numeroso es el de 35 a 44 (41%).",
        "68.5% are aged 25–44; the largest group is 35–44 (41%).",
      ),
      items: [
        { label: l("13–17 años", "13–17"), value: 0.6 },
        { label: l("18–24 años", "18–24"), value: 3.1 },
        { label: l("25–34 años", "25–34"), value: 27.5 },
        { label: l("35–44 años", "35–44"), value: 41 },
        { label: l("45–54 años", "45–54"), value: 20.3 },
        { label: l("55–64 años", "55–64"), value: 5.8 },
        { label: l("65 años o más", "65+"), value: 1.7 },
      ],
    },
    gender: {
      items: [
        { label: l("Hombres", "Men"), value: 94.4 },
        { label: l("Mujeres", "Women"), value: 5.6 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 67.7 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 4.7 },
      { flag: "🇺🇸", label: l("Estados Unidos", "United States"), value: 3.2 },
      { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 2.7 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 2.3 },
    ],
    whyWork: [
      l(
        "Más de 2,7M de visualizaciones y +9.523 seguidores netos en Instagram en 30 días.",
        "More than 2.7M Instagram views and 9,523 net new followers in 30 days.",
      ),
      l("El 67,7% de su comunidad está en Argentina.", "67.7% of the community is in Argentina."),
      l(
        "Audiencia adulta: el 68,5% tiene entre 25 y 44 años.",
        "Adult audience: 68.5% are aged 25–44.",
      ),
    ],
    skills: [
      l("Periodismo deportivo", "Sports journalism"),
      l("Coberturas y transmisiones", "Coverage & broadcasts"),
      l("Fútbol", "Football"),
    ],
  },
  // PENDIENTE (interno, no se publica): interacciones de Instagram y links a videos destacados.
  {
    slug: "ian-diaz",
    section: "sports",
    photo: ianImg,
    name: "Ian Díaz",
    handle: "@iandiazz7",
    reportedDec2026: true,
    hideEmptyVideos: true,
    location: l("Buenos Aires, Argentina", "Buenos Aires, Argentina"),
    categories: [
      l("Fútbol", "Football"),
      l("Fitness", "Fitness"),
      l("Humor", "Comedy"),
      l("Moda", "Fashion"),
      l("UGC", "UGC"),
      l("Campañas", "Campaigns"),
    ],
    intro: l(
      "Modelo, creador de contenido y futbolista amateur de Buenos Aires. Comparte fútbol, entrenamientos y shorts deportivos de humor, además de moda, campañas y UGC.",
      "Model, content creator and amateur footballer from Buenos Aires. Ian shares football, training sessions and short sports comedy videos, plus fashion, campaigns and UGC.",
    ),
    bio: [
      l(
        "Soy Ian, modelo, creador de contenido y futbolista amateur. Me enfoco en moda, lifestyle, campañas y UGC.",
        "I'm Ian, a model, content creator and amateur footballer. I focus on fashion, lifestyle, campaigns and UGC.",
      ),
      l(
        "Juego al fútbol en Actores Fútbol Club. En redes comparto entrenamientos, vida fitness, contenido de fútbol y shorts deportivos de humor.",
        "I play football for Actores Fútbol Club. On social media I share training sessions, fitness life, football content and short sports comedy videos.",
      ),
      l(
        "Creo en el poder de la imagen para transmitir emociones y contar historias. En cada trabajo pongo personalidad, creatividad y profesionalismo, para que el resultado refleje la identidad de la marca.",
        "I believe in the power of images to convey emotion and tell stories. I bring personality, creativity and professionalism to every job, so the result reflects the brand's identity.",
      ),
      l(
        "Participé en producciones de moda, sesiones y campañas fotográficas para marcas. También hago videos publicitarios, reels y contenido UGC, y trabajo en eventos y proyectos especiales.",
        "I've taken part in fashion productions, photo shoots and photo campaigns for brands. I also make ad videos, Reels and UGC, and work on events and special projects.",
      ),
      l(
        "Me interesa armar vínculos a largo plazo con marcas que compartan mi visión.",
        "I'm interested in building long-term relationships with brands that share my vision.",
      ),
    ],
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/iandiazz7/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@iandiazz7" },
    ],
    // Instagram, 4 Oct – 2 Nov 2026 (30 days).
    keyStats: { followers: 54845, monthlyViews: 4284769 },
    cardStats: [
      {
        value: 54845,
        format: "compact",
        label: l("Seguidores en Instagram", "Instagram followers"),
      },
      {
        value: 4284769,
        format: "compact2",
        label: l("Vistas en Instagram · 30 días", "Instagram views · 30 days"),
      },
    ],
    highlights: [
      { value: 54845, label: l("seguidores en Instagram", "Instagram followers") },
      {
        value: 4284769,
        format: "compact2",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 172.7,
        format: "percent",
        prefix: "+",
        label: l("variación de seguidores · 30 días", "follower change · 30 days"),
      },
      {
        value: 93.8,
        format: "percent",
        label: l("de su comunidad en Argentina", "of the community in Argentina"),
      },
    ],
    geo: {
      title: l("Una comunidad argentina.", "An Argentine community."),
      text: l(
        "El 93,8% de su comunidad está en Argentina; también hay seguidores en Uruguay, Chile, España y México.",
        "93.8% of Ian's community is in Argentina; there are also followers in Uruguay, Chile, Spain and Mexico.",
      ),
    },
    pitch: {
      title: l("Una comunidad argentina y femenina.", "An Argentine, female community."),
      text: l(
        "Ian Díaz reúne a más de 54 mil seguidores en Instagram y superó los 4,2M de visualizaciones en 30 días. El 93,8% de su comunidad está en Argentina, el 93,2% son mujeres y el 76,1% tiene entre 25 y 44 años.",
        "Ian Díaz brings together more than 54 thousand Instagram followers and passed 4.2M views in 30 days. 93.8% of the community is in Argentina, 93.2% are women and 76.1% are aged 25 to 44.",
      ),
      strengths: [
        {
          k: l("Escala", "Scale"),
          v: 54845,
          format: "compact",
          d: l("seguidores en Instagram", "Instagram followers"),
        },
        {
          k: l("Crecimiento", "Growth"),
          v: 172.7,
          format: "percent",
          prefix: "+",
          d: l("variación de seguidores informada · 30 días", "reported follower change · 30 days"),
        },
        {
          k: l("Atención", "Attention"),
          v: 4284769,
          format: "compact2",
          d: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
        },
      ],
    },
    groups: [
      {
        title: l("Instagram", "Instagram"),
        period: l("4 oct – 2 nov 2026 · 30 días", "Oct 4 – Nov 2, 2026 · 30 days"),
        metrics: [
          { value: 54845, label: l("Seguidores", "Followers") },
          { value: 4284769, label: l("Visualizaciones totales", "Total views") },
          { value: 1732455, label: l("Espectadores", "Viewers") },
          {
            value: 172.7,
            format: "percent",
            prefix: "+",
            label: l("Variación de seguidores informada", "Reported follower change"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l("Datos de seguidores de Instagram.", "Instagram follower data."),
    age: {
      title: l("Rango etario (Instagram)", "Age range (Instagram)"),
      highlight: l(
        "El 76,1% de su comunidad tiene entre 25 y 44 años.",
        "76.1% of the community is aged 25–44.",
      ),
      items: [
        { label: l("13–17 años", "13–17"), value: 1 },
        { label: l("18–24 años", "18–24"), value: 11.5 },
        { label: l("25–34 años", "25–34"), value: 50.4 },
        { label: l("35–44 años", "35–44"), value: 25.7 },
        { label: l("45–54 años", "45–54"), value: 8 },
        { label: l("55–64 años", "55–64"), value: 2.7 },
        { label: l("65 años o más", "65+"), value: 0.7 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 93.2 },
        { label: l("Hombres", "Men"), value: 6.8 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 93.8 },
      { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 3.8 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 0.4 },
      { flag: "🇪🇸", label: l("España", "Spain"), value: 0.3 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 0.3 },
    ],
    whyWork: [
      l(
        "Superó los 4,2M de visualizaciones en Instagram en 30 días.",
        "Over 4.2M Instagram views in 30 days.",
      ),
      l("El 93,8% de su comunidad está en Argentina.", "93.8% of the community is in Argentina."),
      l(
        "El 93,2% son mujeres y el 76,1% tiene entre 25 y 44 años.",
        "93.2% are women and 76.1% are aged 25–44.",
      ),
    ],
    skills: [
      l("Fútbol", "Football"),
      l("Shorts de humor", "Comedy shorts"),
      l("Producciones de moda", "Fashion productions"),
      l("Campañas", "Campaigns"),
      l("UGC", "UGC"),
      l("Reels", "Reels"),
      l("Eventos", "Events"),
    ],
  },
  // PENDIENTE (interno, no se publica): publicación anclada sobre la regla 80/20 como posible
  // destacado cuando esté el link. Faltan espectadores o cuentas alcanzadas, interacciones
  // y vistas por formato.
  {
    slug: "ezequiel-vedrovnik",
    section: "wellness",
    photo: ezequielImg,
    name: "Ezequiel Vedrovnik",
    handle: "@ezequiel_vedrovnik",
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [
      l("Nutrición", "Nutrition"),
      l("Entrenamiento", "Training"),
      l("Recomposición corporal", "Body recomposition"),
      l("Calidad de vida", "Well-being"),
    ],
    intro: l(
      "Nutrición, entrenamiento y hábitos para cuidar la salud sin caer en extremismos.",
      "Nutrition, training and habits to look after your health without going to extremes.",
    ),
    pillars: [
      {
        title: l("Divulgación con respaldo", "Evidence-based outreach"),
        text: l(
          "Desafía mitos del fitness y la nutrición y cuestiona tendencias sin respaldo científico.",
          "Challenges fitness and nutrition myths and questions trends with no scientific backing.",
        ),
      },
      {
        title: l("Entrenamiento y alimentación", "Training & nutrition"),
        text: l(
          "Convierte conceptos complejos en herramientas prácticas para la vida cotidiana.",
          "Turns complex concepts into practical tools for everyday life.",
        ),
      },
      {
        title: l("Estilo de vida", "Lifestyle"),
        text: l(
          "Viajes, experiencias personales y rutina: disfrutar y crecer profesionalmente sin descuidar la salud.",
          "Travel, personal experiences and routine: enjoying life and growing professionally without neglecting health.",
        ),
      },
    ],
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/ezequiel_vedrovnik/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@ezequielvedrovnik" },
    ],
    // Instagram, 8 Nov – 7 Dec 2026 (30 days).
    keyStats: { followers: 427170, monthlyViews: 5656882 },
    cardStats: [
      {
        value: 427170,
        format: "compact",
        label: l("Seguidores en Instagram", "Instagram followers"),
      },
      {
        value: 5656882,
        format: "compact2",
        label: l("Vistas en Instagram · 30 días", "Instagram views · 30 days"),
      },
    ],
    highlights: [
      { value: 427170, label: l("seguidores en Instagram", "Instagram followers") },
      {
        value: 5656882,
        format: "compact",
        prefix: "≈",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 17533,
        prefix: "+",
        label: l("seguidores netos · 30 días", "net followers · 30 days"),
      },
      {
        value: 70.5,
        format: "percent",
        label: l("seguidores de 35 a 54 años", "followers aged 35–54"),
      },
    ],
    geo: {
      title: l(
        "Base en Argentina, alcance en habla hispana.",
        "Rooted in Argentina, reaching Spanish speakers.",
      ),
      text: l(
        "El 59% de sus seguidores está en Argentina, con presencia en Chile, México, España y Estados Unidos. El 98,5% habla español.",
        "59% of Ezequiel's followers are in Argentina, with presence in Chile, Mexico, Spain and the United States. 98.5% speak Spanish.",
      ),
    },
    pitch: {
      title: l(
        "Recomposición corporal para profesionales.",
        "Body recomposition for professionals.",
      ),
      text: l(
        "Ezequiel es empresario, divulgador y fundador de VIFIT, un programa de asesoramiento para empresarios, ejecutivos y profesionales. Con 427,2K seguidores en Instagram, superó los 5,6M de visualizaciones en 30 días y sumó +17.533 seguidores netos.",
        "Ezequiel is an entrepreneur, science communicator and the founder of VIFIT, a coaching program for business owners, executives and professionals. With 427.2K Instagram followers, Ezequiel passed 5.6M views in 30 days and gained 17,533 net followers.",
      ),
      strengths: [
        {
          k: l("Escala", "Scale"),
          v: 427170,
          format: "compact",
          d: l("seguidores en Instagram", "Instagram followers"),
        },
        {
          k: l("Atención", "Attention"),
          v: 5656882,
          format: "compact",
          prefix: "≈",
          d: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
        },
        {
          k: l("Crecimiento", "Growth"),
          v: 17533,
          prefix: "+",
          d: l("seguidores netos · 30 días", "net followers · 30 days"),
        },
      ],
    },
    groups: [
      {
        title: l("Instagram", "Instagram"),
        period: l("8 nov – 7 dic 2026 · 30 días", "Nov 8 – Dec 7, 2026 · 30 days"),
        metrics: [
          {
            value: 427170,
            label: l("Seguidores", "Followers"),
            note: l("Variación informada: +4,3%", "Reported change: +4.3%"),
          },
          { value: 17533, prefix: "+", label: l("Seguidores netos", "Net followers") },
          {
            value: 5656882,
            label: l("Visualizaciones totales", "Total views"),
            note: l("Variación informada: +23,1%", "Reported change: +23.1%"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l("Datos de seguidores de Instagram.", "Instagram follower data."),
    age: {
      title: l("Rango etario (Instagram)", "Age range (Instagram)"),
      highlight: l(
        "El 70,5% de sus seguidores tiene entre 35 y 54 años.",
        "70.5% of Ezequiel's followers are aged 35–54.",
      ),
      items: [
        { label: l("13–17 años", "13–17"), value: 0.1 },
        { label: l("18–24 años", "18–24"), value: 0.8 },
        { label: l("25–34 años", "25–34"), value: 10.6 },
        { label: l("35–44 años", "35–44"), value: 33.4 },
        { label: l("45–54 años", "45–54"), value: 37.1 },
        { label: l("55–64 años", "55–64"), value: 13.2 },
        { label: l("65 años o más", "65+"), value: 4.9 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 59.2 },
        { label: l("Hombres", "Men"), value: 40.8 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 59.0 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 8.2 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 5.6 },
      { flag: "🇪🇸", label: l("España", "Spain"), value: 4.6 },
      { flag: "🇺🇸", label: l("Estados Unidos", "United States"), value: 3.7 },
    ],
    languages: [{ label: l("Español", "Spanish"), value: 98.5 }],
    bio: [
      l(
        "Soy Ezequiel Vedrovnik, empresario, divulgador y creador de contenido sobre nutrición, entrenamiento, recomposición corporal y calidad de vida.",
        "I'm Ezequiel Vedrovnik, an entrepreneur, science communicator and content creator focused on nutrition, training, body recomposition and well-being.",
      ),
      l(
        "Fundé VIFIT, un programa de asesoramiento multidisciplinario pensado sobre todo para empresarios, ejecutivos y profesionales que quieren mejorar su salud y su composición corporal sin descuidar sus responsabilidades.",
        "I founded VIFIT, a multidisciplinary coaching program designed mainly for business owners, executives and professionals who want to improve their health and body composition without neglecting their responsibilities.",
      ),
      l(
        "Haber superado una leucemia despertó en mí un profundo interés por la salud, el cuerpo humano y el peso de los hábitos.",
        "Overcoming leukemia sparked a deep interest in health, the human body and the power of habits.",
      ),
      l(
        "Hablo de forma directa y con mirada crítica: mezclo divulgación científica, experiencias personales, entrenamiento, alimentación, viajes y estilo de vida para mostrar que se puede disfrutar y cuidar la salud sin extremismos. Mi propósito es generar un impacto real, con equilibrio y autonomía.",
        "I speak directly and with a critical eye, mixing science, personal experience, training, nutrition, travel and lifestyle to show you can enjoy life and look after your health without extremes. My goal is real impact, built on balance and autonomy.",
      ),
    ],
    whyWork: [
      l(
        "Superó los 5,6M de visualizaciones en Instagram en los 30 días informados.",
        "Over 5.6M Instagram views in the 30 reported days.",
      ),
      l(
        "El 70,5% de sus seguidores tiene entre 35 y 54 años.",
        "70.5% of Ezequiel's followers are aged 35–54.",
      ),
      l(
        "El 59% de sus seguidores está en Argentina.",
        "59% of Ezequiel's followers are in Argentina.",
      ),
    ],
    skills: [
      l("Divulgación científica", "Science communication"),
      l("Nutrición y entrenamiento", "Nutrition & training"),
      l("Recomposición corporal", "Body recomposition"),
      l("Empresarios y profesionales", "Business owners & professionals"),
    ],
  },
  // PENDIENTE (interno, no se publica): principales países, video destacado, TikTok y otras redes.
  {
    slug: "eliana-jorge",
    section: "beauty",
    alsoIn: ["humor"],
    photo: elianaImg,
    photoAlt: l(
      "Eliana Jorge, actriz y creadora de contenido",
      "Eliana Jorge, actress and content creator",
    ),
    photoTop: true,
    name: "Eliana Jorge",
    handle: "@eligj",
    location: l("Buenos Aires, Argentina", "Buenos Aires, Argentina"),
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [
      l("Lifestyle", "Lifestyle"),
      l("Humor", "Comedy"),
      l("Moda", "Fashion"),
      l("Beauty", "Beauty"),
      l("Viajes", "Travel"),
      l("Gastronomía", "Food"),
    ],
    intro: l(
      "Actriz y creadora de contenido. Lifestyle, humor y moda desde Buenos Aires.",
      "Actress and content creator. Lifestyle, humor and fashion from Buenos Aires.",
    ),
    bio: [
      l(
        "Eliana es actriz, influencer y creadora de contenido. En Instagram combina humor y lifestyle con moda, beauty, viajes y gastronomía, para una comunidad de casi 110 mil seguidores.",
        "Eliana is an actress, influencer and content creator. On Instagram she combines humor and lifestyle with fashion, beauty, travel and food, for a community of nearly 110,000 followers.",
      ),
    ],
    socials: [{ platform: "Instagram", url: "https://www.instagram.com/eligj/" }],
    // Instagram, 15 Nov – 14 Dec 2026 (30 days).
    keyStats: {
      followers: 109963,
      followersPrefix: "≈",
      monthlyViews: 1542536,
      viewsApprox: true,
    },
    highlights: [
      { value: 109963, label: l("seguidores en Instagram", "Instagram followers") },
      {
        value: 1542536,
        format: "compact",
        prefix: "≈",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 110.7,
        format: "percent",
        prefix: "+",
        label: l("visualizaciones vs. período anterior", "views vs. previous period"),
      },
      {
        value: 80.8,
        format: "percent",
        label: l("audiencia de 35 años o más", "audience aged 35 or older"),
      },
    ],
    groups: [
      {
        title: l("Instagram", "Instagram"),
        period: l("15 nov – 14 dic 2026 · 30 días", "Nov 15 – Dec 14, 2026 · 30 days"),
        metrics: [
          { value: 109963, label: l("Seguidores", "Followers") },
          { value: 875, prefix: "+", label: l("Seguidores netos", "Net followers") },
          {
            value: 1542536,
            label: l("Visualizaciones", "Views"),
            note: l("+110,7% vs. período anterior", "+110.7% vs. previous period"),
          },
          {
            value: 927855,
            label: l("Espectadores", "Viewers"),
            note: l("+132,0% vs. período anterior", "+132.0% vs. previous period"),
          },
          {
            value: 1500000,
            format: "compact",
            prefix: "≈",
            label: l("Vistas de Reels", "Reels views"),
          },
          {
            value: 67000,
            format: "compact",
            prefix: "≈",
            label: l("Vistas de Historias", "Stories views"),
          },
          {
            value: 7000,
            format: "compact",
            prefix: "≈",
            label: l("Vistas de publicaciones", "Post views"),
          },
          {
            value: 68000,
            format: "compact",
            prefix: "≈",
            label: l("Interacciones en Reels", "Reels interactions"),
          },
          {
            value: 1500,
            format: "compact",
            prefix: "≈",
            label: l("Interacciones en Historias", "Stories interactions"),
          },
          {
            value: 2800,
            format: "compact",
            prefix: "≈",
            label: l("Visitas al perfil", "Profile visits"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l("Datos de audiencia de Instagram.", "Instagram audience data."),
    age: {
      title: l("Rango etario (Instagram)", "Age range (Instagram)"),
      highlight: l(
        "El 80,8% de su audiencia tiene 35 años o más.",
        "80.8% of her audience is 35 or older.",
      ),
      items: [
        { label: l("13–17 años", "13–17"), value: 0.6 },
        { label: l("18–24 años", "18–24"), value: 3.4 },
        { label: l("25–34 años", "25–34"), value: 15.1 },
        { label: l("35–44 años", "35–44"), value: 23.9 },
        { label: l("45–54 años", "45–54"), value: 25.3 },
        { label: l("55–64 años", "55–64"), value: 18.7 },
        { label: l("65 años o más", "65+"), value: 12.9 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 55.8 },
        { label: l("Hombres", "Men"), value: 44.2 },
      ],
    },
    languages: [{ label: l("Español", "Spanish"), value: 96.3 }],
    pillars: [
      { title: l("Lifestyle", "Lifestyle") },
      { title: l("Humor", "Humor") },
      { title: l("Moda y beauty", "Fashion and beauty") },
      { title: l("Viajes y gastronomía", "Travel and food") },
    ],
    whyWork: [
      l(
        "Público adulto: el 80,8% de su audiencia tiene 35 años o más.",
        "Adult audience: 80.8% of her audience is 35 or older.",
      ),
      l(
        "Alcance en crecimiento: 1,5M de visualizaciones en 30 días, un 110,7% más que en el período anterior.",
        "Growing reach: 1.5M views in 30 days, up 110.7% on the previous period.",
      ),
      l(
        "Versatilidad: es actriz y trabaja varias temáticas, así que puede adaptarse a marcas de distintos rubros.",
        "Versatility: she is an actress who covers several topics, so she can adapt to brands in different industries.",
      ),
    ],
    skills: [],
  },
  // PENDIENTE (interno, no se publica): video destacado y vistas de TikTok, Facebook y YouTube.
  // Marcas de su media kit, para cuando exista un bloque de marcas: KFC, Holafly, Medifé,
  // Hollyland, Sweatcoin, Godoy Cruz, Mendoza Turismo, Cinemacenter.
  {
    slug: "kenta",
    section: "entertainment",
    photo: kentaImg,
    photoAlt: l("Kenta, creador de contenido", "Kenta, content creator"),
    name: "Kenta",
    handle: "@soykenta",
    location: l("Mendoza, Argentina", "Mendoza, Argentina"),
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [
      l("Entrevistas callejeras", "Street interviews"),
      l("Juegos y desafíos", "Games and challenges"),
      l("Viajes", "Travel"),
      l("Entretenimiento", "Entertainment"),
    ],
    intro: l(
      "Entrevistas, juegos y desafíos en la calle, con gente real. De Mendoza al mundo.",
      "Street interviews, games and challenges with real people. From Mendoza to the world.",
    ),
    bio: [
      l(
        "Ramiro, más conocido como Kenta, es un creador de contenido mendocino que recorre distintos países. Hace entrevistas callejeras, juegos y desafíos con personas reales, e integra a las marcas como parte del premio, del desafío o de la experiencia.",
        "Ramiro, better known as Kenta, is a content creator from Mendoza, Argentina, who travels to different countries. He films street interviews, games and challenges with real people, and makes brands part of the prize, the challenge or the experience.",
      ),
    ],
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/soykenta" },
      { platform: "Facebook", url: "https://www.facebook.com/share/1DNk2YPSxn/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@soy.kenta" },
      { platform: "YouTube", url: "https://www.youtube.com/@kentavlogss" },
    ],
    // Followers = Instagram 666K + Facebook 167K + TikTok 65.6K + YouTube 2.58K (may include
    // people following several accounts). Views: Instagram only, 30 days.
    keyStats: { followers: 901180, followersPrefix: "≈", monthlyViews: 27000000 },
    highlights: [
      {
        value: 666000,
        format: "compact",
        label: l("seguidores en Instagram", "Instagram followers"),
      },
      {
        value: 27000000,
        format: "compact",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 511000,
        format: "compact",
        label: l("interacciones en Instagram", "Instagram interactions"),
      },
      {
        value: 72,
        format: "percent",
        label: l("audiencia de 18 a 44 años", "audience aged 18–44"),
      },
    ],
    platformFollowers: [
      { platform: "Instagram", value: 666000 },
      { platform: "Facebook", value: 167000 },
      { platform: "TikTok", value: 65600 },
      { platform: "YouTube", value: 2580 },
    ],
    groups: [
      {
        title: l("Instagram", "Instagram"),
        period: l("Media kit · dic 2026", "Media kit · Dec 2026"),
        metrics: [
          { value: 666000, format: "compact", label: l("Seguidores", "Followers") },
          {
            value: 27000000,
            format: "compact",
            label: l("Visualizaciones · 30 días", "Views · 30 days"),
          },
          { value: 4300000, format: "compact", label: l("Espectadores", "Viewers") },
          { value: 511000, format: "compact", label: l("Interacciones", "Interactions") },
          {
            value: 36.9,
            format: "percent",
            label: l("Vistas de no seguidores", "Views from non-followers"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    age: {
      title: l("Rango etario", "Age range"),
      highlight: l(
        "El 72% de su audiencia tiene entre 18 y 44 años.",
        "72% of his audience is aged 18 to 44.",
      ),
      items: [
        { label: l("13–17 años", "13–17"), value: 8.2 },
        { label: l("18–24 años", "18–24"), value: 16.2 },
        { label: l("25–34 años", "25–34"), value: 30.5 },
        { label: l("35–44 años", "35–44"), value: 25.3 },
        { label: l("45–54 años", "45–54"), value: 13.4 },
        { label: l("55–64 años", "55–64"), value: 4.8 },
        { label: l("65 años o más", "65+"), value: 1.7 },
      ],
    },
    gender: {
      items: [
        { label: l("Hombres", "Men"), value: 50.6 },
        { label: l("Mujeres", "Women"), value: 49.4 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 55.6 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 6.7 },
      { flag: "🇪🇸", label: l("España", "Spain"), value: 5.4 },
      { flag: "🇻🇪", label: l("Venezuela", "Venezuela"), value: 4.9 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 4 },
    ],
    languages: [{ label: l("Español", "Spanish"), value: 89 }],
    pillars: [
      { title: l("Entrevistas callejeras", "Street interviews") },
      { title: l("Juegos y desafíos", "Games and challenges") },
      { title: l("Viajes", "Travel") },
      { title: l("Experiencias con marcas", "Brand experiences") },
    ],
    whyWork: [
      l(
        "Gran alcance mensual: 27M de visualizaciones y 4,3M de espectadores en Instagram en 30 días.",
        "Strong monthly reach: 27M views and 4.3M viewers on Instagram in 30 days.",
      ),
      l(
        "Comunidad activa: 511K interacciones en Instagram.",
        "Active community: 511K interactions on Instagram.",
      ),
      l(
        "Audiencia equilibrada: 50,6% hombres y 49,4% mujeres, con un 72% entre 18 y 44 años.",
        "Balanced audience: 50.6% men and 49.4% women, with 72% aged 18 to 44.",
      ),
    ],
    skills: [],
  },
  // PENDIENTE (interno, no se publica): principales países y seguidores de TikTok y Facebook.
  // Su TikTok es @fukstv_ (con guion bajo final): @fukstv en TikTok es de otra persona.
  {
    slug: "fukstv",
    section: "sports",
    photo: fuksImg,
    photoAlt: l(
      "FuksTV, periodista deportivo y creador de contenido",
      "FuksTV, sports journalist and content creator",
    ),
    name: "FuksTV",
    handle: "@fukstv",
    location: l("Buenos Aires, Argentina", "Buenos Aires, Argentina"),
    reportedDec2026: true,
    categories: [
      l("Fútbol", "Football"),
      l("Periodismo deportivo", "Sports journalism"),
      l("Entrevistas", "Interviews"),
      l("Reacciones", "Reactions"),
    ],
    intro: l(
      "La voz de los hinchas, en la puerta de la cancha. Entrevistas y reacciones del fútbol argentino.",
      "The voice of the fans, right outside the stadium. Interviews and reactions from Argentine football.",
    ),
    bio: [
      l(
        "FuksTV es un periodista deportivo de Buenos Aires. Entrevista a hinchas en la puerta de la cancha y a personalidades del fútbol argentino. Publica reels todos los días en Instagram y reacciones largas en YouTube después de los partidos.",
        "FuksTV is a sports journalist from Buenos Aires. He interviews fans outside stadiums and well-known figures in Argentine football. He posts reels every day on Instagram and longer reaction videos on YouTube after matches.",
      ),
    ],
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/fukstv/" },
      { platform: "YouTube", url: "https://www.youtube.com/@Fuks_Tv" },
      { platform: "TikTok", url: "https://www.tiktok.com/@fukstv_" },
      { platform: "Kick", url: "https://kick.com/fukstv" },
    ],
    videos: [
      {
        title: l(
          "Boca vs San Lorenzo, su reel más visto",
          "Boca vs San Lorenzo, his most-watched reel",
        ),
        platform: "Instagram",
        url: "https://www.instagram.com/reel/Ddhi61CsTe0/",
        embedUrl: "https://www.instagram.com/reel/Ddhi61CsTe0/embed",
        sourceUrl: "https://www.instagram.com/reel/Ddhi61CsTe0/",
      },
    ],
    // Followers = Instagram 22.8K + YouTube 2.39K, rounded down. Views = Instagram 18.4M +
    // TikTok 1.9M + YouTube 489K; Facebook's 4.0M is left out because Instagram's figure
    // already includes reels shared there.
    keyStats: {
      followers: 25000,
      followersPrefix: "+",
      monthlyViews: 20789000,
      viewsApprox: true,
    },
    highlights: [
      {
        value: 18400000,
        format: "compact",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 96,
        format: "percent",
        label: l(
          "de las vistas de Instagram, de no seguidores",
          "of Instagram views from non-followers",
        ),
      },
      {
        value: 3800000,
        format: "compact",
        label: l("reproducciones de su reel más visto", "plays on his most-watched reel"),
      },
      { value: 84, format: "percent", label: l("audiencia masculina", "male audience") },
    ],
    platformFollowers: [
      { platform: "Instagram", value: 22800 },
      { platform: "YouTube", value: 2390 },
    ],
    groups: [
      {
        title: l("Instagram", "Instagram"),
        metrics: [
          {
            value: 18400000,
            format: "compact",
            label: l("Visualizaciones", "Views"),
            note: l(
              "30 días al 4 nov 2026. Incluye reels compartidos en Facebook.",
              "30 days to Nov 4, 2026. Includes reels shared on Facebook.",
            ),
          },
          {
            value: 3400000,
            format: "compact",
            label: l("Cuentas alcanzadas", "Accounts reached"),
            note: l("30 días al 15 oct 2026", "30 days to Oct 15, 2026"),
          },
          {
            value: 509000,
            format: "compact",
            label: l("Interacciones", "Interactions"),
            note: l("30 días al 15 oct 2026", "30 days to Oct 15, 2026"),
          },
          {
            value: 96,
            format: "percent",
            label: l("Vistas de no seguidores", "Views from non-followers"),
            note: l("30 días al 15 oct 2026", "30 days to Oct 15, 2026"),
          },
          {
            value: 4900,
            format: "compact",
            prefix: "+",
            label: l("Seguidores nuevos", "New followers"),
            note: l("20 sep – 19 oct 2026", "Sep 20 – Oct 19, 2026"),
          },
        ],
      },
      {
        title: l("Reel más visto · Boca vs San Lorenzo", "Most-watched reel · Boca vs San Lorenzo"),
        period: l("20 sep 2026", "Sep 20, 2026"),
        metrics: [
          { value: 3800000, format: "compact", label: l("Reproducciones", "Plays") },
          { value: 76800, format: "compact", label: l("Me gusta", "Likes") },
          { value: 10900, format: "compact", label: l("Comentarios", "Comments") },
          { value: 26500, format: "compact", label: l("Compartidos", "Shares") },
        ],
      },
      {
        title: l("YouTube, TikTok y Facebook", "YouTube, TikTok & Facebook"),
        metrics: [
          {
            value: 489000,
            format: "compact",
            label: l("Vistas en YouTube", "YouTube views"),
            note: l("20 sep – 17 oct 2026 · 28 días", "Sep 20 – Oct 17, 2026 · 28 days"),
          },
          {
            value: 164000,
            format: "compact",
            label: l("Vistas de su video más visto en YouTube", "Views on his top YouTube video"),
            note: l("Al 20 oct 2026", "As of Oct 20, 2026"),
          },
          {
            value: 1900000,
            format: "compact",
            label: l("Vistas en TikTok", "TikTok views"),
            note: l(
              "Videos publicados del 20 sep al 17 oct 2026",
              "Videos posted Sep 20 – Oct 17, 2026",
            ),
          },
          {
            value: 4000000,
            format: "compact",
            label: l("Vistas en Facebook", "Facebook views"),
            note: l(
              "17 sep – 14 oct 2026. No se suman al total mensual.",
              "Sep 17 – Oct 14, 2026. Not added to the monthly total.",
            ),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l("Datos de seguidores de Instagram.", "Instagram follower data."),
    age: {
      title: l("Rango etario (Instagram)", "Age range (Instagram)"),
      highlight: l(
        "El 52% de su audiencia tiene entre 25 y 44 años.",
        "52% of his audience is aged 25 to 44.",
      ),
      items: [
        { label: l("18–24 años", "18–24"), value: 13.7 },
        { label: l("25–34 años", "25–34"), value: 26.2 },
        { label: l("35–44 años", "35–44"), value: 25.9 },
        { label: l("45–54 años", "45–54"), value: 16.9 },
        { label: l("55–64 años", "55–64"), value: 9.5 },
        { label: l("65 años o más", "65+"), value: 7.8 },
      ],
    },
    gender: {
      items: [
        { label: l("Hombres", "Men"), value: 84 },
        { label: l("Mujeres", "Women"), value: 16 },
      ],
    },
    pillars: [
      { title: l("Entrevistas a hinchas", "Fan interviews") },
      { title: l("Reacciones después de los partidos", "Post-match reactions") },
      { title: l("Personalidades del fútbol", "Football personalities") },
      { title: l("Streams", "Streams") },
    ],
    whyWork: [
      l(
        "Alcance que supera a su comunidad: 18,4M de visualizaciones en Instagram en 30 días, y el 96% de las vistas llega de no seguidores.",
        "Reach beyond his community: 18.4M Instagram views in 30 days, with 96% of views coming from non-followers.",
      ),
      l(
        "Contenido que se comparte: su reel más visto llegó a 3,8M de reproducciones y 26,5K compartidos.",
        "Content people share: his most-watched reel reached 3.8M plays and 26.5K shares.",
      ),
      l(
        "Público futbolero definido: 84% hombres, con un 52% entre 25 y 44 años.",
        "A clear football audience: 84% men, with 52% aged 25 to 44.",
      ),
    ],
    skills: [
      l("Reels patrocinados", "Sponsored reels"),
      l("Reels en colaboración", "Collab reels"),
      l("Historias con link", "Stories with link"),
      l("Integración en YouTube", "YouTube integrations"),
    ],
  },
  // PENDIENTE (interno, no se publica): audiencia (edad, género y países) y TikTok.
  // Su Instagram está en privado: no agregarlo.
  {
    slug: "max-asmr",
    section: "entertainment",
    photo: maxImg,
    photoAlt: l(
      "Max ASMR, youtuber y profesor de matemática",
      "Max ASMR, YouTuber and math teacher",
    ),
    name: "Max ASMR",
    handle: "@maxasmr7",
    location: l("Argentina", "Argentina"),
    reportedDec2026: true,
    categories: [
      l("ASMR", "ASMR"),
      l("Matemática", "Math"),
      l("Videojuegos", "Gaming"),
      l("Streaming", "Streaming"),
    ],
    intro: l(
      "ASMR rápido, videojuegos y matemática, con el estilo cercano de un profe argentino.",
      "Fast ASMR, gaming and math, with the friendly style of an Argentine teacher.",
    ),
    bio: [
      l(
        "Maxi es youtuber, streamer y profesor de matemática. En Max ASMR combina ASMR rápido con videojuegos, educación y momentos de la vida cotidiana. Creó el canal en 2020 y hoy tiene una comunidad de 123 mil suscriptores.",
        "Maxi is a YouTuber, streamer and math teacher. On Max ASMR he combines fast ASMR with gaming, education and everyday life. He created the channel in 2020 and now has a community of 123,000 subscribers.",
      ),
    ],
    socials: [{ platform: "YouTube", url: "https://www.youtube.com/@maxasmr7" }],
    videos: [
      {
        title: l(
          "ASMR explicándote MATEMÁTICAS | el profe max",
          "ASMR explicándote MATEMÁTICAS | el profe max",
        ),
        platform: "YouTube",
        url: "https://www.youtube.com/watch?v=N1-Y4fK1sQg",
        sourceUrl: "https://www.youtube.com/watch?v=N1-Y4fK1sQg",
      },
    ],
    // YouTube only; monthly views are the average the creator reported.
    keyStats: { followers: 123000, monthlyViews: 500000, viewsApprox: true },
    cardStats: [
      {
        value: 123000,
        format: "compact",
        label: l("Suscrip\u00adtores en YouTube", "YouTube subscribers"),
      },
      {
        value: 500000,
        format: "compact",
        prefix: "≈",
        label: l("Vistas por mes en YouTube", "YouTube views per month"),
      },
    ],
    highlights: [
      {
        value: 123000,
        format: "compact",
        label: l("suscriptores en YouTube", "YouTube subscribers"),
      },
      {
        value: 500000,
        format: "compact",
        prefix: "≈",
        label: l("visualizaciones por mes en YouTube", "YouTube views per month"),
      },
      {
        value: 23000000,
        format: "compact",
        label: l("visualizaciones totales del canal", "total channel views"),
      },
      {
        value: 939000,
        format: "compact",
        label: l("vistas de su video más visto", "views on his most-watched video"),
      },
    ],
    groups: [
      {
        title: l("YouTube", "YouTube"),
        period: l("Diciembre 2026", "December 2026"),
        metrics: [
          { value: 123000, format: "compact", label: l("Suscriptores", "Subscribers") },
          {
            value: 500000,
            format: "compact",
            prefix: "≈",
            label: l("Visualizaciones mensuales", "Monthly views"),
            note: l("Promedio", "Average"),
          },
          {
            value: 23000000,
            format: "compact",
            label: l("Visualizaciones totales del canal", "Total channel views"),
          },
          {
            value: 939000,
            format: "compact",
            label: l("Vistas del video más visto", "Views on the most-watched video"),
          },
          {
            value: 367000,
            format: "compact",
            label: l("Vistas del video destacado", "Views on the featured video"),
            note: l("ASMR matemático, al 21 dic 2026", "Math ASMR, as of Dec 21, 2026"),
          },
        ],
      },
    ],
    pillars: [
      { title: l("ASMR rápido", "Fast ASMR") },
      { title: l("ASMR matemático", "Math ASMR") },
      { title: l("Videojuegos", "Gaming") },
      { title: l("Vida cotidiana", "Everyday life") },
    ],
    whyWork: [
      l(
        "Comunidad consolidada: 123K suscriptores y 23M de visualizaciones totales en YouTube.",
        "Established community: 123K subscribers and 23M total views on YouTube.",
      ),
      l(
        "Un perfil distinto: es profesor de matemática, y sus videos de ASMR matemático están entre los más vistos del canal.",
        "A distinctive profile: he is a math teacher, and his math ASMR videos are among the most watched on the channel.",
      ),
      l(
        "Integración natural: puede sumar a la marca con menciones, uso del producto, reseñas, unboxings y presencia en vivo.",
        "Natural integration: he can feature brands through mentions, product use, reviews, unboxings and live streams.",
      ),
    ],
    skills: [
      l("Integración en videos", "Video integrations"),
      l("Reseñas y unboxings", "Reviews and unboxings"),
      l("Contenido corto", "Short-form content"),
      l("Presencia en streams", "Live stream presence"),
    ],
  },
  {
    slug: "lucho-x-argentina",
    section: "travel",
    photo: luchoImg,
    photoAlt: l(
      "Lucho x Argentina, creador de contenido de viajes",
      "Lucho x Argentina, travel content creator",
    ),
    name: "Lucho x Argentina",
    handle: "@luchoxargentina",
    location: l("Argentina", "Argentina"),
    reportedDec2026: true,
    categories: [
      l("Viajes", "Travel"),
      l("Turismo", "Tourism"),
      l("Escapadas", "Getaways"),
      l("Cultura argentina", "Argentine culture"),
    ],
    intro: l(
      "Viajes, escapadas y tradiciones para descubrir la Argentina real.",
      "Trips, getaways and traditions to discover the real Argentina.",
    ),
    bio: [
      l(
        "Lucho Couso es creador de contenido de viajes. Recorre la Argentina para mostrar paisajes, escapadas de fin de semana, tradiciones y la cultura de cada pueblo, con videos cortos en Instagram y TikTok y recorridos más largos en YouTube.",
        "Lucho Couso is a travel content creator. He travels around Argentina to show landscapes, weekend getaways, traditions and the culture of each town, with short videos on Instagram and TikTok and longer trips on YouTube.",
      ),
    ],
    // TikTok is @luchoporargentina ("por"); @luchoxargentina there is not his account.
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/luchoxargentina/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@luchoporargentina" },
      { platform: "YouTube", url: "https://www.youtube.com/@luchoxargentina" },
    ],
    videos: [
      {
        title: l(
          "Caminé 57 KM a LUJÁN por una PROMESA | Mi PEREGRINACIÓN",
          "Caminé 57 KM a LUJÁN por una PROMESA | Mi PEREGRINACIÓN",
        ),
        platform: "YouTube",
        url: "https://www.youtube.com/watch?v=NmgbnlfHfVI",
        sourceUrl: "https://www.youtube.com/watch?v=NmgbnlfHfVI",
      },
    ],
    // Followers = Instagram 95,165 + TikTok 17,099 + YouTube 1.15K. Views = Instagram 162,102
    // (30 days) + TikTok 63.5K + YouTube 10.3K (28 days).
    keyStats: {
      followers: 113414,
      followersPrefix: "≈",
      monthlyViews: 235902,
      viewsApprox: true,
    },
    highlights: [
      { value: 95165, label: l("seguidores en Instagram", "Instagram followers") },
      {
        value: 162102,
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 63500,
        format: "compact",
        label: l("visualizaciones en TikTok · 28 días", "TikTok views · 28 days"),
      },
      {
        value: 95.7,
        format: "percent",
        label: l(
          "de su audiencia de Instagram, en Argentina",
          "of his Instagram audience in Argentina",
        ),
      },
    ],
    platformFollowers: [
      { platform: "Instagram", value: 95165 },
      { platform: "TikTok", value: 17099 },
      { platform: "YouTube", value: 1150 },
    ],
    groups: [
      {
        title: l("Instagram", "Instagram"),
        period: l("11 nov – 10 dic 2026 · 30 días", "Nov 11 – Dec 10, 2026 · 30 days"),
        metrics: [
          { value: 162102, label: l("Visualizaciones", "Views") },
          { value: 68288, label: l("Espectadores", "Viewers") },
          { value: 94800, format: "compact", label: l("Vistas de Reels", "Reels views") },
          { value: 48800, format: "compact", label: l("Vistas de publicaciones", "Post views") },
          { value: 16800, format: "compact", label: l("Vistas de Historias", "Stories views") },
          {
            value: 5600,
            format: "compact",
            prefix: "≈",
            label: l("Interacciones", "Interactions"),
          },
          { value: 2848, label: l("Visitas al perfil", "Profile visits") },
        ],
      },
      {
        title: l("TikTok", "TikTok"),
        period: l("14 nov – 11 dic 2026 · 28 días", "Nov 14 – Dec 11, 2026 · 28 days"),
        metrics: [
          { value: 63500, format: "compact", label: l("Visualizaciones", "Views") },
          { value: 46400, format: "compact", label: l("Espectadores", "Viewers") },
          { value: 36600, format: "compact", label: l("Espectadores nuevos", "New viewers") },
          { value: 1600, format: "compact", label: l("Me gusta", "Likes") },
          { value: 365, label: l("Compartidos", "Shares") },
          { value: 78, label: l("Comentarios", "Comments") },
        ],
      },
      {
        title: l("YouTube", "YouTube"),
        period: l("14 nov – 11 dic 2026 · 28 días", "Nov 14 – Dec 11, 2026 · 28 days"),
        metrics: [
          { value: 10300, format: "compact", label: l("Vistas", "Views") },
          { value: 346, label: l("Horas de reproducción", "Watch hours") },
          {
            value: 31000,
            format: "compact",
            label: l("Vistas del video destacado", "Views on the featured video"),
            note: l("Total al 21 dic 2026", "Total as of Dec 21, 2026"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l("Datos de seguidores de Instagram.", "Instagram follower data."),
    age: {
      title: l("Rango etario (Instagram)", "Age range (Instagram)"),
      highlight: l(
        "El 87,6% de sus seguidores tiene 35 años o más.",
        "87.6% of his followers are 35 or older.",
      ),
      items: [
        { label: l("13–17 años", "13–17"), value: 0.3 },
        { label: l("18–24 años", "18–24"), value: 1.2 },
        { label: l("25–34 años", "25–34"), value: 11 },
        { label: l("35–44 años", "35–44"), value: 24.9 },
        { label: l("45–54 años", "45–54"), value: 30.4 },
        { label: l("55–64 años", "55–64"), value: 21.3 },
        { label: l("65 años o más", "65+"), value: 11 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 71.6 },
        { label: l("Hombres", "Men"), value: 28.4 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 95.7 },
      { flag: "🇧🇷", label: l("Brasil", "Brazil"), value: 0.7 },
      { flag: "🇵🇾", label: l("Paraguay", "Paraguay"), value: 0.6 },
      { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 0.6 },
      { flag: "🇪🇸", label: l("España", "Spain"), value: 0.5 },
    ],
    languages: [{ label: l("Español", "Spanish"), value: 99.1 }],
    extraAudiences: [
      {
        title: l("TikTok · espectadores", "TikTok · viewers"),
        note: l("Datos de espectadores de TikTok.", "TikTok viewer data."),
        age: [
          { label: l("18–24 años", "18–24"), value: 23.1 },
          { label: l("25–34 años", "25–34"), value: 37.7 },
          { label: l("35–44 años", "35–44"), value: 20.2 },
          { label: l("45–54 años", "45–54"), value: 12.4 },
          { label: l("55 años o más", "55+"), value: 6.6 },
        ],
        countries: [
          { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 86.4 },
          { flag: "🇵🇾", label: l("Paraguay", "Paraguay"), value: 2.8 },
          { flag: "🇲🇽", label: l("México", "Mexico"), value: 1.7 },
          { flag: "🇧🇷", label: l("Brasil", "Brazil"), value: 1.7 },
          { flag: "🇺🇸", label: l("Estados Unidos", "United States"), value: 1.6 },
        ],
      },
    ],
    pillars: [
      { title: l("Escapadas de fin de semana", "Weekend getaways") },
      { title: l("Pueblos y tradiciones", "Towns and traditions") },
      { title: l("Destinos argentinos", "Argentine destinations") },
      { title: l("Historia y cultura", "History and culture") },
    ],
    whyWork: [
      l(
        "Público argentino: el 95,7% de su audiencia en Instagram está en Argentina, ideal para destinos, alojamientos y marcas locales.",
        "Argentine audience: 95.7% of his Instagram audience is in Argentina, ideal for destinations, accommodation and local brands.",
      ),
      l(
        "Audiencia adulta: el 87,6% de sus seguidores de Instagram tiene 35 años o más.",
        "Adult audience: 87.6% of his Instagram followers are 35 or older.",
      ),
      l(
        "También llega a los más jóvenes: el 60,8% de sus espectadores en TikTok tiene entre 18 y 34 años.",
        "He reaches younger people too: 60.8% of his TikTok viewers are aged 18 to 34.",
      ),
    ],
    skills: [],
  },
  // PENDIENTE (interno, no se publica): vistas y audiencia de TikTok.
  // El usuario cambia en cada red: @TomiFirpo (YouTube), @tomasfirpo_ (Instagram), @tomifirpoo (TikTok).
  {
    slug: "tomi-firpo",
    section: "humor",
    alsoIn: ["entertainment"],
    photo: tomiImg,
    photoAlt: l(
      "Tomi Firpo, creador de contenido de humor y retos",
      "Tomi Firpo, comedy and challenge content creator",
    ),
    name: "Tomi Firpo",
    handle: "@TomiFirpo",
    location: l("Argentina", "Argentina"),
    reportedDec2026: true,
    categories: [
      l("Humor", "Comedy"),
      l("Retos", "Challenges"),
      l("Entretenimiento", "Entertainment"),
      l("Formato corto", "Short-form"),
    ],
    intro: l(
      "Retos, experimentos y humor en formato corto para más de un millón de suscriptores.",
      "Challenges, experiments and comedy in short-form video for over a million subscribers.",
    ),
    bio: [
      l(
        "Tomi Firpo es un creador de contenido argentino con más de un millón de suscriptores en YouTube. Hace videos cortos con retos, experimentos, pruebas de juguetes, renovaciones de piletas y sketches de humor.",
        "Tomi Firpo is an Argentine content creator with over a million YouTube subscribers. He makes short videos featuring challenges, experiments, toy tests, pool renovations and comedy sketches.",
      ),
    ],
    socials: [
      { platform: "YouTube", url: "https://www.youtube.com/@TomiFirpo" },
      { platform: "Instagram", url: "https://www.instagram.com/tomasfirpo_/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@tomifirpoo" },
    ],
    videos: [
      {
        title: l("Vacío la pileta podrida de mi casa", "Vacío la pileta podrida de mi casa"),
        platform: "YouTube",
        url: "https://www.youtube.com/shorts/vJ7eiBFMXwc",
        embedUrl: "https://www.youtube-nocookie.com/embed/vJ7eiBFMXwc",
        sourceUrl: "https://www.youtube.com/shorts/vJ7eiBFMXwc",
      },
    ],
    // Followers = YouTube 1.09M + Instagram 114,519 + TikTok 52.7K. Views = YouTube 4.3M
    // (28 days) + Instagram 117,484 (30 days); TikTok views were not reported.
    keyStats: {
      followers: 1257219,
      followersPrefix: "≈",
      monthlyViews: 4417484,
      viewsApprox: true,
    },
    cardStats: [
      { value: 1257219, format: "compact2", prefix: "≈", label: l("Seguidores", "Followers") },
      {
        value: 4417484,
        format: "compact",
        prefix: "≈",
        label: l("Vistas por mes", "Views per month"),
      },
    ],
    highlights: [
      {
        value: 1090000,
        format: "compact2",
        label: l("suscriptores en YouTube", "YouTube subscribers"),
      },
      {
        value: 4300000,
        format: "compact",
        label: l("vistas en YouTube · 28 días", "YouTube views · 28 days"),
      },
      {
        value: 68000,
        format: "compact",
        prefix: "+",
        label: l("suscriptores nuevos · 28 días", "new subscribers · 28 days"),
      },
      {
        value: 80.7,
        format: "percent",
        label: l("se quedó a mirar sus Shorts", "stayed to watch his Shorts"),
      },
    ],
    platformFollowers: [
      { platform: "YouTube", value: 1090000 },
      { platform: "Instagram", value: 114519 },
      { platform: "TikTok", value: 52700 },
    ],
    groups: [
      {
        title: l("YouTube", "YouTube"),
        period: l("13 nov – 10 dic 2026 · 28 días", "Nov 13 – Dec 10, 2026 · 28 days"),
        metrics: [
          { value: 4300000, format: "compact", label: l("Vistas", "Views") },
          { value: 1800000, format: "compact", label: l("Público mensual", "Monthly audience") },
          {
            value: 68000,
            format: "compact",
            prefix: "+",
            label: l("Suscriptores nuevos", "New subscribers"),
          },
          { value: 20300, format: "compact", label: l("Horas de reproducción", "Watch hours") },
          {
            value: 80.7,
            format: "percent",
            label: l("Se quedaron para mirar (Shorts)", "Stayed to watch (Shorts)"),
          },
          {
            value: 38000000,
            format: "compact",
            label: l("Vistas del video destacado", "Views on the featured video"),
            note: l("Total al 21 dic 2026", "Total as of Dec 21, 2026"),
          },
        ],
      },
      {
        title: l("Instagram", "Instagram"),
        period: l("11 nov – 10 dic 2026 · 30 días", "Nov 11 – Dec 10, 2026 · 30 days"),
        metrics: [
          { value: 117484, label: l("Reproducciones", "Plays") },
          { value: 52812, label: l("Espectadores", "Viewers") },
          { value: 84000, format: "compact", label: l("Vistas de Reels", "Reels views") },
          { value: 25000, format: "compact", label: l("Vistas de Historias", "Stories views") },
          { value: 8200, format: "compact", label: l("Vistas de publicaciones", "Post views") },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l("Datos de vistas de YouTube.", "YouTube view data."),
    age: {
      title: l("Rango etario (YouTube)", "Age range (YouTube)"),
      items: [
        { label: l("13–17 años", "13–17"), value: 4.2 },
        { label: l("18–24 años", "18–24"), value: 8.8 },
        { label: l("25–34 años", "25–34"), value: 40.8 },
        { label: l("35–44 años", "35–44"), value: 27.8 },
        { label: l("45–54 años", "45–54"), value: 10.3 },
        { label: l("55–64 años", "55–64"), value: 4.9 },
        { label: l("65 años o más", "65+"), value: 3.1 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 62.9 },
        { label: l("Hombres", "Men"), value: 37 },
      ],
    },
    countries: [
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 30.4 },
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 21.1 },
      { flag: "🇺🇸", label: l("Estados Unidos", "United States"), value: 4.9 },
    ],
    extraAudiences: [
      {
        title: l("Instagram · seguidores", "Instagram · followers"),
        note: l("Datos de seguidores de Instagram.", "Instagram follower data."),
        age: [
          { label: l("13–17 años", "13–17"), value: 10.7 },
          { label: l("18–24 años", "18–24"), value: 38.3 },
          { label: l("25–34 años", "25–34"), value: 29.5 },
          { label: l("35–44 años", "35–44"), value: 10.4 },
          { label: l("45–54 años", "45–54"), value: 6 },
          { label: l("55–64 años", "55–64"), value: 2.8 },
          { label: l("65 años o más", "65+"), value: 2.3 },
        ],
        gender: [
          { label: l("Hombres", "Men"), value: 63.1 },
          { label: l("Mujeres", "Women"), value: 36.9 },
        ],
        countries: [
          { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 74.2 },
          { flag: "🇲🇽", label: l("México", "Mexico"), value: 4.9 },
          { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 2.8 },
          { flag: "🇨🇱", label: l("Chile", "Chile"), value: 2.5 },
          { flag: "🇪🇸", label: l("España", "Spain"), value: 2 },
        ],
      },
    ],
    // Reported for Instagram only, while the main audience above is YouTube's.
    languages: [{ label: l("Español (Instagram)", "Spanish (Instagram)"), value: 97.6 }],
    pillars: [
      { title: l("Retos y experimentos", "Challenges and experiments") },
      { title: l("Pruebas de juguetes", "Toy tests") },
      { title: l("Renovación de piletas", "Pool renovations") },
      { title: l("Sketches de humor", "Comedy sketches") },
    ],
    whyWork: [
      l(
        "Comunidad grande y en crecimiento: 1,09M de suscriptores en YouTube y 68K nuevos en 28 días.",
        "A large, growing community: 1.09M YouTube subscribers, with 68K new ones in 28 days.",
      ),
      l(
        "Contenido que retiene: el 80,7% de los usuarios se quedó a mirar sus Shorts.",
        "Content that holds attention: 80.7% of users stayed to watch his Shorts.",
      ),
      l(
        "Alcance en Latinoamérica: México reúne el 30,4% de sus vistas en YouTube y Argentina el 21,1%.",
        "Reach across Latin America: Mexico accounts for 30.4% of his YouTube views and Argentina for 21.1%.",
      ),
    ],
    skills: [],
  },
  // PENDIENTE (interno, no se publica): video destacado; espectadores, interacciones y vistas por
  // formato de Instagram; vistas y audiencia de TikTok.
  // Su TikTok es @ilay.ventura (con punto): @ilayventura en TikTok no es su cuenta.
  {
    slug: "ilay-ventura",
    section: "humor",
    alsoIn: ["beauty"],
    photo: ilayImg,
    photoAlt: l(
      "Ilay Ventura, comediante y creadora de contenido",
      "Ilay Ventura, comedian and content creator",
    ),
    name: "Ilay Ventura",
    handle: "@ilayventura",
    location: l("Buenos Aires, Argentina", "Buenos Aires, Argentina"),
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [
      l("Humor", "Comedy"),
      l("Moda", "Fashion"),
      l("Lifestyle", "Lifestyle"),
      l("Salud mental", "Mental health"),
    ],
    intro: l(
      "Humor, moda y personajes para una comunidad de más de un millón de seguidores.",
      "Comedy, fashion and characters for a community of over a million followers.",
    ),
    bio: [
      l(
        "Ilay Ventura es comediante y creadora de contenido de Buenos Aires. Hace videos de humor, personajes y outfits, y le da visibilidad a la salud mental. También es la fundadora de Inédita, su marca de ropa intervenida con piezas únicas.",
        "Ilay Ventura is a comedian and content creator from Buenos Aires. She makes comedy videos, characters and outfit content, and raises awareness of mental health. She is also the founder of Inédita, her brand of one-of-a-kind reworked clothing.",
      ),
    ],
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/ilayventura/" },
      { platform: "TikTok", url: "https://www.tiktok.com/@ilay.ventura" },
    ],
    // Followers = Instagram 924,034 + TikTok 431.3K. Views: Instagram only, 30 days.
    keyStats: { followers: 1355334, followersPrefix: "≈", monthlyViews: 12482826 },
    cardStats: [
      { value: 1355334, format: "compact2", prefix: "≈", label: l("Seguidores", "Followers") },
      { value: 12482826, format: "compact", label: l("Vistas por mes", "Views per month") },
    ],
    highlights: [
      { value: 924034, label: l("seguidores en Instagram", "Instagram followers") },
      {
        value: 431300,
        format: "compact",
        label: l("seguidores en TikTok", "TikTok followers"),
      },
      {
        value: 12482826,
        format: "compact",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      { value: 83.8, format: "percent", label: l("audiencia femenina", "female audience") },
    ],
    platformFollowers: [
      { platform: "Instagram", value: 924034 },
      { platform: "TikTok", value: 431300 },
    ],
    groups: [
      {
        title: l("Instagram", "Instagram"),
        period: l("18 nov – 17 dic 2026 · 30 días", "Nov 18 – Dec 17, 2026 · 30 days"),
        metrics: [
          { value: 12482826, label: l("Visualizaciones", "Views") },
          { value: 924034, label: l("Seguidores", "Followers") },
        ],
      },
      {
        title: l("TikTok", "TikTok"),
        period: l("Al 21 dic 2026", "As of Dec 21, 2026"),
        metrics: [
          { value: 431300, format: "compact", label: l("Seguidores", "Followers") },
          { value: 16900000, format: "compact", label: l("Me gusta acumulados", "Total likes") },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l("Datos de seguidores de Instagram.", "Instagram follower data."),
    age: {
      title: l("Rango etario", "Age range"),
      highlight: l(
        "El 67,6% de su audiencia tiene entre 25 y 44 años.",
        "67.6% of her audience is aged 25 to 44.",
      ),
      items: [
        { label: l("13–17 años", "13–17"), value: 2.4 },
        { label: l("18–24 años", "18–24"), value: 20.1 },
        { label: l("25–34 años", "25–34"), value: 42.8 },
        { label: l("35–44 años", "35–44"), value: 24.8 },
        { label: l("45–54 años", "45–54"), value: 7.2 },
        { label: l("55–64 años", "55–64"), value: 1.7 },
        { label: l("65 años o más", "65+"), value: 0.9 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 83.8 },
        { label: l("Hombres", "Men"), value: 16.2 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 51 },
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 13.6 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 8.3 },
      { flag: "🇪🇸", label: l("España", "Spain"), value: 3.9 },
      { flag: "🇨🇴", label: l("Colombia", "Colombia"), value: 3.7 },
    ],
    languages: [{ label: l("Español", "Spanish"), value: 97.5 }],
    pillars: [
      { title: l("Humor y personajes", "Comedy and characters") },
      { title: l("Moda y outfits", "Fashion and outfits") },
      { title: l("Vida cotidiana", "Everyday life") },
      { title: l("Salud mental", "Mental health") },
    ],
    whyWork: [
      l(
        "Gran alcance mensual: 12,5M de visualizaciones en Instagram en 30 días.",
        "Strong monthly reach: 12.5M Instagram views in 30 days.",
      ),
      l(
        "Audiencia femenina: el 83,8% de sus seguidores de Instagram son mujeres.",
        "Female audience: 83.8% of her Instagram followers are women.",
      ),
      l(
        "Público adulto: el 67,6% tiene entre 25 y 44 años.",
        "An adult audience: 67.6% are aged 25 to 44.",
      ),
    ],
    skills: [],
  },
  // PENDIENTE (interno, no se publica): video destacado y desglose completo de edades y países.
  {
    slug: "clementino-gimenez",
    section: "sports",
    photo: clementinoImg,
    photoAlt: l(
      "Clementino Giménez, jugador de rugby y creador de contenido",
      "Clementino Giménez, rugby player and content creator",
    ),
    name: "Clementino Giménez",
    handle: "@clemen_gz",
    location: l(
      "Buenos Aires y Santa Rosa, La Pampa, Argentina",
      "Buenos Aires and Santa Rosa, La Pampa, Argentina",
    ),
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [
      l("Rugby", "Rugby"),
      l("Deporte", "Sports"),
      l("Lifestyle", "Lifestyle"),
      l("Modelaje", "Modeling"),
      l("UGC", "UGC"),
    ],
    intro: l(
      "Deporte, estilo y una manera auténtica de crear.",
      "Sport, style and an authentic way of creating.",
    ),
    bio: [
      l(
        "Clementino Giménez es jugador de rugby, creador de contenido y estudiante de Marketing Digital. En TikTok e Instagram comparte rugby, entrenamiento, humor y vida cotidiana. También trabaja como modelo comercial y produce contenido UGC para marcas.",
        "Clementino Giménez is a rugby player, content creator and Digital Marketing student. On TikTok and Instagram he shares rugby, training, humor and everyday life. He also works as a commercial model and produces UGC for brands.",
      ),
    ],
    socials: [
      { platform: "TikTok", url: "https://www.tiktok.com/@clemen_gz" },
      { platform: "Instagram", url: "https://www.instagram.com/clemen_gz/" },
    ],
    // Followers = TikTok 11.3K + Instagram 5,398 (Dec 21, 2026). Views: Instagram only, 30 days;
    // TikTok's 1.5M covers 12 months, so it is never added to the monthly figure.
    keyStats: {
      followers: 16698,
      followersPrefix: "+",
      monthlyViews: 818600,
      viewsApprox: true,
    },
    // Both figures rounded down.
    cardStats: [
      { value: 16000, format: "compact", prefix: "+", label: l("Seguidores", "Followers") },
      {
        value: 818000,
        format: "compact",
        prefix: "≈",
        label: l("Vistas por mes", "Views per month"),
      },
    ],
    highlights: [
      {
        value: 818600,
        format: "compact",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 1500000,
        format: "compact",
        label: l("visualizaciones en TikTok · 12 meses", "TikTok views · 12 months"),
      },
      {
        value: 78.2,
        format: "percent",
        label: l(
          "de sus seguidores de Instagram tiene de 18 a 34 años",
          "of his Instagram followers are aged 18–34",
        ),
      },
    ],
    platformFollowers: [
      { platform: "TikTok", value: 11300 },
      { platform: "Instagram", value: 5398 },
    ],
    groups: [
      {
        title: l("Instagram", "Instagram"),
        period: l("Media kit · 9 dic 2026", "Media kit · Dec 9, 2026"),
        metrics: [
          {
            value: 818600,
            format: "compact",
            label: l("Visualizaciones", "Views"),
            note: l("30 días al 9 dic 2026", "30 days to Dec 9, 2026"),
          },
          {
            value: 36500,
            format: "compact",
            prefix: "≈",
            label: l("Interacciones", "Interactions"),
            note: l("5 nov – 4 dic 2026", "Nov 5 – Dec 4, 2026"),
          },
          {
            value: 633,
            prefix: "+",
            label: l("Seguidores nuevos", "New followers"),
            note: l("5 nov – 4 dic 2026", "Nov 5 – Dec 4, 2026"),
          },
        ],
      },
      {
        title: l("TikTok", "TikTok"),
        period: l("Media kit · 9 dic 2026", "Media kit · Dec 9, 2026"),
        metrics: [
          {
            value: 1500000,
            format: "compact",
            label: l("Visualizaciones · 12 meses", "Views · 12 months"),
            note: l("30 nov 2025 – 30 nov 2026", "Nov 30, 2025 – Nov 30, 2026"),
          },
          {
            value: 191000,
            format: "compact",
            label: l("Interacciones · 12 meses", "Interactions · 12 months"),
            note: l("30 nov 2025 – 30 nov 2026", "Nov 30, 2025 – Nov 30, 2026"),
          },
          {
            value: 119700,
            format: "compact",
            label: l("Visualizaciones de la última semana", "Views in the last week"),
            note: l("28 nov – 4 dic 2026 · 7 días", "Nov 28 – Dec 4, 2026 · 7 days"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l("Datos de seguidores de Instagram.", "Instagram follower data."),
    age: {
      title: l("Rango etario", "Age range"),
      items: [{ label: l("18–34 años", "18–34"), value: 78.2 }],
    },
    gender: {
      items: [
        { label: l("Hombres", "Men"), value: 58.3 },
        { label: l("Mujeres", "Women"), value: 41.7 },
      ],
    },
    countries: [{ flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 74 }],
    extraAudiences: [
      {
        title: l("TikTok · audiencia que interactuó", "TikTok · engaged audience"),
        note: l(
          "Datos de las personas que interactuaron con su contenido.",
          "Data on people who interacted with his content.",
        ),
        age: [{ label: l("18–34 años", "18–34"), value: 90.2 }],
        gender: [
          { label: l("Mujeres", "Women"), value: 59.8 },
          { label: l("Hombres", "Men"), value: 40.2 },
        ],
        countries: [{ flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 70.3 }],
      },
    ],
    pillars: [
      { title: l("Rugby y entrenamiento", "Rugby and training") },
      { title: l("Lifestyle", "Lifestyle") },
      { title: l("Humor", "Humor") },
      { title: l("Moda", "Fashion") },
    ],
    whyWork: [
      l(
        "Alcance muy superior a su comunidad: 818,6K visualizaciones en Instagram en 30 días.",
        "Reach well beyond his community: 818.6K Instagram views in 30 days.",
      ),
      l(
        "Público joven: el 78,2% de sus seguidores de Instagram tiene entre 18 y 34 años.",
        "Young audience: 78.2% of his Instagram followers are aged 18 to 34.",
      ),
      l(
        "Perfil versátil: combina deporte, contenido UGC y modelaje comercial.",
        "Versatile profile: he combines sport, UGC and commercial modeling.",
      ),
    ],
    skills: [
      l("UGC para marcas", "UGC for brands"),
      l("Reels, TikToks e historias", "Reels, TikToks and stories"),
      l("Modelaje comercial", "Commercial modeling"),
      l("Embajador de marca", "Brand ambassador"),
    ],
  },
  // PENDIENTE (interno, no se publica): más etiquetas y pilares de contenido;
  // seguidores de Kick y X; porcentajes de Chile, España y Paraguay.
  // Kick es chiaramancuso_ok (guion bajo). YouTube: la URL del documento daba 404; esta es la de su canal.
  // TikTok es @chiaramancusoo (doble "o").
  {
    slug: "chiara-mancuso",
    section: "lifestyle",
    photo: chiaraImg,
    photoAlt: l("Chiara Mancuso, creadora de contenido", "Chiara Mancuso, content creator"),
    photoTop: true,
    name: "Chiara Mancuso",
    handle: "@chiarimancuso",
    location: l("Argentina", "Argentina"),
    reportedDec2026: true,
    categories: [l("Lifestyle", "Lifestyle")],
    intro: l(
      "Una comunidad de casi 1,5 millones de personas que la sigue todos los días.",
      "A community of nearly 1.5 million people who follow her every day.",
    ),
    bio: [
      l(
        "Chiara Mancuso es creadora de contenido argentina. Tiene una comunidad de casi 800 mil seguidores en Instagram y 678 mil en TikTok, y también hace streams en Kick.",
        "Chiara Mancuso is an Argentine content creator. She has a community of nearly 800,000 followers on Instagram and 678,000 on TikTok, and she also streams on Kick.",
      ),
    ],
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/chiarimancuso" },
      { platform: "TikTok", url: "https://www.tiktok.com/@chiaramancusoo" },
      { platform: "YouTube", url: "https://www.youtube.com/@chiarimancuso" },
      { platform: "Kick", url: "https://kick.com/chiaramancuso_ok" },
      { platform: "X", url: "https://x.com/mancusochiaraok" },
    ],
    videos: [
      {
        title: l("Me fui a Punta Cana | Vlog #4", "Me fui a Punta Cana | Vlog #4"),
        platform: "YouTube",
        url: "https://youtu.be/TWRt4bV2L7U",
        sourceUrl: "https://youtu.be/TWRt4bV2L7U",
      },
    ],
    // Followers = Instagram 794K + TikTok 678K + YouTube 2,763. Views = Instagram 15,591,277
    // (30 days) + TikTok 1.7M + YouTube 21.7K (28 days). Panels read on Dec 25, 2026.
    keyStats: {
      followers: 1474763,
      followersPrefix: "≈",
      monthlyViews: 17312977,
      viewsApprox: true,
    },
    cardStats: [
      { value: 1474763, format: "compact2", prefix: "≈", label: l("Seguidores", "Followers") },
      {
        value: 17312977,
        format: "compact",
        prefix: "≈",
        label: l("Vistas por mes", "Views per month"),
      },
    ],
    highlights: [
      {
        value: 794000,
        format: "compact",
        label: l("seguidores en Instagram", "Instagram followers"),
      },
      { value: 678000, format: "compact", label: l("seguidores en TikTok", "TikTok followers") },
      {
        value: 15591277,
        format: "compact",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 12200000,
        format: "compact",
        prefix: "≈",
        label: l("reproducciones en historias · 30 días", "story plays · 30 days"),
      },
    ],
    platformFollowers: [
      { platform: "Instagram", value: 794000 },
      { platform: "TikTok", value: 678000 },
      { platform: "YouTube", value: 2763 },
    ],
    groups: [
      {
        title: l("Instagram", "Instagram"),
        period: l("Últimos 30 días · al 25 dic 2026", "Last 30 days · as of Dec 25, 2026"),
        metrics: [
          { value: 15591277, label: l("Visualizaciones", "Views") },
          { value: 1210899, label: l("Espectadores", "Viewers") },
          {
            value: 12200000,
            format: "compact",
            prefix: "≈",
            label: l("Reproducciones en historias", "Story plays"),
            note: l("78,3% del total", "78.3% of the total"),
          },
          {
            value: 3400000,
            format: "compact",
            prefix: "≈",
            label: l("Reproducciones en reels", "Reel plays"),
            note: l("21,8% del total", "21.8% of the total"),
          },
          { value: 228337, label: l("Interacciones", "Interactions") },
          { value: 105112, label: l("Cuentas que interactuaron", "Accounts engaged") },
          { value: 90142, label: l("Visitas al perfil", "Profile visits") },
          { value: 564000, format: "compact", label: l("Reel más visto", "Most-viewed reel") },
        ],
      },
      {
        title: l("TikTok", "TikTok"),
        period: l("Al 25 dic 2026", "As of Dec 25, 2026"),
        metrics: [
          {
            value: 1700000,
            format: "compact",
            label: l("Visualizaciones · 28 días", "Views · 28 days"),
          },
          {
            value: 105900000,
            format: "compact",
            label: l("Visualizaciones · 365 días", "Views · 365 days"),
          },
        ],
      },
      {
        title: l("YouTube", "YouTube"),
        period: l("Últimos 28 días · al 25 dic 2026", "Last 28 days · as of Dec 25, 2026"),
        metrics: [
          { value: 21700, format: "compact", label: l("Vistas", "Views") },
          { value: 202, label: l("Horas de reproducción", "Watch hours") },
          {
            value: 77000,
            format: "compact",
            label: l("Vistas del video destacado", "Views on the featured video"),
            note: l("Total al 28 dic 2026", "Total as of Dec 28, 2026"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l("Datos de seguidores de Instagram.", "Instagram follower data."),
    age: {
      title: l("Rango etario", "Age range"),
      highlight: l(
        "El 70% de su audiencia tiene entre 25 y 44 años.",
        "70% of her audience is aged 25 to 44.",
      ),
      items: [
        { label: l("13–17 años", "13–17"), value: 1.6 },
        { label: l("18–24 años", "18–24"), value: 13.9 },
        { label: l("25–34 años", "25–34"), value: 45 },
        { label: l("35–44 años", "35–44"), value: 25 },
        { label: l("45–54 años", "45–54"), value: 9.6 },
        { label: l("55 años o más", "55+"), value: 4.9 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 67 },
        { label: l("Hombres", "Men"), value: 22 },
        { label: l("Sin especificar", "Not specified"), value: 11 },
      ],
    },
    countries: [
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 91 },
      { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 4 },
    ],
    geo: {
      title: l("Dónde está su audiencia", "Where her audience is"),
      text: l(
        "También la siguen desde Chile, España y Paraguay. Sus principales ciudades son Buenos Aires, Córdoba, Rosario, Montevideo y Mar del Plata.",
        "She is also followed from Chile, Spain and Paraguay. Her top cities are Buenos Aires, Córdoba, Rosario, Montevideo and Mar del Plata.",
      ),
    },
    extraAudiences: [
      {
        title: l("TikTok · seguidores", "TikTok · followers"),
        note: l("Datos de seguidores de TikTok.", "TikTok follower data."),
        age: [
          { label: l("18–24 años", "18–24"), value: 21.9 },
          { label: l("25–34 años", "25–34"), value: 43.6 },
          { label: l("35–44 años", "35–44"), value: 21.1 },
          { label: l("45–54 años", "45–54"), value: 8.8 },
          { label: l("55 años o más", "55+"), value: 4.6 },
        ],
        gender: [
          { label: l("Mujeres", "Women"), value: 59 },
          { label: l("Hombres", "Men"), value: 41 },
        ],
        countries: [
          { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 79.7 },
          { flag: "🇺🇾", label: l("Uruguay", "Uruguay"), value: 3.6 },
        ],
      },
    ],
    whyWork: [
      l(
        "Gran alcance mensual: 15,6M de visualizaciones y 1,2M de espectadores en Instagram en 30 días.",
        "Strong monthly reach: 15.6M views and 1.2M viewers on Instagram in 30 days.",
      ),
      l(
        "Comunidad que la sigue a diario: 12,2M de reproducciones en historias en un mes.",
        "A community that follows her daily: 12.2M story plays in a month.",
      ),
      l(
        "Público femenino y argentino: el 67% de sus seguidores de Instagram son mujeres y el 91% está en Argentina.",
        "Female, Argentine audience: 67% of her Instagram followers are women and 91% are in Argentina.",
      ),
    ],
    skills: [],
  },
  // PENDIENTE (interno, no se publica): links de Facebook y YouTube, video destacado.
  // En redes figura como "Ma7eo Bellini". Usuarios distintos por red: @mate_bellini (Instagram),
  // @mateo.bellini872 (TikTok), ma7eobellini (Kick).
  {
    slug: "mateo-bellini",
    section: "sports",
    photo: mateoImg,
    photoAlt: l(
      "Mateo Bellini, creador de contenido de fútbol",
      "Mateo Bellini, football content creator",
    ),
    name: "Mateo Bellini",
    handle: "@mate_bellini",
    location: l("Argentina", "Argentina"),
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [l("Fútbol", "Football"), l("Humor", "Comedy"), l("Reacciones", "Reactions")],
    intro: l(
      "Humor futbolero para toda Latinoamérica.",
      "Football comedy for all of Latin America.",
    ),
    bio: [
      l(
        "Mateo Bellini es un creador de contenido argentino y fanático de Cristiano Ronaldo. Hace videos de humor y reacciones sobre la actualidad del fútbol y sus figuras, para una comunidad que lo sigue desde México hasta Argentina.",
        "Mateo Bellini is an Argentine content creator and a Cristiano Ronaldo fan. He makes comedy and reaction videos about football news and its stars, for a community that follows him from Mexico to Argentina.",
      ),
    ],
    socials: [
      { platform: "TikTok", url: "https://www.tiktok.com/@mateo.bellini872" },
      { platform: "Instagram", url: "https://www.instagram.com/mate_bellini/" },
      { platform: "Kick", url: "https://kick.com/ma7eobellini" },
    ],
    // Followers = Facebook 191K + TikTok 160.1K + Instagram 96.1K + YouTube 8,562 (Instagram and
    // TikTok as of Dec 28, 2026). Views = Instagram 3,284,500 (30 days) + TikTok 3.1M (28 days);
    // Facebook's 1.4M is left out because it may repeat the videos posted on Instagram.
    keyStats: {
      followers: 455762,
      followersPrefix: "≈",
      monthlyViews: 6384500,
      viewsApprox: true,
    },
    highlights: [
      {
        value: 160100,
        format: "compact",
        label: l("seguidores en TikTok", "TikTok followers"),
      },
      {
        value: 3284500,
        format: "compact",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 3100000,
        format: "compact",
        label: l("visualizaciones en TikTok · 28 días", "TikTok views · 28 days"),
      },
      {
        value: 84.1,
        format: "percent",
        label: l(
          "de sus seguidores de Instagram son hombres",
          "of his Instagram followers are men",
        ),
      },
    ],
    platformFollowers: [
      { platform: "Facebook", value: 191000 },
      { platform: "TikTok", value: 160100 },
      { platform: "Instagram", value: 96100 },
      { platform: "YouTube", value: 8562 },
    ],
    groups: [
      {
        title: l("Instagram", "Instagram"),
        period: l("22 nov – 21 dic 2026 · 30 días", "Nov 22 – Dec 21, 2026 · 30 days"),
        metrics: [
          { value: 3284500, label: l("Visualizaciones", "Views") },
          { value: 95656, label: l("Seguidores", "Followers") },
          { value: 2678, prefix: "+", label: l("Seguidores netos", "Net new followers") },
        ],
      },
      {
        title: l("TikTok", "TikTok"),
        period: l("23 nov – 20 dic 2026 · 28 días", "Nov 23 – Dec 20, 2026 · 28 days"),
        metrics: [
          { value: 3100000, format: "compact", label: l("Visualizaciones", "Views") },
          { value: 380400, format: "compact", label: l("Me gusta", "Likes") },
          { value: 24200, format: "compact", label: l("Comentarios", "Comments") },
          { value: 14300, format: "compact", label: l("Compartidos", "Shares") },
        ],
      },
      {
        title: l("Facebook", "Facebook"),
        period: l("Últimos 30 días · dic 2026", "Last 30 days · Dec 2026"),
        metrics: [
          { value: 191000, format: "compact", label: l("Seguidores", "Followers") },
          {
            value: 1400000,
            format: "compact",
            label: l("Visualizaciones", "Views"),
            note: l(
              "No se suman al total mensual: pueden repetir videos de Instagram.",
              "Not added to the monthly total: they may repeat Instagram videos.",
            ),
          },
          { value: 248000, format: "compact", label: l("Interacciones", "Interactions") },
        ],
      },
      {
        title: l("YouTube", "YouTube"),
        metrics: [
          {
            value: 8562,
            label: l("Suscriptores", "Subscribers"),
            note: l("Al 22 dic 2026", "As of Dec 22, 2026"),
          },
          {
            value: 143700,
            format: "compact",
            label: l("Vistas · 7 días", "Views · 7 days"),
            note: l("15 – 22 dic 2026", "Dec 15 – 22, 2026"),
          },
          {
            value: 3000000,
            format: "compact",
            label: l("Vistas totales del canal", "Total channel views"),
          },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l("Datos de seguidores de Instagram.", "Instagram follower data."),
    age: {
      title: l("Rango etario", "Age range"),
      items: [
        { label: l("13–17 años", "13–17"), value: 3.6 },
        { label: l("18–24 años", "18–24"), value: 16.6 },
        { label: l("25–34 años", "25–34"), value: 38 },
        { label: l("35–44 años", "35–44"), value: 26.1 },
        { label: l("45–54 años", "45–54"), value: 9.9 },
        { label: l("55–64 años", "55–64"), value: 3.7 },
        { label: l("65 años o más", "65+"), value: 2.1 },
      ],
    },
    gender: {
      items: [
        { label: l("Hombres", "Men"), value: 84.1 },
        { label: l("Mujeres", "Women"), value: 15.9 },
      ],
    },
    countries: [
      { flag: "🇲🇽", label: l("México", "Mexico"), value: 16.2 },
      { flag: "🇨🇱", label: l("Chile", "Chile"), value: 10.6 },
      { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 10 },
      { flag: "🇺🇸", label: l("Estados Unidos", "United States"), value: 9.6 },
      { flag: "🇻🇪", label: l("Venezuela", "Venezuela"), value: 8.6 },
    ],
    languages: [{ label: l("Español", "Spanish"), value: 94 }],
    extraAudiences: [
      {
        title: l("TikTok · espectadores", "TikTok · viewers"),
        note: l("Datos de espectadores de TikTok.", "TikTok viewer data."),
        age: [
          { label: l("18–24 años", "18–24"), value: 34.8 },
          { label: l("25–34 años", "25–34"), value: 43.7 },
          { label: l("35–44 años", "35–44"), value: 13.6 },
          { label: l("45–54 años", "45–54"), value: 5.1 },
          { label: l("55 años o más", "55+"), value: 2.8 },
        ],
        countries: [
          { flag: "🇲🇽", label: l("México", "Mexico"), value: 16.5 },
          { flag: "🇨🇴", label: l("Colombia", "Colombia"), value: 11.8 },
          { flag: "🇵🇪", label: l("Perú", "Peru"), value: 10.5 },
          { flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 10.3 },
          { flag: "🇨🇱", label: l("Chile", "Chile"), value: 8.6 },
        ],
      },
    ],
    pillars: [
      { title: l("Humor futbolero", "Football comedy") },
      { title: l("Reacciones", "Reactions") },
      { title: l("Actualidad del fútbol", "Football news") },
    ],
    whyWork: [
      l(
        "Alcance regional: su público se reparte entre México, Colombia, Perú, Chile, Argentina y Estados Unidos.",
        "Regional reach: his audience is spread across Mexico, Colombia, Peru, Chile, Argentina and the United States.",
      ),
      l(
        "Público masculino y futbolero: el 84% de sus seguidores de Instagram son hombres.",
        "A male football audience: 84% of his Instagram followers are men.",
      ),
      l(
        "Comunidad que participa: 380K me gusta y 24K comentarios en TikTok en 28 días.",
        "An engaged community: 380K likes and 24K comments on TikTok in 28 days.",
      ),
    ],
    skills: [],
  },
  // PENDIENTE (interno, no se publica): video destacado. Mostrar solo el país y la ciudad
  // principales.
  // No mostrar fotos ni nombres de sus hijos.
  {
    slug: "agos-pieroni",
    section: "lifestyle",
    alsoIn: ["beauty"],
    photo: agosImg,
    photoAlt: l("Agos Pieroni, creadora de contenido", "Agos Pieroni, content creator"),
    name: "Agos Pieroni",
    handle: "@agospieroniok",
    location: l("Mar del Plata, Argentina", "Mar del Plata, Argentina"),
    reportedDec2026: true,
    hideEmptyVideos: true,
    categories: [
      l("Lifestyle", "Lifestyle"),
      l("Maternidad", "Motherhood"),
      l("Moda", "Fashion"),
      l("Belleza", "Beauty"),
      l("UGC", "UGC"),
    ],
    intro: l(
      "Maternidad, humor y planes en Mar del Plata, contados en primera persona.",
      "Motherhood, humor and things to do in Mar del Plata, told first-hand.",
    ),
    bio: [
      l(
        "Agos Pieroni es creadora de contenido y UGC de Mar del Plata. En Instagram comparte lifestyle, maternidad, moda y belleza, con humor cotidiano y recomendaciones de lugares de la ciudad y la costa.",
        "Agos Pieroni is a content and UGC creator from Mar del Plata, Argentina. On Instagram she shares lifestyle, motherhood, fashion and beauty, with everyday humor and recommendations for places in the city and along the coast.",
      ),
    ],
    socials: [{ platform: "Instagram", url: "https://www.instagram.com/agospieroniok/" }],
    // Instagram only. Followers: 17.5K (the Edits export said 17K; the higher figure is used).
    keyStats: { followers: 17500, monthlyViews: 252000 },
    highlights: [
      {
        value: 252000,
        format: "compact",
        label: l("visualizaciones en Instagram · 30 días", "Instagram views · 30 days"),
      },
      {
        value: 235000,
        format: "compact",
        label: l("reproducciones de reels · 30 días", "reel plays · 30 days"),
      },
      {
        value: 1800,
        format: "compact",
        label: l("veces compartido · 30 días", "shares · 30 days"),
      },
      { value: 65, format: "percent", label: l("audiencia femenina", "female audience") },
    ],
    groups: [
      {
        title: l("Instagram", "Instagram"),
        period: l("27 nov – 27 dic 2026 · 30 días", "Nov 27 – Dec 27, 2026 · 30 days"),
        metrics: [
          { value: 17500, format: "compact", label: l("Seguidores", "Followers") },
          { value: 252000, format: "compact", label: l("Visualizaciones", "Views") },
          {
            value: 235000,
            format: "compact",
            label: l("Reproducciones de reels", "Reel plays"),
          },
          { value: 5900, format: "compact", label: l("Me gusta", "Likes") },
          { value: 657, label: l("Comentarios", "Comments") },
          { value: 1800, format: "compact", label: l("Veces compartido", "Shares") },
          { value: 452, label: l("Reposts", "Reposts") },
          { value: 559, label: l("Veces guardado", "Saves") },
          { value: 31, label: l("Reels publicados", "Reels posted") },
        ],
      },
    ],
    audienceDecimals: 1,
    audienceNote: l(
      "Datos de seguidores de Instagram, 27 nov – 27 dic 2026.",
      "Instagram follower data, Nov 27 – Dec 27, 2026.",
    ),
    age: {
      title: l("Rango etario", "Age range"),
      highlight: l(
        "El 60% de su audiencia tiene entre 25 y 44 años.",
        "60% of her audience is aged 25 to 44.",
      ),
      items: [
        { label: l("13–17 años", "13–17"), value: 0.2 },
        { label: l("18–24 años", "18–24"), value: 8 },
        { label: l("25–34 años", "25–34"), value: 25.5 },
        { label: l("35–44 años", "35–44"), value: 34.4 },
        { label: l("45–54 años", "45–54"), value: 23.7 },
        { label: l("55–64 años", "55–64"), value: 6.2 },
        { label: l("65 años o más", "65+"), value: 2.1 },
      ],
    },
    gender: {
      items: [
        { label: l("Mujeres", "Women"), value: 65 },
        { label: l("Hombres", "Men"), value: 35 },
      ],
    },
    countries: [{ flag: "🇦🇷", label: l("Argentina", "Argentina"), value: 42.2 }],
    geo: {
      title: l("Su ciudad", "Her city"),
      text: l(
        "Mar del Plata es la ciudad con más seguidores: el 12,5% de su comunidad en Instagram.",
        "Mar del Plata is her top city: 12.5% of her Instagram community.",
      ),
    },
    pillars: [
      { title: l("Maternidad", "Motherhood") },
      { title: l("Moda y belleza", "Fashion and beauty") },
      { title: l("Lugares de Mar del Plata", "Places in Mar del Plata") },
      { title: l("UGC y sorteos con marcas", "UGC and brand giveaways") },
    ],
    whyWork: [
      l(
        "Comunidad activa: publicó 31 reels en un mes y sumó 252K visualizaciones.",
        "An active community: she posted 31 reels in a month and reached 252K views.",
      ),
      l(
        "Contenido que se comparte: 1,8K veces compartido y 559 guardados en 30 días.",
        "Content people share: 1.8K shares and 559 saves in 30 days.",
      ),
      l(
        "Público adulto y femenino: el 65% de sus seguidores son mujeres y el 60% tiene entre 25 y 44 años.",
        "An adult, female audience: 65% of her followers are women and 60% are aged 25 to 44.",
      ),
    ],
    skills: [],
  },
];

const TALENT_SECTIONS: { id: TalentSection; label: L }[] = [
  { id: "humor", label: l("Humor", "Comedy") },
  { id: "entertainment", label: l("Entretenimiento", "Entertainment") },
  { id: "beauty", label: l("Beauty y moda", "Beauty & fashion") },
  { id: "lifestyle", label: l("Lifestyle", "Lifestyle") },
  { id: "sports", label: l("Deporte", "Sports") },
  { id: "music", label: l("Música", "Music") },
  { id: "food", label: l("Gastronomía", "Food") },
  { id: "cars", label: l("Autos", "Cars") },
  { id: "wellness", label: l("Fitness y salud", "Fitness & health") },
  { id: "adventure", label: l("Pesca y hallazgos", "Fishing & finds") },
  { id: "travel", label: l("Viajes y turismo", "Travel and tourism") },
];

/** Talents grouped for the menu, in section order; empty sections are dropped. */
export const TALENTS_BY_SECTION = TALENT_SECTIONS.map((sec) => ({
  ...sec,
  talents: TALENTS.filter((t) => t.section === sec.id || t.alsoIn?.includes(sec.id)),
})).filter((sec) => sec.talents.length > 0);

// The follower count the card shows (its first figure); talents without one go last.
const shownFollowers = (t: Talent) =>
  t.keyStats.followers === undefined ? -1 : Number(t.cardStats?.[0]?.value ?? t.keyStats.followers);

/** Order for the pages that list every talent. */
export const TALENTS_BY_FOLLOWERS = [...TALENTS].sort(
  (a, b) => shownFollowers(b) - shownFollowers(a),
);

/** The talent whose profile used to live at this slug, if any. */
export const getMovedTalent = (slug: string) =>
  TALENTS.find((t) => t.previousSlugs?.includes(slug));

export const getTalent = (slug: string) => TALENTS.find((t) => t.slug === slug);
