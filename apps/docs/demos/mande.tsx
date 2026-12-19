"use client";
import { useState, type ComponentType, type ReactNode } from "react";
import {
  Accordion, Button, Calendar, Checkbox, Dialog, Form, Input, Logo, Popover, Radio, SectionHeading, Select, Sheet, Skeleton, StatusBadge, Switch, Table, Tabs, Textarea,
  MandeAccountMenu, MandeBreadcrumbs, MandeCartLink, MandeDashboardFrame, MandeDashboardSidebar, MandeJobCard, MandeJobCardSkeleton, MandeListPrice, MandeNotificationsList,
  MandeOverviewCard, MandePlatformErrorView, MandeResponsiveTabs, MandeShopFooter, MandeShopHeader, MandeShopProductCard, MandeTopbarControls, MandeUserAvatar,
} from "@majeurs/mande";
// Live demos for the Mande system. Key = component name. Each demo is a client component with realistic sample data.

const Stack = ({ children, gap = 16 }: { children: ReactNode; gap?: number }) => <div style={{ display: "flex", flexDirection: "column", gap, alignItems: "flex-start" }}>{children}</div>;
const Row = ({ children, gap = 12 }: { children: ReactNode; gap?: number }) => <div style={{ display: "flex", flexWrap: "wrap", gap, alignItems: "center" }}>{children}</div>;
const Label = ({ children }: { children: ReactNode }) => <p style={{ margin: "0 0 6px", fontSize: 12, color: "var(--muted-foreground)" }}>{children}</p>;

const ORDERS = [
  { id: "MD-2041", customer: "Adaeze Okonkwo", item: "Iroko dining table", status: "Delivered", total: "₦450,000" },
  { id: "MD-2040", customer: "Tunde Balogun", item: "Ankara accent chair x4", status: "In progress", total: "₦320,000" },
  { id: "MD-2039", customer: "Studio Ife", item: "Walnut shelving unit", status: "Shipped", total: "₦185,500" },
  { id: "MD-2038", customer: "Kemi Adeyemi", item: "Rattan bed frame", status: "Cancelled", total: "₦280,000" },
  { id: "MD-2037", customer: "Obi Interiors", item: "Mahogany wardrobe", status: "Delivered", total: "₦690,000" },
  { id: "MD-2036", customer: "Zainab Musa", item: "Teak coffee table", status: "In progress", total: "₦135,250" },
];
const TONE = { Delivered: "green", "In progress": "amber", Shipped: "blue", Cancelled: "red" } as const;

const NAV = [
  { label: "Overview", icon: "dash" as const, isActive: true, href: "#" },
  { label: "Jobs", icon: "brief" as const, badge: 3, href: "#", children: [{ label: "Open jobs", href: "#" }, { label: "Completed", href: "#" }] },
  { label: "Earnings", icon: "wallet" as const, href: "#" },
  { label: "Customers", icon: "users" as const, href: "#" },
];

const NOTES = [
  { id: 1, message: "Chinedu Eze accepted your quote for the Iroko dining table.", timestamp: "2h ago", isRead: false, avatarName: "Chinedu Eze" },
  { id: 2, message: "Your payout of ₦450,000 is on its way.", timestamp: "Yesterday", isRead: false, link: { label: "View payout" } },
  { id: 3, message: "New job near Ikeja: 6-seater dining set.", timestamp: "2 days ago", isRead: true },
  { id: 4, message: "Ngozi Umeh left a 5-star review.", timestamp: "Last week", isRead: true, avatarName: "Ngozi Umeh" },
];

function OpenButton({ label, onClick }: { label: string; onClick: () => void }) {
  return <Button onClick={onClick}>{label}</Button>;
}

const SheetDemo = () => {
  const [side, setSide] = useState<"left" | "right" | "top" | "bottom" | null>(null);
  return (
    <Stack>
      <Row>
        <OpenButton label="Open sheet" onClick={() => setSide("right")} />
        <Button variant="outline" onClick={() => setSide("left")}>Open sheet from left</Button>
        <Button variant="outline" onClick={() => setSide("bottom")}>Open sheet from bottom</Button>
      </Row>
      <Sheet open={side !== null} side={side ?? "right"} onClose={() => setSide(null)} title="Filter jobs">
        <Stack>
          <Select placeholder="Category" options={[{ value: "beds", label: "Beds" }, { value: "tables", label: "Tables" }, { value: "chairs", label: "Chairs" }]} />
          <Radio aria-label="Sort" defaultValue="new" options={[{ value: "new", label: "Newest" }, { value: "pay", label: "Highest pay" }]} />
          <Button onClick={() => setSide(null)}>Apply filters</Button>
        </Stack>
      </Sheet>
    </Stack>
  );
};

const DialogDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <OpenButton label="Open dialog" onClick={() => setOpen(true)} />
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Accept this job?"
        description="Iroko dining table for 8, delivery to Lekki within 3 weeks. You will earn ₦450,000."
        footer={<><Button variant="outline" onClick={() => setOpen(false)}>Not now</Button><Button onClick={() => setOpen(false)}>Accept job</Button></>}
      >
        <Checkbox label="I have the materials in stock" />
      </Dialog>
    </>
  );
};

const CalendarDemo = () => {
  const [d, setD] = useState<Date | null>(null);
  return (
    <Stack>
      <Calendar onChange={setD} />
      <p style={{ margin: 0, fontSize: 14 }}>{d ? `Selected: ${d.toLocaleDateString("en-NG", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}` : "Pick a delivery date"}</p>
    </Stack>
  );
};

const TopbarDemo = () => {
  const [bell, setBell] = useState(false);
  return (
    <Stack>
      <MandeTopbarControls name="Chidi Nwosu" hasUnread bellOpen={bell} onBellClick={() => setBell(!bell)} />
      <MandeTopbarControls mobile name="Chidi Nwosu" />
    </Stack>
  );
};

export const demos: Record<string, ComponentType> = {
  Button: () => (
    <Stack>
      <Row><Button>Save changes</Button><Button variant="secondary">Reject</Button><Button variant="outline">Cancel</Button><Button variant="ghost">Skip</Button></Row>
      <Row><Button size="sm">Small</Button><Button disabled>Disabled</Button><Button variant="outline" href="#">View jobs</Button></Row>
    </Stack>
  ),
  Table: () => (
    <Table
      columns={[
        { key: "id", header: "Order" },
        { key: "customer", header: "Customer" },
        { key: "item", header: "Item" },
        { key: "status", header: "Status", cell: (r) => <StatusBadge label={String(r.status)} tone={TONE[r.status as keyof typeof TONE]} /> },
        { key: "total", header: "Total" },
      ]}
      rows={ORDERS}
      rowsPerPage={4}
      searchPlaceholder="Search orders"
      filter={{ label: "Status", field: "status", options: ["Delivered", "In progress", "Shipped", "Cancelled"] }}
      toolbarAction={<Button size="sm">Export</Button>}
    />
  ),
  Form: () => (
    <Form
      title="Request a quote"
      description="Tell us what you need built."
      submitLabel="Send request"
      fields={[
        { name: "first", label: "First name", required: true, placeholder: "Adaeze" },
        { name: "last", label: "Last name", required: true, placeholder: "Okonkwo" },
        { name: "email", type: "email", label: "Email", required: true, placeholder: "adaeze@example.com" },
        { name: "piece", type: "select", label: "Piece", options: [{ value: "bed", label: "Bed frame" }, { value: "table", label: "Dining table" }] },
        { name: "notes", type: "textarea", label: "Notes", rows: 3 },
      ]}
      rowPairs={[["first", "last"]]}
    />
  ),
  StatusBadge: () => (
    <Stack>
      <Row><StatusBadge label="Delivered" tone="green" /><StatusBadge label="In progress" tone="amber" /><StatusBadge label="Cancelled" tone="red" /><StatusBadge label="Draft" /></Row>
      <Row><StatusBadge variant="pill" label="Delivered" tone="green" /><StatusBadge variant="pill" label="Shipped" tone="blue" /><StatusBadge variant="pill" label="Review" tone="indigo" /><StatusBadge variant="pill" label="Pending" tone="amber" /></Row>
    </Stack>
  ),
  SectionHeading: () => (
    <Stack><SectionHeading as="h2">Open jobs near you</SectionHeading><SectionHeading>Recently completed</SectionHeading></Stack>
  ),
  Logo: () => (
    <Row gap={32}>
      <Logo width={140} />
      <div style={{ background: "#0c4d2b", padding: 16, borderRadius: 8 }}><Logo variant="white" width={140} /></div>
      <Logo format="text" size={18} />
    </Row>
  ),
  Input: () => (
    <Stack>
      <Input placeholder="Email address" type="email" aria-label="Email" />
      <Input icon={<span>₦</span>} placeholder="Budget" aria-label="Budget" />
      <Input invalid defaultValue="not-an-email" aria-label="Invalid email" />
      <Input disabled placeholder="Disabled" aria-label="Disabled" />
    </Stack>
  ),
  Textarea: () => (
    <Stack><Textarea placeholder="Describe the finish you want" aria-label="Notes" /><Textarea invalid defaultValue="Too short" rows={2} aria-label="Invalid notes" /></Stack>
  ),
  Checkbox: () => (
    <Stack gap={8}><Checkbox label="Send me job alerts" defaultChecked /><Checkbox label="Share my workshop address" /><Checkbox label="Disabled" disabled /></Stack>
  ),
  Radio: () => {
    const [v, setV] = useState("pickup");
    return (
      <Stack>
        <Radio aria-label="Delivery" value={v} onChange={setV} options={[{ value: "pickup", label: "Collect from the workshop" }, { value: "lagos", label: "Delivery within Lagos" }, { value: "nationwide", label: "Nationwide shipping", disabled: true }]} />
        <p style={{ margin: 0, fontSize: 13 }}>Chosen: {v}</p>
      </Stack>
    );
  },
  Switch: () => {
    const [on, setOn] = useState(true);
    return (
      <Stack gap={12}>
        <Row><Switch label="Notifications" checked={on} onChange={setOn} /><span style={{ fontSize: 14 }}>Notifications are {on ? "on" : "off"}</span></Row>
        <Row><Switch label="Auto-reply" /><span style={{ fontSize: 14 }}>Auto-reply</span></Row>
        <Row><Switch label="Disabled" disabled /><span style={{ fontSize: 14 }}>Disabled</span></Row>
      </Stack>
    );
  },
  Select: () => (
    <Stack>
      <Select aria-label="Category" placeholder="Choose a category" options={[{ value: "beds", label: "Beds" }, { value: "tables", label: "Dining tables" }, { value: "chairs", label: "Chairs" }]} />
      <Select aria-label="Required" invalid placeholder="Required" options={[]} />
    </Stack>
  ),
  Skeleton: () => (
    <Row gap={16}><Skeleton width={44} height={44} circle /><div style={{ display: "grid", gap: 8, width: 240 }}><Skeleton height={14} /><Skeleton height={14} width="60%" /></div></Row>
  ),
  Dialog: DialogDemo,
  Sheet: SheetDemo,
  Accordion: () => (
    <div style={{ width: "100%", maxWidth: 480 }}>
      <Accordion
        items={[
          { title: "How long does a custom piece take?", content: "Most pieces ship in 3 to 6 weeks, depending on the wood and the finish." },
          { title: "Do you deliver outside Lagos?", content: "Yes. We deliver to Abuja, Port Harcourt, Ibadan and Enugu; freight is quoted at checkout." },
          { title: "Can I pay in instalments?", content: "Orders above ₦300,000 can be split into three payments." },
        ]}
      />
    </div>
  ),
  Popover: () => (
    <Row gap={24}>
      <Popover trigger={<Button variant="outline">Filters</Button>}>
        <Stack gap={10}><span>Status: any</span><span>Date: last 30 days</span><Checkbox label="Only my jobs" /></Stack>
      </Popover>
      <Popover trigger={<Button>Share</Button>}>Link copied to your clipboard.</Popover>
    </Row>
  ),
  Calendar: CalendarDemo,
  Tabs: () => (
    <Stack gap={24}>
      <div style={{ width: "100%", maxWidth: 480 }}>
        <Tabs tabs={[{ value: "overview", label: "Overview", content: "12 open jobs, 4 awaiting your quote." }, { value: "orders", label: "Orders", content: "6 orders in production this week." }, { value: "reviews", label: "Reviews", content: "4.8 average from 63 reviews." }]} />
      </div>
      <Tabs variant="pill" tabs={[{ value: "a", label: "Monthly", content: "₦1,240,000 earned" }, { value: "b", label: "Yearly", content: "₦13,780,000 earned" }]} />
    </Stack>
  ),
  MandeUserAvatar: () => (
    <Row><MandeUserAvatar name="Adaeze Okonkwo" /><MandeUserAvatar name="Tunde Balogun" size={48} fontSize={16} /><MandeUserAvatar name="Kemi" size={28} fontSize={12} /></Row>
  ),
  MandeDashboardSidebar: () => (
    <div style={{ height: 460, display: "flex" }}>
      <MandeDashboardSidebar items={NAV} platformName="Manufacturer" onNavigate={(i) => i.href === "#" && undefined} />
    </div>
  ),
  MandeTopbarControls: TopbarDemo,
  MandeDashboardFrame: () => (
    <div style={{ height: 460, overflow: "hidden", border: "1px solid var(--border)", borderRadius: 10 }}>
      <MandeDashboardFrame
        height={460}
        sidebar={<MandeDashboardSidebar items={NAV} platformName="Manufacturer" />}
        topbar={<MandeTopbarControls name="Chidi Nwosu" hasUnread />}
      >
        <SectionHeading as="h2">Welcome back, Chidi</SectionHeading>
        <p style={{ fontSize: 14 }}>You have 3 jobs waiting for a quote.</p>
      </MandeDashboardFrame>
    </div>
  ),
  MandeJobCard: () => (
    <Row gap={16}>
      <div style={{ width: 280 }}><MandeJobCard title="Iroko dining table for 8" meta="Lekki, Lagos" description="Solid iroko, matte finish, seats eight." price={450000} duration="3 weeks" trailing={<Button size="sm">Quote</Button>} /></div>
      <div style={{ width: 280 }}><MandeJobCard title="Rattan bed frame, queen" meta="Ikeja, Lagos" description="Hand-woven rattan headboard." price={280000} duration="2 weeks" trailing={<Button size="sm" variant="outline">View</Button>} /></div>
    </Row>
  ),
  MandeJobCardSkeleton: () => <div style={{ width: 280 }}><MandeJobCardSkeleton /></div>,
  MandeListPrice: () => (
    <Row gap={24}><MandeListPrice listPrice={450000} discountPercent={15} /><MandeListPrice listPrice={185500} /></Row>
  ),
  MandeNotificationsList: () => (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <MandeNotificationsList items={NOTES} footer={<p style={{ margin: "12px 0 0", fontSize: 12, textAlign: "center" }}>See all notifications</p>} />
    </div>
  ),
  MandeOverviewCard: () => (
    <Row gap={16}>
      <div style={{ width: 260 }}><MandeOverviewCard label="Earnings" value="₦1.24M" icon="wallet" detail={{ label: "Pending", value: "₦200k", tone: "amber" }} href="#" linkLabel="View earnings" /></div>
      <div style={{ width: 260 }}><MandeOverviewCard label="Open jobs" value="12" icon="brief" detail={{ label: "New today", value: "3", tone: "green" }} href="#" linkLabel="View jobs" /></div>
      <div style={{ width: 260 }}><MandeOverviewCard label="Customers" value="—" icon="users" loading /></div>
    </Row>
  ),
  MandePlatformErrorView: () => (
    <MandePlatformErrorView platformName="Manufacturer" errorName="Error" message="Could not load your jobs." digest="2841" stack={"Error: Could not load your jobs\n    at loadJobs (jobs.ts:42:11)"} showReset onReset={() => undefined} onReload={() => undefined} />
  ),
  MandeResponsiveTabs: () => (
    <Stack gap={32}>
      <div style={{ width: "100%" }}>
        <MandeResponsiveTabs label="Account sections" tabs={[{ value: "profile", label: "Profile", panel: "Your workshop profile." }, { value: "billing", label: "Billing", panel: "Payout account: GTBank ••••4821." }, { value: "team", label: "Team", panel: "3 carpenters, 1 finisher." }]} />
      </div>
      <MandeResponsiveTabs variant="segmented" label="Period" tabs={[{ value: "w", label: "Week", panel: "₦310,000" }, { value: "m", label: "Month", panel: "₦1,240,000" }]} />
    </Stack>
  ),
  MandeBreadcrumbs: () => <MandeBreadcrumbs items={[{ label: "Home", href: "#" }, { label: "Dining", href: "#" }, { label: "Iroko dining table" }]} />,
  MandeAccountMenu: () => (
    <Row gap={24}><MandeAccountMenu customer={{ firstName: "Adaeze", lastName: "Okonkwo" }} /><MandeAccountMenu /></Row>
  ),
  MandeCartLink: () => <Row gap={24}><MandeCartLink count={3} /><MandeCartLink /></Row>,
  MandeShopHeader: () => <MandeShopHeader cartCount={2} customer={{ firstName: "Adaeze", lastName: "Okonkwo" }} />,
  MandeShopFooter: () => (
    <MandeShopFooter description="Mande connects you with Nigerian makers." links={[{ label: "Sell on Mande" }, { label: "Help" }, { label: "Privacy" }]} />
  ),
  MandeShopProductCard: () => (
    <Row gap={16}>
      <div style={{ width: 240 }}><MandeShopProductCard title="Iroko dining table" seller="Ife Woodworks" priceKobo={45000000} rating={{ average: 4.8, count: 63 }} stock={5} /></div>
      <div style={{ width: 240 }}><MandeShopProductCard title="Ankara accent chair" seller="Studio Ife" priceKobo={8500000} priceMaxKobo={12000000} wishlisted inCart /></div>
    </Row>
  ),
};

export function Demo({ name }: { name: string }) {
  const D = demos[name];
  return D ? <D /> : <p style={{ opacity: 0.6 }}>No live demo for {name} yet.</p>;
}
