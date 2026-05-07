import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  ArrowUpRight,
  ArrowUpDown,
  BarChart3,
  Bell,
  BookOpen,
  Check,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  Compass,
  Filter,
  Flame,
  Gauge,
  Gem,
  Globe,
  KeyRound,
  LayoutDashboard,
  Link2,
  Lightbulb,
  LineChart as LineChartIcon,
  Lock,
  Mail,
  Menu,
  Moon,
  NotebookText,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  TimerReset,
  Trophy,
  UserRound,
  Wallet,
  Zap,
} from "lucide-react";
import NotesToolPage from "./NotesTool";

const navGroups = [
  {
    label: "MAIN",
    items: [
      { label: "Dashboard", icon: LayoutDashboard },
      { label: "Opportunities", icon: Compass },
      { label: "Tasks", icon: ClipboardCheck },
      { label: "Wallets", icon: Wallet },
    ],
  },
  {
    label: "GROWTH",
    items: [
      { label: "Creator Hub", icon: Sparkles },
      { label: "Alpha", icon: Lightbulb },
    ],
  },
  {
    label: "FINANCE",
    items: [{ label: "Analytics", icon: BarChart3 }],
  },
  {
    label: "ACCOUNT",
    items: [{ label: "Settings", icon: Settings }],
  },
  {
    label: "TOOLS",
    items: [
      { label: "Strategy", icon: Target },
      { label: "Notes", icon: NotebookText },
    ],
  },
];

const kpis = [
  {
    label: "Total Earned",
    value: "$18,420",
    delta: "+22.4%",
    icon: CircleDollarSign,
    tone: "success",
  },
  {
    label: "Gas Spent",
    value: "$1,208",
    delta: "-8.1%",
    icon: Flame,
    tone: "danger",
  },
  {
    label: "ROI %",
    value: "1,425%",
    delta: "+184%",
    icon: LineChartIcon,
    tone: "gold",
  },
  {
    label: "Active Opportunities",
    value: "37",
    delta: "+6 live",
    icon: Gem,
    tone: "cyan",
  },
];

const tickerAssets = [
  { symbol: "ETH", id: "ethereum", fallbackPrice: 3241, fallbackChange: 2.1 },
  { symbol: "BTC", id: "bitcoin", fallbackPrice: 68420, fallbackChange: 1.4 },
  { symbol: "ARB", id: "arbitrum", fallbackPrice: 1.24, fallbackChange: -0.8 },
  { symbol: "OP", id: "optimism", fallbackPrice: 2.87, fallbackChange: 3.2 },
  { symbol: "ZK", id: "zksync", fallbackPrice: 0.28, fallbackChange: 8.7 },
  { symbol: "BERA", id: "berachain-bera", fallbackPrice: 0.41, fallbackChange: 0 },
];

const tickerEvents = [
  { label: "BERA", detail: "Season 2 Live" },
  { label: "LayerZero", detail: "TGE Watch" },
  { label: "Eigen", detail: "Claims Monitor" },
];

const habitDays = [
  { day: "Mon", completed: true, label: "7/7" },
  { day: "Tue", completed: true, label: "8/8" },
  { day: "Wed", completed: true, label: "6/6" },
  { day: "Thu", completed: true, label: "9/9" },
  { day: "Fri", completed: true, label: "5/5" },
  { day: "Sat", completed: false, label: "2/5" },
  { day: "Sun", completed: false, label: "0/4" },
];

const engagementStats = [
  { label: "Daily XP", value: "680", target: "900", progress: 76 },
  { label: "Route value", value: "$420", target: "$600", progress: 70 },
  { label: "Bonus unlock", value: "2 tasks", target: "remaining", progress: 82 },
];

const todayTasks = [
  {
    title: "Swap on zkSync",
    project: "SyncSwap",
    wallet: "Vault-01",
    reward: "+18 XP",
    chain: "zkSync",
    impact: "$42 expected value",
    eta: "3 min",
    priority: "Medium",
    done: true,
  },
  {
    title: "Bridge to Base",
    project: "Across",
    wallet: "Vault-02",
    reward: "+0.9 score",
    chain: "Base",
    impact: "$118 expected value",
    eta: "6 min",
    priority: "High",
    done: false,
  },
  {
    title: "Mint test NFT",
    project: "Zora",
    wallet: "Creator",
    reward: "+12 XP",
    chain: "OP Mainnet",
    impact: "$35 expected value",
    eta: "4 min",
    priority: "Low",
    done: false,
  },
  {
    title: "Provide tiny LP",
    project: "Ambient",
    wallet: "Vault-03",
    reward: "+1 streak",
    chain: "Scroll",
    impact: "$86 expected value",
    eta: "8 min",
    priority: "High",
    done: false,
  },
];

const activeOpportunities = [
  { name: "LayerZero", score: 9.6, stage: "Late", funding: "$293M", effort: "High", chain: "Omni" },
  { name: "Blast", score: 8.9, stage: "Mid", funding: "$20M", effort: "Medium", chain: "L2" },
  { name: "Scroll", score: 8.7, stage: "Mid", funding: "$80M", effort: "Medium", chain: "zkEVM" },
  { name: "Fuel", score: 8.3, stage: "Early", funding: "$81M", effort: "Low", chain: "Modular" },
  { name: "Berachain", score: 9.2, stage: "Early", funding: "$142M", effort: "High", chain: "L1" },
  { name: "Hyperlane", score: 8.5, stage: "Mid", funding: "$18M", effort: "Medium", chain: "Interop" },
];

const wallets = [
  { label: "Vault-01", address: "0x91...A20F", balance: "$42,180", txs: 412, gas: "$386", score: 94 },
  { label: "Vault-02", address: "0x27...B19C", balance: "$18,940", txs: 281, gas: "$214", score: 87 },
  { label: "Vault-03", address: "0x70...E88A", balance: "$9,540", txs: 166, gas: "$128", score: 73 },
  { label: "Creator", address: "0x54...D21B", balance: "$6,320", txs: 97, gas: "$76", score: 68 },
];

const taskRows = [
  { title: "Complete zkSync swap route", wallet: "Vault-01", status: "Done", due: "Today", type: "Daily" },
  { title: "Bridge $25 ETH to Base", wallet: "Vault-02", status: "Queued", due: "Today", type: "Daily" },
  { title: "Vote on governance proposal", wallet: "Vault-03", status: "Open", due: "Tomorrow", type: "Weekly" },
  { title: "Claim testnet faucet and mint", wallet: "Creator", status: "Open", due: "Fri", type: "Weekly" },
  { title: "Refresh Galxe campaign proof", wallet: "Vault-01", status: "Blocked", due: "Sat", type: "All" },
];

const earningsData = [
  { week: "W1", earned: 900, gas: 120 },
  { week: "W2", earned: 1320, gas: 160 },
  { week: "W3", earned: 1180, gas: 130 },
  { week: "W4", earned: 2140, gas: 210 },
  { week: "W5", earned: 2620, gas: 230 },
  { week: "W6", earned: 3180, gas: 260 },
  { week: "W7", earned: 3920, gas: 280 },
];

const walletComparison = [
  { wallet: "Vault-01", profit: 8200, gas: 386 },
  { wallet: "Vault-02", profit: 5140, gas: 214 },
  { wallet: "Vault-03", profit: 2860, gas: 128 },
  { wallet: "Creator", profit: 1440, gas: 76 },
];

const defaultProfile = {
  name: "Ayan Hoque",
  username: "airdrop_ayan",
  email: "ayan@airdropos.io",
  title: "Full-time airdrop farmer",
  bio: "Focused on L2s, modular ecosystems, testnet reputation, and low-gas farming routes.",
  location: "India",
  experience: "Advanced",
};

const defaultSocials = [
  { name: "X / Twitter", handle: "@airdrop_ayan", status: "Connected" },
  { name: "Discord", handle: "ayan.farms", status: "Connected" },
  { name: "Telegram", handle: "@ayan_alpha", status: "Not connected" },
  { name: "GitHub", handle: "ayan-farms", status: "Not connected" },
];

const socialIcons = {
  "X / Twitter": Globe,
  Discord: Link2,
  Telegram: Link2,
  GitHub: Globe,
};

const defaultAccountSettings = {
  emailDigest: true,
  taskReminders: true,
  publicProfile: false,
  twoFactor: false,
  timezone: "Asia/Kolkata",
  accountType: "Solo farmer",
};

function classNames(...items) {
  return items.filter(Boolean).join(" ");
}

function readStoredValue(key, fallback) {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const saved = window.localStorage.getItem(key);
    return saved ? { ...fallback, ...JSON.parse(saved) } : fallback;
  } catch {
    return fallback;
  }
}

function readStoredList(key, fallback) {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const saved = window.localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [activePage, setActivePage] = useState("Notes");
  const [selectedWallet, setSelectedWallet] = useState(wallets[0]);
  const [theme, setTheme] = useState(() =>
    typeof window === "undefined" ? "dark" : window.localStorage.getItem("airdrop-theme") || "dark",
  );
  const [profile, setProfile] = useState(() => readStoredValue("airdrop-profile", defaultProfile));
  const [socials, setSocials] = useState(() => readStoredList("airdrop-socials", defaultSocials));
  const [accountSettings, setAccountSettings] = useState(() =>
    readStoredValue("airdrop-account-settings", defaultAccountSettings),
  );

  useEffect(() => {
    document.documentElement.classList.toggle("theme-light", theme === "light");
    window.localStorage.setItem("airdrop-theme", theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem("airdrop-profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    window.localStorage.setItem("airdrop-socials", JSON.stringify(socials));
  }, [socials]);

  useEffect(() => {
    window.localStorage.setItem("airdrop-account-settings", JSON.stringify(accountSettings));
  }, [accountSettings]);

  return (
    <div className="min-h-screen bg-ink text-app">
      <Sidebar activePage={activePage} onSelect={setActivePage} />
      <TopNav activePage={activePage} onSelect={setActivePage} profile={profile} />
      <CryptoTicker />
      <main className="pt-[110px] lg:ml-[240px]">
        <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
          <PageHeader activePage={activePage} />
          {activePage === "Notes" && <NotesToolPage />}
          {activePage === "Dashboard" && <DashboardPage />}
          {activePage === "Opportunities" && <OpportunitiesPage />}
          {activePage === "Tasks" && <TasksPage />}
          {activePage === "Wallets" && (
            <WalletsPage selectedWallet={selectedWallet} onSelectWallet={setSelectedWallet} />
          )}
          {activePage === "Analytics" && <AnalyticsPage />}
          {activePage === "Settings" && (
            <SettingsPage
              theme={theme}
              onThemeChange={setTheme}
              profile={profile}
              onProfileChange={setProfile}
              socials={socials}
              onSocialsChange={setSocials}
              accountSettings={accountSettings}
              onAccountSettingsChange={setAccountSettings}
            />
          )}
          {!["Dashboard", "Opportunities", "Tasks", "Wallets", "Analytics", "Settings", "Notes"].includes(activePage) && (
            <UtilityPage activePage={activePage} />
          )}
        </div>
      </main>
    </div>
  );
}

function Sidebar({ activePage, onSelect }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[240px] flex-col border-r border-line/70 bg-panel/95 px-4 py-5 shadow-card lg:flex">
      <div className="mb-8 flex shrink-0 items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-black shadow-gold">
          <Zap size={20} fill="currentColor" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white">Airdrop OS</div>
          <div className="text-xs text-muted">Profit command center</div>
        </div>
      </div>

      <nav className="min-h-0 flex-1 space-y-6 overflow-y-auto pr-1">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="mb-2 px-3 text-[11px] font-semibold tracking-[0.16em] text-muted">
              {group.label}
            </div>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => onSelect(item.label)}
                    className={classNames(
                      "group flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm transition",
                      active
                        ? "bg-gold text-black shadow-gold"
                        : "text-slate-300 hover:bg-panel hover:text-white",
                    )}
                  >
                    <Icon size={18} />
                    <span className="font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-5 shrink-0 rounded-xl border border-gold/25 bg-gold/10 p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-gold">
          <ShieldCheck size={17} />
          Edge Score 92
        </div>
        <div className="text-xs leading-5 text-slate-300">
          11 priority actions remain across 4 wallets.
        </div>
      </div>
    </aside>
  );
}

function TopNav({ activePage, onSelect, profile }) {
  const notesMode = activePage === "Notes";
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="fixed left-0 right-0 top-0 z-20 flex h-[72px] items-center justify-between border-b border-line/70 bg-ink/86 px-4 backdrop-blur-xl lg:left-[240px] lg:px-8">
      <div className="flex min-w-0 items-center gap-3 lg:gap-4">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-panel text-slate-300"
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>
        <div className="relative hidden w-[min(420px,38vw)] min-w-[240px] md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={17} />
          <input
            className="h-11 w-full rounded-xl border border-line bg-panel pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-muted focus:border-gold/70 focus:ring-4 focus:ring-gold/10"
            placeholder={notesMode ? "Search notes, wallets, alpha tags" : "Search projects, wallets, tasks"}
          />
        </div>
        {notesMode && (
          <>
            <label className="relative hidden xl:block">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
              <select className="h-11 rounded-xl border border-line bg-panel pl-9 pr-8 text-sm font-medium text-slate-300 outline-none transition focus:border-gold/70 focus:ring-4 focus:ring-gold/10">
                <option>All types</option>
                <option>Wallet Notes</option>
                <option>Strategy Notes</option>
                <option>Alpha Research</option>
              </select>
            </label>
            <button
              type="button"
              className="hidden h-11 items-center gap-2 rounded-xl border border-line bg-panel px-3 text-sm font-semibold text-slate-300 transition hover:border-gold/60 hover:text-gold xl:flex"
            >
              <ArrowUpDown size={16} />
              Sort
            </button>
          </>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2 text-sm text-slate-300 2xl:flex">
          <Activity size={17} className="text-success" />
          {notesMode ? "Autosave live" : "Live farming mode"}
        </div>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-panel text-slate-300 transition hover:border-gold/60 hover:text-gold"
          aria-label="Notifications"
        >
          <Bell size={18} />
        </button>
        <button
          type="button"
          onClick={() => onSelect("Settings")}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-panel text-slate-300 transition hover:border-gold/60 hover:text-gold"
          aria-label="Open settings"
        >
          <Settings size={18} />
        </button>
        <button
          type="button"
          onClick={() => {
            if (notesMode) {
              window.dispatchEvent(new Event("create-note"));
              return;
            }

            onSelect("Wallets");
          }}
          className="flex h-10 items-center gap-2 rounded-xl bg-gold px-4 text-sm font-semibold text-black shadow-gold transition hover:bg-[#FFE866]"
        >
          <Plus size={17} />
          <span className="hidden sm:inline">{notesMode ? "New Note" : "Add wallet"}</span>
        </button>
        <button
          type="button"
          onClick={() => onSelect("Settings")}
          className="flex h-10 items-center gap-3 rounded-xl border border-line bg-panelSoft px-2.5 pr-3 text-left transition hover:border-gold/55"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold text-sm font-bold text-black">
            {initials}
          </span>
          <span className="hidden xl:block">
            <span className="block text-sm font-semibold text-white">{profile.username}</span>
            <span className="block text-xs text-muted">Account settings</span>
          </span>
        </button>
      </div>
    </header>
  );
}

function CryptoTicker() {
  const [assets, setAssets] = useState(() =>
    tickerAssets.map((asset) => ({
      ...asset,
      price: asset.fallbackPrice,
      change: asset.fallbackChange,
    })),
  );
  const [source, setSource] = useState("Fallback");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPrices() {
      try {
        const url = new URL("https://api.coingecko.com/api/v3/simple/price");
        url.searchParams.set("ids", tickerAssets.map((asset) => asset.id).join(","));
        url.searchParams.set("vs_currencies", "usd");
        url.searchParams.set("include_24hr_change", "true");
        url.searchParams.set("precision", "2");

        const headers = {};
        const apiKey = import.meta.env.VITE_COINGECKO_API_KEY;
        if (apiKey) {
          headers["x-cg-demo-api-key"] = apiKey;
        }

        const response = await fetch(url, { headers, signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Price request failed: ${response.status}`);
        }

        const data = await response.json();
        setAssets(
          tickerAssets.map((asset) => ({
            ...asset,
            price: data[asset.id]?.usd ?? asset.fallbackPrice,
            change: data[asset.id]?.usd_24h_change ?? asset.fallbackChange,
          })),
        );
        setSource("Live");
      } catch (error) {
        if (error.name !== "AbortError") {
          setSource("Cached");
        }
      }
    }

    loadPrices();
    const interval = window.setInterval(loadPrices, 60000);

    return () => {
      controller.abort();
      window.clearInterval(interval);
    };
  }, []);

  const tickerItems = [
    ...assets.map((asset) => ({ type: "price", ...asset })),
    ...tickerEvents.map((event) => ({ type: "event", ...event })),
  ];
  const loopedItems = [...tickerItems, ...tickerItems];

  return (
    <div className="fixed left-0 right-0 top-[72px] z-20 h-[38px] overflow-hidden border-b border-line bg-[#070B13]/95 backdrop-blur-xl lg:left-[240px]">
      <div className="crypto-ticker-mask flex h-full items-center">
        <div className="crypto-ticker-track flex h-full min-w-max items-center">
          {loopedItems.map((item, index) =>
            item.type === "price" ? (
              <TickerPriceItem key={`${item.symbol}-${index}`} item={item} />
            ) : (
              <TickerEventItem key={`${item.label}-${index}`} item={item} />
            ),
          )}
        </div>
        <div className="absolute right-0 top-0 flex h-full items-center border-l border-line bg-[#070B13] px-4 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
          <span className={classNames("mr-2 h-1.5 w-1.5 rounded-full", source === "Live" ? "bg-success" : "bg-gold")} />
          {source}
        </div>
      </div>
    </div>
  );
}

function TickerPriceItem({ item }) {
  const positive = item.change >= 0;

  return (
    <div className="flex h-full min-w-[170px] items-center justify-center gap-2 border-r border-line px-6 font-mono text-[13px] font-bold tracking-wide">
      <span className="text-muted">{item.symbol}</span>
      <span className="text-slate-300">{formatTickerPrice(item.price)}</span>
      <span className={positive ? "text-success" : "text-danger"}>{formatTickerChange(item.change)}</span>
    </div>
  );
}

function TickerEventItem({ item }) {
  return (
    <div className="flex h-full min-w-[198px] items-center justify-center gap-2 border-r border-line px-7 font-mono text-[13px] font-bold tracking-wide">
      <span className="text-muted">{item.label}</span>
      <span className="text-slate-300">{item.detail}</span>
    </div>
  );
}

function formatTickerPrice(value) {
  if (value >= 1000) {
    return `$${Math.round(value).toLocaleString()}`;
  }

  if (value >= 1) {
    return `$${value.toFixed(2)}`;
  }

  return `$${value.toFixed(value < 0.1 ? 3 : 2)}`;
}

function formatTickerChange(value) {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}%`;
}

function PageHeader({ activePage }) {
  const subtitles = {
    Dashboard: "Daily priority, profit signals, and portfolio readiness in one view.",
    Opportunities: "Score every airdrop target by stage, funding, effort, and timing.",
    Tasks: "Keep every wallet warm without losing the thread on due dates.",
    Wallets: "Compare balances, transactions, gas, and activity quality.",
    Analytics: "See where capital, effort, and gas are producing the best return.",
    "Creator Hub": "Turn content, referrals, and community proof into farming leverage.",
    Alpha: "Track high-conviction signals before they become crowded.",
    Strategy: "Plan wallet rotations, chain coverage, and weekly farming focus.",
    Notes: "Capture research, receipts, and thesis updates while momentum is fresh.",
    Settings: "Manage farmer profile, theme, account basics, reminders, and profile visibility.",
  };

  return (
    <div className="mb-7 flex items-end justify-between">
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-gold">
          <Trophy size={17} />
          Airdrop Farming
        </div>
        <h1 className="text-3xl font-semibold text-white">{activePage}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{subtitles[activePage]}</p>
      </div>
      <div className="flex items-center gap-3">
        <MetricPill label="Win rate" value="74%" />
        <MetricPill label="Streak" value="19 days" />
      </div>
    </div>
  );
}

function DashboardPage() {
  return (
    <div className="grid grid-cols-12 gap-5">
      <section className="col-span-8">
        <DailyCommandCenter />
      </section>

      <section className="col-span-4">
        <DailyRetentionPanel />
      </section>

      {kpis.map((item) => (
        <StatCard key={item.label} item={item} />
      ))}

      <section className="col-span-7">
        <Panel>
          <SectionHeader
            icon={ClipboardCheck}
            title="Today's Actions"
            meta="6 of 11 completed"
            action="Optimize route"
          />
          <div className="mt-5 space-y-3">
            {todayTasks.map((task) => (
              <ActionTask key={task.title} task={task} />
            ))}
          </div>
        </Panel>
      </section>

      <section className="col-span-5">
        <Panel className="h-full">
          <SectionHeader icon={Target} title="Weekly Progress" meta="Current cycle" />
          <div className="mt-5 grid grid-cols-2 gap-4">
            <ProgressTile icon={Check} label="Tasks completed" value="43/58" progress={74} />
            <ProgressTile icon={Flame} label="Farming streak" value="19 days" progress={86} />
          </div>
          <div className="mt-5 rounded-xl border border-line bg-ink/45 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300">Projected monthly ROI</span>
              <span className="font-semibold text-gold">+312%</span>
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-panelSoft">
              <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-gold to-success" />
            </div>
            <div className="mt-3 flex justify-between text-xs text-muted">
              <span>Gas controlled</span>
              <span>Priority healthy</span>
            </div>
          </div>
        </Panel>
      </section>

      <section className="col-span-7">
        <Panel>
          <SectionHeader icon={Gem} title="Active Opportunities" meta="Top scored" action="View all" />
          <div className="mt-5 divide-y divide-line/70">
            {activeOpportunities.slice(0, 4).map((item) => (
              <OpportunityRow key={item.name} item={item} />
            ))}
          </div>
        </Panel>
      </section>

      <section className="col-span-5">
        <Panel>
          <SectionHeader icon={Wallet} title="Wallet Activity" meta="4 tracked wallets" />
          <div className="mt-5 space-y-3">
            {wallets.map((wallet) => (
              <WalletActivity key={wallet.label} wallet={wallet} />
            ))}
          </div>
        </Panel>
      </section>
    </div>
  );
}

function DailyCommandCenter() {
  return (
    <Panel
      className="relative overflow-hidden border-gold/25"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,215,0,0.14), rgb(var(--color-panel)) 42%, rgba(91,228,155,0.08))",
      }}
    >
      <div className="relative z-10 grid grid-cols-[1fr_auto] gap-6">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
            <Sparkles size={14} />
            Daily bonus ready
          </div>
          <h2 className="max-w-xl text-2xl font-semibold text-white">Start the 18-minute profit route</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            Two high-impact actions protect the streak and unlock today&apos;s wallet score bonus.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <button className="flex h-11 items-center gap-2 rounded-xl bg-gold px-5 text-sm font-semibold text-black shadow-gold transition hover:bg-[#FFE866]">
              <Zap size={17} fill="currentColor" />
              Start next action
            </button>
            <button className="flex h-11 items-center gap-2 rounded-xl border border-line bg-panelSoft px-5 text-sm font-semibold text-white transition hover:border-gold/55 hover:text-gold">
              <Target size={17} />
              Review route
            </button>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div
            className="flex h-32 w-32 items-center justify-center rounded-full"
            style={{ background: "conic-gradient(#FFD700 0deg 266deg, #24304A 266deg 360deg)" }}
            aria-label="Daily completion progress 74 percent"
          >
            <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-panel">
              <span className="text-3xl font-semibold text-white">74%</span>
              <span className="mt-1 text-xs text-muted">complete</span>
            </div>
          </div>
          <div className="w-48 space-y-3">
            {engagementStats.map((item) => (
              <EngagementStat key={item.label} item={item} />
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

function DailyRetentionPanel() {
  return (
    <Panel className="h-full">
      <SectionHeader icon={Flame} title="Streak & Rewards" meta="Come back before reset" compact />
      <div className="mt-5 grid grid-cols-7 gap-2">
        {habitDays.map((item) => (
          <HabitDay key={item.day} item={item} />
        ))}
      </div>
      <div className="mt-5 rounded-xl border border-line bg-ink/35 p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-white">Next reset</div>
            <div className="mt-1 text-xs text-muted">4h 18m remaining</div>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-gold">
            <TimerReset size={20} />
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between rounded-xl bg-panelSoft px-3 py-2 text-sm">
          <span className="text-slate-300">Reward chest</span>
          <span className="font-semibold text-gold">2 tasks away</span>
        </div>
      </div>
    </Panel>
  );
}

function EngagementStat({ item }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="font-medium text-slate-300">{item.label}</span>
        <span className="text-muted">
          {item.value} / {item.target}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-panelSoft">
        <div className="h-full rounded-full bg-gradient-to-r from-gold to-success" style={{ width: `${item.progress}%` }} />
      </div>
    </div>
  );
}

function HabitDay({ item }) {
  return (
    <div className="text-center">
      <div
        className={classNames(
          "flex h-11 items-center justify-center rounded-xl border text-sm font-semibold",
          item.completed
            ? "border-gold/40 bg-gold text-black shadow-gold"
            : "border-line bg-ink/35 text-muted",
        )}
      >
        {item.completed ? <Check size={17} strokeWidth={3} /> : item.day.slice(0, 1)}
      </div>
      <div className="mt-2 text-[11px] font-semibold text-slate-300">{item.day}</div>
      <div className="mt-0.5 text-[10px] text-muted">{item.label}</div>
    </div>
  );
}

function OpportunitiesPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => activeOpportunities.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <div className="space-y-5">
      <Panel>
        <div className="grid grid-cols-12 gap-4">
          <FilterSelect label="Chain" options={["All chains", "Base", "zkSync", "Scroll", "Omni"]} />
          <FilterSelect label="Stage" options={["All stages", "Early", "Mid", "Late"]} />
          <FilterSelect label="Funding" options={["Any funding", "$10M+", "$50M+", "$100M+"]} />
          <label className="col-span-3">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Search
            </span>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-11 w-full rounded-xl border border-line bg-ink/50 pl-9 pr-3 text-sm text-white outline-none focus:border-gold/70 focus:ring-4 focus:ring-gold/10"
                placeholder="Project name"
              />
            </div>
          </label>
        </div>
      </Panel>

      <div className="grid grid-cols-12 gap-5">
        {filtered.map((item) => (
          <OpportunityCard key={item.name} item={item} />
        ))}
      </div>
    </div>
  );
}

function TasksPage() {
  const [activeTab, setActiveTab] = useState("All");
  const visibleTasks =
    activeTab === "All" ? taskRows : taskRows.filter((task) => task.type === activeTab || task.type === "All");

  return (
    <Panel>
      <div className="flex items-center justify-between">
        <Tabs tabs={["All", "Daily", "Weekly"]} activeTab={activeTab} onChange={setActiveTab} />
        <button className="flex h-10 items-center gap-2 rounded-xl bg-gold px-4 text-sm font-semibold text-black shadow-gold">
          <Plus size={16} />
          New task
        </button>
      </div>
      <div className="mt-6 overflow-hidden rounded-xl border border-line">
        <div className="grid grid-cols-[48px_1.7fr_1fr_1fr_1fr] bg-panelSoft px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          <span />
          <span>Task</span>
          <span>Wallet</span>
          <span>Status</span>
          <span>Due date</span>
        </div>
        {visibleTasks.map((task) => (
          <TaskTableRow key={task.title} task={task} />
        ))}
      </div>
    </Panel>
  );
}

function WalletsPage({ selectedWallet, onSelectWallet }) {
  return (
    <div className="grid grid-cols-12 gap-5">
      <Panel className="col-span-4">
        <SectionHeader icon={Wallet} title="Wallet List" meta={`${wallets.length} active`} />
        <div className="mt-5 space-y-3">
          {wallets.map((wallet) => {
            const active = wallet.label === selectedWallet.label;
            return (
              <button
                key={wallet.label}
                type="button"
                onClick={() => onSelectWallet(wallet)}
                className={classNames(
                  "w-full rounded-xl border p-4 text-left transition",
                  active
                    ? "border-gold/70 bg-gold/10 shadow-gold"
                    : "border-line bg-ink/35 hover:border-gold/35",
                )}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">{wallet.label}</div>
                    <div className="mt-1 text-xs text-muted">{wallet.address}</div>
                  </div>
                  <ScoreBadge score={wallet.score} />
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-muted">Balance</span>
                  <span className="font-semibold text-white">{wallet.balance}</span>
                </div>
              </button>
            );
          })}
        </div>
      </Panel>

      <Panel className="col-span-8">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-sm text-muted">Wallet details</div>
            <h2 className="mt-1 text-2xl font-semibold text-white">{selectedWallet.label}</h2>
            <div className="mt-2 text-sm text-muted">{selectedWallet.address}</div>
          </div>
          <button className="flex h-10 items-center gap-2 rounded-xl border border-line bg-panelSoft px-4 text-sm font-semibold text-white hover:border-gold/50">
            <ArrowUpRight size={16} />
            Open explorer
          </button>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-4">
          <DetailMetric label="Balance" value={selectedWallet.balance} />
          <DetailMetric label="Transactions" value={selectedWallet.txs} />
          <DetailMetric label="Gas used" value={selectedWallet.gas} />
          <DetailMetric label="Activity score" value={selectedWallet.score} />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-5">
          <div className="rounded-xl border border-line bg-ink/35 p-5">
            <SectionHeader icon={Activity} title="Recent Transactions" meta="Last 7 days" compact />
            <div className="mt-4 space-y-3">
              {["Bridge ETH to Base", "Swap USDC to ETH", "Mint campaign NFT", "Claim quest points"].map(
                (tx, index) => (
                  <div key={tx} className="flex items-center justify-between rounded-xl bg-panelSoft/80 px-4 py-3">
                    <div>
                      <div className="text-sm font-medium text-white">{tx}</div>
                      <div className="mt-1 text-xs text-muted">{index + 1} confirmations</div>
                    </div>
                    <span className="text-xs font-semibold text-success">Success</span>
                  </div>
                ),
              )}
            </div>
          </div>
          <div className="rounded-xl border border-line bg-ink/35 p-5">
            <SectionHeader icon={Gauge} title="Activity Quality" meta="Distribution" compact />
            <div className="mt-5 space-y-4">
              <QualityBar label="Chain diversity" value={88} />
              <QualityBar label="Protocol depth" value={76} />
              <QualityBar label="Fresh activity" value={92} />
              <QualityBar label="Gas efficiency" value={81} />
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function AnalyticsPage() {
  return (
    <div className="grid grid-cols-12 gap-5">
      <Panel className="col-span-8">
        <SectionHeader icon={LineChartIcon} title="Earnings Chart" meta="7-week realized value" />
        <div className="mt-5 h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={earningsData}>
              <CartesianGrid stroke="#24304A" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="week" stroke="#8D99B5" tickLine={false} axisLine={false} />
              <YAxis stroke="#8D99B5" tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Line
                type="monotone"
                dataKey="earned"
                stroke="#FFD700"
                strokeWidth={3}
                dot={{ fill: "#0B0F1A", stroke: "#FFD700", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel className="col-span-4">
        <SectionHeader icon={BarChart3} title="Gas vs Profit" meta="Weekly spread" />
        <div className="mt-5 h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={earningsData}>
              <CartesianGrid stroke="#24304A" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="week" stroke="#8D99B5" tickLine={false} axisLine={false} />
              <YAxis stroke="#8D99B5" tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="earned" fill="#FFD700" radius={[8, 8, 0, 0]} />
              <Bar dataKey="gas" fill="#FF6B7A" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel className="col-span-12">
        <SectionHeader icon={Wallet} title="Wallet Comparison" meta="Profit after gas" />
        <div className="mt-5 grid grid-cols-4 gap-4">
          {walletComparison.map((item) => (
            <div key={item.wallet} className="rounded-xl border border-line bg-ink/35 p-5">
              <div className="flex items-center justify-between">
                <div className="font-semibold text-white">{item.wallet}</div>
                <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
                  +{Math.round((item.profit / item.gas) * 10) / 10}x
                </span>
              </div>
              <div className="mt-5 space-y-3">
                <QualityBar label="Profit" value={Math.min(100, item.profit / 90)} />
                <QualityBar label="Gas control" value={100 - item.gas / 6} />
              </div>
              <div className="mt-5 flex items-end justify-between">
                <div>
                  <div className="text-xs text-muted">Net profit</div>
                  <div className="mt-1 text-2xl font-semibold text-white">${item.profit.toLocaleString()}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted">Gas</div>
                  <div className="mt-1 text-sm font-semibold text-danger">${item.gas}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function ProfilePage({ profile, onProfileChange, socials, onSocialsChange }) {
  const updateProfile = (field, value) => {
    onProfileChange((current) => ({ ...current, [field]: value }));
  };

  const updateSocial = (name, updates) => {
    onSocialsChange((current) =>
      current.map((social) => (social.name === name ? { ...social, ...updates } : social)),
    );
  };

  return (
    <div className="grid grid-cols-12 gap-5">
      <Panel className="col-span-4">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gold text-3xl font-bold text-black shadow-gold">
            {profile.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <h2 className="mt-5 text-2xl font-semibold text-white">{profile.name}</h2>
          <div className="mt-1 text-sm text-gold">@{profile.username.replace("@", "")}</div>
          <p className="mt-4 text-sm leading-6 text-muted">{profile.bio}</p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <MiniFact label="Farmer level" value={profile.experience} />
          <MiniFact label="Wallets" value="4 active" />
          <MiniFact label="Streak" value="19 days" />
          <MiniFact label="Socials" value={`${socials.filter((item) => item.status === "Connected").length}/4`} />
        </div>
      </Panel>

      <Panel className="col-span-8">
        <SectionHeader icon={UserRound} title="Farmer Details" meta="Visible across your farming workspace" />
        <div className="mt-6 grid grid-cols-2 gap-4">
          <TextField label="Name" value={profile.name} onChange={(value) => updateProfile("name", value)} />
          <TextField
            label="Username"
            value={profile.username}
            prefix="@"
            onChange={(value) => updateProfile("username", value)}
          />
          <TextField
            label="Email"
            value={profile.email}
            type="email"
            icon={Mail}
            onChange={(value) => updateProfile("email", value)}
          />
          <TextField label="Location" value={profile.location} onChange={(value) => updateProfile("location", value)} />
          <TextField
            label="Farmer title"
            value={profile.title}
            className="col-span-2"
            onChange={(value) => updateProfile("title", value)}
          />
          <label className="col-span-2">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted">Bio</span>
            <textarea
              value={profile.bio}
              onChange={(event) => updateProfile("bio", event.target.value)}
              className="min-h-28 w-full resize-none rounded-xl border border-line bg-ink/50 px-4 py-3 text-sm text-white outline-none transition placeholder:text-muted focus:border-gold/70 focus:ring-4 focus:ring-gold/10"
            />
          </label>
        </div>
      </Panel>

      <Panel className="col-span-12">
        <SectionHeader icon={Link2} title="Social Connections" meta="Show proof, community presence, and trust signals" />
        <div className="mt-6 grid grid-cols-4 gap-4">
          {socials.map((social) => {
            const Icon = socialIcons[social.name] || Link2;
            const connected = social.status === "Connected";
            return (
              <div key={social.name} className="rounded-xl border border-line bg-ink/35 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <Icon size={19} />
                  </div>
                  <span
                    className={classNames(
                      "rounded-full px-2.5 py-1 text-xs font-semibold",
                      connected ? "bg-success/10 text-success" : "bg-panelSoft text-muted",
                    )}
                  >
                    {social.status}
                  </span>
                </div>
                <div className="mt-4 text-sm font-semibold text-white">{social.name}</div>
                <input
                  value={social.handle}
                  onChange={(event) => updateSocial(social.name, { handle: event.target.value })}
                  className="mt-3 h-10 w-full rounded-xl border border-line bg-panel px-3 text-sm text-white outline-none focus:border-gold/70 focus:ring-4 focus:ring-gold/10"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateSocial(social.name, { status: connected ? "Not connected" : "Connected" })
                  }
                  className={classNames(
                    "mt-4 h-10 w-full rounded-xl text-sm font-semibold transition",
                    connected
                      ? "border border-line bg-panelSoft text-white hover:border-danger/50"
                      : "bg-gold text-black shadow-gold hover:bg-[#FFE866]",
                  )}
                >
                  {connected ? "Disconnect" : "Connect"}
                </button>
              </div>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}

function SettingsPage({
  theme,
  onThemeChange,
  profile,
  onProfileChange,
  socials,
  onSocialsChange,
  accountSettings,
  onAccountSettingsChange,
}) {
  const updateSetting = (field, value) => {
    onAccountSettingsChange((current) => ({ ...current, [field]: value }));
  };

  return (
    <div className="space-y-5">
      <ProfilePage
        profile={profile}
        onProfileChange={onProfileChange}
        socials={socials}
        onSocialsChange={onSocialsChange}
      />

      <div className="grid grid-cols-12 gap-5">
        <Panel className="col-span-7">
          <SectionHeader icon={Settings} title="Theme Selection" meta="Choose the workspace mode you prefer" />
          <div className="mt-6 grid grid-cols-2 gap-4">
            <ThemeChoice
              icon={Moon}
              title="Dark mode"
              description="High-contrast command center for long farming sessions."
              active={theme === "dark"}
              onClick={() => onThemeChange("dark")}
            />
            <ThemeChoice
              icon={Sun}
              title="Normal mode"
              description="Cleaner light workspace for planning and account management."
              active={theme === "light"}
              onClick={() => onThemeChange("light")}
            />
          </div>
        </Panel>

        <Panel className="col-span-5">
          <SectionHeader icon={UserRound} title="Account Basic" meta="Primary identity and access" />
          <div className="mt-6 rounded-xl border border-line bg-ink/35 p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-lg font-bold text-black">
                {profile.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="truncate font-semibold text-white">{profile.name}</div>
                <div className="mt-1 truncate text-sm text-muted">{profile.email}</div>
              </div>
            </div>
          </div>
        </Panel>

        <Panel className="col-span-7">
          <SectionHeader icon={Bell} title="Daily Engagement" meta="Control reminders and weekly progress loops" />
          <div className="mt-5 space-y-3">
            <ToggleRow
              title="Daily task reminders"
              description="Notify me when daily tasks are generated or close to reset."
              checked={accountSettings.taskReminders}
              onChange={(checked) => updateSetting("taskReminders", checked)}
            />
            <ToggleRow
              title="Weekly email digest"
              description="Send opportunity movement, gas summary, and farming streak recap."
              checked={accountSettings.emailDigest}
              onChange={(checked) => updateSetting("emailDigest", checked)}
            />
            <ToggleRow
              title="Public farmer profile"
              description="Let collaborators see your username, socials, badges, and public activity level."
              checked={accountSettings.publicProfile}
              onChange={(checked) => updateSetting("publicProfile", checked)}
            />
          </div>
        </Panel>

        <Panel className="col-span-5">
          <SectionHeader icon={KeyRound} title="Security & Account" meta="Basic account controls" />
          <div className="mt-5 space-y-4">
            <ToggleRow
              title="Two-factor protection"
              description="Require a second step before account changes."
              checked={accountSettings.twoFactor}
              onChange={(checked) => updateSetting("twoFactor", checked)}
            />
            <label>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted">Account type</span>
              <select
                value={accountSettings.accountType}
                onChange={(event) => updateSetting("accountType", event.target.value)}
                className="h-11 w-full rounded-xl border border-line bg-ink/50 px-3 text-sm text-white outline-none focus:border-gold/70 focus:ring-4 focus:ring-gold/10"
              >
                <option>Solo farmer</option>
                <option>Team workspace</option>
                <option>Agency operator</option>
              </select>
            </label>
            <TextField
              label="Timezone"
              value={accountSettings.timezone}
              onChange={(value) => updateSetting("timezone", value)}
            />
          </div>
        </Panel>
      </div>
    </div>
  );
}

function UtilityPage({ activePage }) {
  const cards = [
    { label: "Priority pipeline", value: "12", icon: Target },
    { label: "Warm intros", value: "7", icon: Sparkles },
    { label: "Saved thesis", value: "24", icon: BookOpen },
  ];

  return (
    <div className="grid grid-cols-12 gap-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Panel key={card.label} className="col-span-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted">{card.label}</div>
                <div className="mt-2 text-3xl font-semibold text-white">{card.value}</div>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/12 text-gold">
                <Icon size={22} />
              </div>
            </div>
          </Panel>
        );
      })}
      <Panel className="col-span-12">
        <SectionHeader icon={Lock} title={`${activePage} Board`} meta="Ready for workflow expansion" />
        <div className="mt-5 grid grid-cols-3 gap-4">
          {["High conviction", "Needs proof", "Review Friday"].map((label) => (
            <div key={label} className="rounded-xl border border-line bg-ink/35 p-5">
              <div className="text-sm font-semibold text-white">{label}</div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-panelSoft">
                <div className="h-full w-2/3 rounded-full bg-gold" />
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function StatCard({ item }) {
  const Icon = item.icon;
  const toneClasses = {
    success: "text-success bg-success/10",
    danger: "text-danger bg-danger/10",
    gold: "text-gold bg-gold/10",
    cyan: "text-cyan bg-cyan/10",
  };

  return (
    <Panel className="col-span-3">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-muted">{item.label}</div>
          <div className="mt-3 text-3xl font-semibold text-white">{item.value}</div>
        </div>
        <div className={classNames("flex h-11 w-11 items-center justify-center rounded-xl", toneClasses[item.tone])}>
          <Icon size={20} />
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <span
          className={classNames(
            "rounded-full px-2.5 py-1 text-xs font-semibold",
            item.tone === "danger" ? "bg-danger/10 text-danger" : "bg-success/10 text-success",
          )}
        >
          {item.delta}
        </span>
        <span className="text-xs text-muted">vs last cycle</span>
      </div>
    </Panel>
  );
}

function ActionTask({ task }) {
  return (
    <div className="grid grid-cols-[44px_1fr_auto] items-center gap-4 rounded-xl border border-line bg-ink/35 p-4 transition hover:border-gold/40 hover:bg-panelSoft/80">
      <button
        type="button"
        className={classNames(
          "flex h-7 w-7 items-center justify-center rounded-lg border transition",
          task.done ? "border-gold bg-gold text-black" : "border-line bg-panel text-transparent hover:border-gold",
        )}
        aria-label={`${task.title} complete`}
      >
        <Check size={16} strokeWidth={3} />
      </button>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="truncate text-sm font-semibold text-white">{task.title}</h3>
          <PriorityBadge priority={task.priority} />
          <span className="rounded-full bg-panelSoft px-2.5 py-1 text-xs text-slate-300">{task.chain}</span>
        </div>
        <div className="mt-1 flex items-center gap-3 text-xs text-muted">
          <span>{task.project}</span>
          <span>{task.wallet}</span>
          <span>{task.eta}</span>
          <span>{task.impact}</span>
          <span className="text-gold">{task.reward}</span>
        </div>
      </div>
      <button className="flex h-9 items-center gap-2 rounded-xl bg-gold px-4 text-sm font-semibold text-black shadow-gold transition hover:bg-[#FFE866]">
        Go
        <ArrowUpRight size={15} />
      </button>
    </div>
  );
}

function OpportunityRow({ item }) {
  return (
    <div className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-4 py-4 first:pt-0 last:pb-0">
      <div>
        <div className="font-semibold text-white">{item.name}</div>
        <div className="mt-1 text-xs text-muted">
          {item.chain} / {item.funding} raised / {item.effort} effort
        </div>
      </div>
      <StageBadge stage={item.stage} />
      <ScoreBadge score={item.score} />
      <ChevronRight size={17} className="text-muted" />
    </div>
  );
}

function OpportunityCard({ item }) {
  return (
    <Panel className="col-span-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">{item.name}</h3>
          <div className="mt-2 text-sm text-muted">{item.chain} ecosystem</div>
        </div>
        <ScoreBadge score={item.score} />
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        <MiniFact label="Stage" value={item.stage} />
        <MiniFact label="Funding" value={item.funding} />
        <MiniFact label="Effort" value={item.effort} />
      </div>
      <button className="mt-6 flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-gold/35 bg-gold/10 text-sm font-semibold text-gold transition hover:bg-gold hover:text-black">
        View Details
        <ArrowUpRight size={16} />
      </button>
    </Panel>
  );
}

function WalletActivity({ wallet }) {
  return (
    <div className="rounded-xl border border-line bg-ink/35 p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white">{wallet.label}</div>
          <div className="mt-1 text-xs text-muted">{wallet.address}</div>
        </div>
        <ScoreBadge score={wallet.score} />
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-panelSoft">
        <div className="h-full rounded-full bg-gradient-to-r from-gold to-success" style={{ width: `${wallet.score}%` }} />
      </div>
    </div>
  );
}

function ProgressTile({ icon: Icon, label, value, progress }) {
  return (
    <div className="rounded-xl border border-line bg-ink/35 p-4">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold">
          <Icon size={19} />
        </div>
        <span className="text-xs font-semibold text-success">{progress}%</span>
      </div>
      <div className="text-xl font-semibold text-white">{value}</div>
      <div className="mt-1 text-xs text-muted">{label}</div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-panelSoft">
        <div className="h-full rounded-full bg-gold" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

function TaskTableRow({ task }) {
  return (
    <div className="grid grid-cols-[48px_1.7fr_1fr_1fr_1fr] items-center border-t border-line bg-ink/35 px-4 py-4 text-sm">
      <div>
        <button
          className={classNames(
            "flex h-6 w-6 items-center justify-center rounded-lg border",
            task.status === "Done" ? "border-gold bg-gold text-black" : "border-line bg-panel text-transparent",
          )}
          aria-label={`${task.title} done`}
        >
          <Check size={14} strokeWidth={3} />
        </button>
      </div>
      <div className="font-medium text-white">{task.title}</div>
      <div className="text-slate-300">{task.wallet}</div>
      <div>
        <StatusBadge status={task.status} />
      </div>
      <div className="text-muted">{task.due}</div>
    </div>
  );
}

function TextField({ label, value, onChange, type = "text", prefix, icon: Icon, className }) {
  return (
    <label className={className}>
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted">{label}</span>
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />}
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">
            {prefix}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={classNames(
            "h-11 w-full rounded-xl border border-line bg-ink/50 px-4 text-sm text-white outline-none transition placeholder:text-muted focus:border-gold/70 focus:ring-4 focus:ring-gold/10",
            Icon || prefix ? "pl-9" : "",
          )}
        />
      </div>
    </label>
  );
}

function ThemeChoice({ icon: Icon, title, description, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={classNames(
        "rounded-xl border p-5 text-left transition",
        active
          ? "border-gold/70 bg-gold/10 shadow-gold"
          : "border-line bg-ink/35 hover:border-gold/45",
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold">
          <Icon size={21} />
        </div>
        <span
          className={classNames(
            "flex h-6 w-6 items-center justify-center rounded-full border",
            active ? "border-gold bg-gold text-black" : "border-line text-transparent",
          )}
        >
          <Check size={14} strokeWidth={3} />
        </span>
      </div>
      <div className="mt-5 text-base font-semibold text-white">{title}</div>
      <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
    </button>
  );
}

function ToggleRow({ title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-5 rounded-xl border border-line bg-ink/35 p-4">
      <div>
        <div className="text-sm font-semibold text-white">{title}</div>
        <p className="mt-1 text-sm leading-5 text-muted">{description}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={classNames(
          "relative h-7 w-12 shrink-0 rounded-full border transition",
          checked ? "border-gold bg-gold" : "border-line bg-panelSoft",
        )}
        aria-pressed={checked}
      >
        <span
          className={classNames(
            "absolute top-1 h-5 w-5 rounded-full bg-white shadow-card transition",
            checked ? "left-6" : "left-1",
          )}
        />
      </button>
    </div>
  );
}

function FilterSelect({ label, options }) {
  return (
    <label className="col-span-3">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted">{label}</span>
      <select className="h-11 w-full rounded-xl border border-line bg-ink/50 px-3 text-sm text-white outline-none focus:border-gold/70 focus:ring-4 focus:ring-gold/10">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function Tabs({ tabs, activeTab, onChange }) {
  return (
    <div className="inline-flex rounded-xl border border-line bg-ink/45 p-1">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={classNames(
            "h-9 rounded-lg px-4 text-sm font-semibold transition",
            activeTab === tab ? "bg-gold text-black" : "text-slate-300 hover:text-white",
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

function SectionHeader({ icon: Icon, title, meta, action, compact }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div
          className={classNames(
            "flex items-center justify-center rounded-xl bg-gold/10 text-gold",
            compact ? "h-9 w-9" : "h-10 w-10",
          )}
        >
          <Icon size={compact ? 17 : 19} />
        </div>
        <div>
          <h2 className={classNames("font-semibold text-white", compact ? "text-base" : "text-lg")}>{title}</h2>
          {meta && <div className="mt-0.5 text-xs text-muted">{meta}</div>}
        </div>
      </div>
      {action && (
        <button className="flex h-9 items-center gap-2 rounded-xl border border-line bg-panelSoft px-3 text-sm font-semibold text-white hover:border-gold/50">
          {action}
          <ChevronRight size={15} />
        </button>
      )}
    </div>
  );
}

function Panel({ children, className, style }) {
  return (
    <div className={classNames("rounded-xl border border-line/80 bg-panel p-5 shadow-card", className)} style={style}>
      {children}
    </div>
  );
}

function MetricPill({ label, value }) {
  return (
    <div className="rounded-xl border border-line bg-panel px-4 py-2 text-right">
      <div className="text-xs text-muted">{label}</div>
      <div className="mt-0.5 text-sm font-semibold text-white">{value}</div>
    </div>
  );
}

function ScoreBadge({ score }) {
  return (
    <span className="inline-flex min-w-12 items-center justify-center rounded-full bg-gold/10 px-2.5 py-1 text-xs font-bold text-gold">
      {score}
    </span>
  );
}

function StageBadge({ stage }) {
  const styles = {
    Early: "bg-success/10 text-success",
    Mid: "bg-cyan/10 text-cyan",
    Late: "bg-danger/10 text-danger",
  };

  return (
    <span className={classNames("rounded-full px-2.5 py-1 text-xs font-semibold", styles[stage])}>{stage}</span>
  );
}

function PriorityBadge({ priority }) {
  const styles = {
    High: "bg-danger/10 text-danger",
    Medium: "bg-gold/10 text-gold",
    Low: "bg-cyan/10 text-cyan",
  };

  return (
    <span className={classNames("rounded-full px-2.5 py-1 text-xs font-semibold", styles[priority])}>
      {priority}
    </span>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Done: "bg-success/10 text-success",
    Queued: "bg-cyan/10 text-cyan",
    Open: "bg-gold/10 text-gold",
    Blocked: "bg-danger/10 text-danger",
  };

  return (
    <span className={classNames("rounded-full px-2.5 py-1 text-xs font-semibold", styles[status])}>{status}</span>
  );
}

function MiniFact({ label, value }) {
  return (
    <div className="rounded-xl border border-line bg-ink/35 p-3">
      <div className="text-xs text-muted">{label}</div>
      <div className="mt-1 text-sm font-semibold text-white">{value}</div>
    </div>
  );
}

function DetailMetric({ label, value }) {
  return (
    <div className="rounded-xl border border-line bg-ink/35 p-4">
      <div className="text-xs text-muted">{label}</div>
      <div className="mt-2 text-xl font-semibold text-white">{value}</div>
    </div>
  );
}

function QualityBar({ label, value }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-slate-300">{label}</span>
        <span className="font-semibold text-white">{Math.round(value)}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-panelSoft">
        <div className="h-full rounded-full bg-gradient-to-r from-gold to-success" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-xl border border-line bg-panel px-4 py-3 shadow-card">
      <div className="mb-2 text-sm font-semibold text-white">{label}</div>
      {payload.map((item) => (
        <div key={item.dataKey} className="flex min-w-32 items-center justify-between gap-5 text-xs">
          <span className="capitalize text-muted">{item.dataKey}</span>
          <span className="font-semibold text-white">${item.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

export default App;
