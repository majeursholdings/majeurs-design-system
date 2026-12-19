"use client";
import { cx } from "../../lib/cx";
import { Icon, type IconName } from "../../lib/icons";
import { Logo } from "../Logo/Logo";

export type InternalRole = "superadmin" | "sales" | "production";
export type NavKey =
  | "dashboard" | "quotes" | "clients" | "prospects" | "finance" | "invoices" | "productionLog" | "jobCards" | "machines"
  | "inventory" | "requests" | "suppliers" | "purchaseOrders" | "pricing" | "costs" | "staff" | "team" | "aiAgent" | "activityLog" | "support";

/** key -> [full label, short label (tab bar), icon] */
export const NAV: Record<NavKey, [string, string, IconName]> = {
  dashboard: ["Dashboard", "Home", "dashboard"], quotes: ["Quotes", "Quotes", "file"], clients: ["Clients", "Clients", "users"], prospects: ["Prospects", "Prospects", "userSearch"],
  finance: ["Revenue & expenses", "Finance", "trending"], invoices: ["Invoices", "Invoices", "receipt"], productionLog: ["Production log", "Production log", "wrench"],
  jobCards: ["Job cards", "Job cards", "armchair"], machines: ["Machines", "Machines", "cog"], inventory: ["Inventory & parts", "Stock", "pkg"],
  requests: ["Cost requests", "Requests", "msg"], suppliers: ["Suppliers", "Suppliers", "truck"], purchaseOrders: ["Purchase orders", "POs", "bag"],
  pricing: ["Pricing & margins", "Pricing", "tag"], costs: ["Cost rates", "Costs", "calc"], staff: ["Staff", "Staff", "userPlus"], team: ["Team & access", "Team", "shield"],
  aiAgent: ["AI agent", "AI agent", "bot"], activityLog: ["Activity log", "Activity", "history"], support: ["Support", "Support", "buoy"],
};

const GROUPS: [string, NavKey[]][] = [
  ["", ["dashboard"]], ["Sales", ["quotes", "prospects", "clients"]], ["Finance", ["finance", "invoices"]], ["Production", ["productionLog", "jobCards", "machines"]],
  ["Stock & purchasing", ["inventory", "requests", "suppliers", "purchaseOrders"]], ["Admin", ["pricing", "costs", "staff", "team", "aiAgent", "activityLog"]], ["Help", ["support"]],
];

const ROLES: Record<InternalRole, { allowed: NavKey[] | null; tabs: NavKey[] }> = {
  superadmin: { allowed: null, tabs: ["dashboard", "quotes", "finance", "productionLog"] },
  sales: { allowed: ["dashboard", "quotes", "prospects", "clients", "jobCards", "support"], tabs: ["dashboard", "quotes", "clients", "jobCards"] },
  production: { allowed: ["dashboard", "productionLog", "jobCards", "machines", "inventory", "support"], tabs: ["dashboard", "productionLog", "jobCards", "inventory"] },
};

export function navFor(role: InternalRole) {
  const r = ROLES[role] ?? ROLES.superadmin;
  const groups = GROUPS.map(([label, keys]) => ({ label, keys: keys.filter((k) => !r.allowed || r.allowed.includes(k)) })).filter((g) => g.keys.length);
  return { groups, tabs: r.tabs };
}

export function initials(name: string): string {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

export function NavLink({ k, active, count, collapsed, large, onNavigate }: { k: NavKey; active: boolean; count?: number; collapsed?: boolean; large?: boolean; onNavigate?: (k: NavKey) => void }) {
  const it = NAV[k];
  return (
    <a
      href="#"
      title={it[0]}
      aria-current={active ? "page" : undefined}
      className={cx("mji-nav__link", large && "mji-nav__link--lg", collapsed && "mji-nav__link--c")}
      onClick={(e) => {
        e.preventDefault();
        onNavigate?.(k);
      }}
    >
      <Icon name={it[2]} size={20} />
      <span className={cx("mji-nav__label", collapsed && "mji-sr")}>{it[0]}</span>
      {count && count > 0 ? (
        <span aria-label={`${count} waiting`} className={cx("mji-nav__count", collapsed && "mji-nav__count--c")}>
          {count}
        </span>
      ) : null}
    </a>
  );
}

export function SidebarFooter({ userName, userRole, collapsed, dark, onToggleDark, onSignOut }: { userName: string; userRole: string; collapsed?: boolean; dark: boolean; onToggleDark: (v: boolean) => void; onSignOut?: () => void }) {
  const c = !!collapsed;
  return (
    <div className="mji-sf">
      <div className="mji-sf__links">
        <a href="#" title="Settings" className={cx("mji-nav__link", c && "mji-nav__link--c")} onClick={(e) => e.preventDefault()}>
          <Icon name="settings" size={20} />
          <span className={cx("mji-nav__label", c && "mji-sr")}>Settings</span>
        </a>
        <button type="button" role="switch" aria-checked={dark} title="Dark mode" className={cx("mji-nav__link", "mji-sf__switch", c && "mji-nav__link--c")} onClick={() => onToggleDark(!dark)}>
          <Icon name={dark ? "moon" : "sun"} size={20} />
          <span className={cx("mji-nav__label", c && "mji-sr")}>Dark mode</span>
          {!c ? (
            <span className="mji-sw" aria-hidden="true">
              <span className="mji-sw__knob" />
            </span>
          ) : null}
        </button>
      </div>
      <div className={cx("mji-sf__user", c && "mji-sf__user--c")}>
        <span className="mji-avatar" aria-hidden="true">{initials(userName)}</span>
        <div className={cx("mji-sf__who", c && "mji-sr")}>
          <span className="mji-sf__name">{userName}</span>
          <span className="mji-sf__role">{userRole}</span>
        </div>
        <button type="button" aria-label="Sign out" title="Sign out" className="mji-iconbtn mji-iconbtn--lg" onClick={onSignOut}>
          <Icon name="logout" size={20} />
        </button>
      </div>
    </div>
  );
}

export function Wordmark() {
  return <Logo variant="wordmark" size={104} className="mji-wordmark" />;
}
export { Logo };
