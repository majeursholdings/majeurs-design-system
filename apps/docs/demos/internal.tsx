"use client";
import { useState, type ComponentType, type ReactNode } from "react";
import {
  Accordion, Button, Calendar, Checkbox, Dialog, Form, Input, InternalBadge, InternalCard, InternalDatePicker, InternalDrawer,
  InternalFollowUpMenu, InternalInput, InternalMobileNav, InternalModal, InternalOverviewCard, InternalPageTitle, InternalPageWrapper,
  InternalPasswordChecklist, InternalProgressOverlay, InternalQuoteLineItem, InternalSegmentedControl, InternalSidebar,
  InternalStockIndicator, InternalThemeToggle, Logo, Popover, Radio, Select, Sheet, Skeleton, StatusBadge, Switch, Table, Tabs, Textarea,
} from "@majeurs/internal";

// Live demos for the Internal tool system. Key = component name. Each demo is a client component with realistic sample data.
const Stack = ({ children, gap = 16 }: { children: ReactNode; gap?: number }) => <div style={{ display: "flex", flexDirection: "column", gap }}>{children}</div>;
const Row = ({ children, gap = 12 }: { children: ReactNode; gap?: number }) => <div style={{ display: "flex", flexWrap: "wrap", gap, alignItems: "center" }}>{children}</div>;
const Cap = ({ children }: { children: ReactNode }) => <p style={{ margin: "0 0 8px", fontSize: 12, letterSpacing: 1, textTransform: "uppercase", opacity: 0.6 }}>{children}</p>;

const DemoShell = ({ children }: { children: ReactNode }) => <div style={{ position: "relative", minHeight: 480 }}>{children}</div>;

type Quote = { id: string; client: string; piece: string; total: string; status: string };
const quotes: Quote[] = [
  { id: "Q-1042", client: "Adaeze Okafor", piece: "Ikoyi Lounge Chair x4", total: "₦2,444,715.72", status: "Sent" },
  { id: "Q-1041", client: "Tunde Bakare", piece: "Lekki Dining Table", total: "₦1,420,000.00", status: "Approved" },
  { id: "Q-1040", client: "Ngozi Eze", piece: "Yaba Bar Stool x6", total: "₦1,107,000.00", status: "Draft" },
  { id: "Q-1039", client: "Chidi Nwosu", piece: "Surulere Office Desk", total: "₦684,500.00", status: "Expired" },
  { id: "Q-1038", client: "Folake Adeyemi", piece: "Victoria Island Sofa", total: "₦1,980,000.00", status: "Sent" },
  { id: "Q-1037", client: "Ibrahim Musa", piece: "Wuse Wardrobe", total: "₦932,250.00", status: "Approved" },
];
const tone = (s: string) => (s === "Approved" ? "success" : s === "Sent" ? "info" : s === "Expired" ? "danger" : "neutral") as "success" | "info" | "danger" | "neutral";

function Trigger({ label, children }: { label: string; children: (open: boolean, set: (v: boolean) => void) => ReactNode }) {
  const [open, set] = useState(false);
  return (
    <Stack>
      <Row>
        <Button variant="primary" onClick={() => set(true)}>{label}</Button>
      </Row>
      {children(open, set)}
    </Stack>
  );
}

export const demos: Record<string, ComponentType> = {
  Accordion: () => (
    <Accordion
      defaultValue={0}
      items={[
        { title: "How is a quote priced?", content: "Parts at cost, labour at the workshop rate, then the markup for the client tier." },
        { title: "When does a quote expire?", content: "Fourteen days after it is sent, unless the timber price moves by more than 5%." },
        { title: "Can a client change the finish?", content: "Yes, until the job card is released to the workshop floor." },
      ]}
    />
  ),
  Button: () => (
    <Stack>
      <Row>
        <Button variant="primary">Create quote</Button>
        <Button variant="secondary">Save draft</Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="danger">Reject</Button>
        <Button variant="dangerSolid">Delete</Button>
      </Row>
      <Row>
        <Button variant="primary" size="sm">Small</Button>
        <Button variant="secondary" size="sm">Small</Button>
        <Button variant="primary" disabled>Disabled</Button>
        <Button variant="secondary" href="#">As a link</Button>
      </Row>
    </Stack>
  ),
  Calendar: () => {
    const [d, setD] = useState<Date | null>(null);
    const today = new Date();
    return (
      <Stack>
        <Calendar onChange={setD} min={new Date(today.getFullYear() - 1, 0, 1)} />
        <p style={{ margin: 0 }}>{d ? `Delivery date: ${d.toLocaleDateString("en-NG", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}` : "Pick a delivery date."}</p>
      </Stack>
    );
  },
  Checkbox: () => (
    <Stack gap={10}>
      <Checkbox label="Send the client a copy" defaultChecked />
      <Checkbox label="Attach the cutting list" />
      <Checkbox label="Locked after approval" disabled />
    </Stack>
  ),
  Dialog: () => (
    <Trigger label="Open dialog">
      {(open, set) => (
        <Dialog
          open={open}
          onClose={() => set(false)}
          title="Rename quote"
          description="The client sees this name on the PDF."
          footer={<><Button variant="secondary" onClick={() => set(false)}>Cancel</Button><Button variant="primary" onClick={() => set(false)}>Save</Button></>}
        >
          <Input defaultValue="Ikoyi Lounge Chair x4" aria-label="Quote name" />
        </Dialog>
      )}
    </Trigger>
  ),
  Form: () => (
    <Form
      title="New client"
      description="Used on quotes and invoices."
      submitLabel="Save client"
      fields={[
        { name: "name", label: "Full name", required: true, placeholder: "Adaeze Okafor" },
        { name: "phone", label: "Phone", type: "tel", placeholder: "0803 555 0142" },
        { name: "tier", label: "Client tier", options: [{ value: "retail", label: "Retail" }, { value: "trade", label: "Trade" }, { value: "contract", label: "Contract" }] },
        { name: "notes", label: "Notes", type: "textarea", rows: 3 },
      ]}
    />
  ),
  Input: () => (
    <Stack>
      <Input placeholder="Client name" aria-label="Client name" />
      <Input defaultValue="not-an-email" invalid aria-label="Email" />
      <Input placeholder="Disabled" disabled aria-label="Disabled" />
    </Stack>
  ),
  InternalBadge: () => (
    <Stack>
      <Row>
        <InternalBadge>Draft</InternalBadge>
        <InternalBadge variant="info">Sent</InternalBadge>
        <InternalBadge variant="success">Approved</InternalBadge>
        <InternalBadge variant="warning">Pending</InternalBadge>
        <InternalBadge variant="danger">Overdue</InternalBadge>
      </Row>
      <Row>
        <InternalBadge chip variant="info">Trade</InternalBadge>
        <InternalBadge chip variant="success">Paid</InternalBadge>
      </Row>
    </Stack>
  ),
  InternalCard: () => (
    <Stack>
      <InternalCard title="Quote Q-1042" actions={<Button size="sm" variant="secondary">Edit</Button>}>
        <p style={{ margin: 0 }}>Ikoyi Lounge Chair x4 for Adaeze Okafor. Total ₦2,444,715.72.</p>
      </InternalCard>
      <InternalCard title="Recent quotes" flush>
        <p style={{ margin: 0, padding: 16 }}>A flush card lets a table run edge to edge.</p>
      </InternalCard>
    </Stack>
  ),
  InternalDatePicker: () => {
    const [v, setV] = useState("");
    return (
      <Stack>
        <InternalDatePicker label="Delivery date" hint="Pick a working day" clearable onChange={setV} />
        <p style={{ margin: 0 }}>Value: {v || "none"}</p>
        <InternalDatePicker label="Client birthday" mode="day-month" />
      </Stack>
    );
  },
  InternalDrawer: () => (
    <DemoShell>
      <Trigger label="Open drawer">
        {(open, set) => (
          <InternalDrawer
            open={open}
            contained={false}
            onClose={() => set(false)}
            title="Add supplier"
            description="Timber, fabric and hardware vendors."
            footer={<><Button variant="primary" onClick={() => set(false)}>Save supplier</Button><Button variant="secondary" onClick={() => set(false)}>Cancel</Button></>}
          >
            <InternalInput label="Supplier name" placeholder="Ogun Timber Yard" />
            <InternalInput label="Phone" placeholder="0803 555 0142" />
            <InternalInput label="Category" as="select" options={[{ value: "timber", label: "Timber" }, { value: "fabric", label: "Fabric" }, { value: "hardware", label: "Hardware" }]} />
          </InternalDrawer>
        )}
      </Trigger>
    </DemoShell>
  ),
  InternalFollowUpMenu: () => (
    <div style={{ minHeight: 240 }}>
      <Row>
        <InternalFollowUpMenu client="Adaeze Okafor" email whatsapp phone phoneLabel="0803 555 0142" open={{ label: "View client" }} />
        <InternalFollowUpMenu client="Tunde Bakare" size="md" email phone />
      </Row>
    </div>
  ),
  InternalInput: () => (
    <Stack>
      <InternalInput label="Client name" placeholder="Adaeze Okafor" hint="As it appears on the quote" />
      <InternalInput label="Email" defaultValue="adaeze@" error="Enter a full email address" />
      <InternalInput label="Status" as="select" options={[{ value: "draft", label: "Draft" }, { value: "sent", label: "Sent" }]} />
      <InternalInput label="Notes" as="textarea" rows={3} placeholder="Delivery to Ikoyi, 3rd floor" />
      <InternalInput aria-label="Search quotes" search placeholder="Search quotes" />
    </Stack>
  ),
  InternalMobileNav: () => (
    <InternalMobileNav role="sales" defaultActive="quotes" counts={{ quotes: 3 }} unread={2} height={480}>
      <InternalCard title="Quote Q-1042">
        <p style={{ margin: 0 }}>Ikoyi Lounge Chair x4. Tap More to open the sheet.</p>
      </InternalCard>
    </InternalMobileNav>
  ),
  InternalModal: () => {
    const [kind, setKind] = useState<"confirm" | "dialog" | null>(null);
    return (
      <DemoShell>
        <Row>
          <Button variant="dangerSolid" onClick={() => setKind("confirm")}>Open delete confirm</Button>
          <Button variant="secondary" onClick={() => setKind("dialog")}>Open modal</Button>
        </Row>
        <InternalModal open={kind === "confirm"} contained={false} title="Delete quote Q-1040?" onCancel={() => setKind(null)} onConfirm={() => setKind(null)}>
          This removes the quote for Ngozi Eze. It cannot be undone.
        </InternalModal>
        <InternalModal open={kind === "dialog"} contained={false} kind="dialog" title="Send quote" description="Email the PDF to the client." onClose={() => setKind(null)}>
          <InternalInput label="To" defaultValue="adaeze@example.com" />
          <Row><Button variant="primary" onClick={() => setKind(null)}>Send</Button><Button variant="secondary" onClick={() => setKind(null)}>Cancel</Button></Row>
        </InternalModal>
      </DemoShell>
    );
  },
  InternalOverviewCard: () => (
    <InternalOverviewCard
      aria-label="Sales overview"
      items={[
        { label: "Open quotes", value: "24", note: "6 expire this week", trend: { direction: "up", good: true } },
        { label: "Revenue (Dec)", value: "₦18.4M", exactValue: "₦18,420,500.00", trend: { direction: "up", good: true } },
        { label: "Overdue invoices", value: "5", tone: "danger", trend: { direction: "up", good: false } },
        { label: "Jobs in workshop", value: "11", tone: "warning", trend: { direction: "flat" } },
      ]}
    />
  ),
  InternalPageTitle: () => (
    <InternalPageTitle
      pageTitle="Quotes"
      pageDescription="Everything sent, approved and waiting on a client."
      breadcrumbs={[{ label: "Sales", href: "#" }, { label: "Quotes" }]}
      badge={{ label: "24 open", variant: "info" }}
      actions={<Button variant="primary">New quote</Button>}
    />
  ),
  InternalPageWrapper: () => (
    <InternalPageWrapper>
      <InternalPageTitle pageTitle="Clients" pageDescription="Retail, trade and contract." />
      <InternalCard title="Recent">
        <p style={{ margin: 0 }}>The wrapper sets page padding and a readable max width.</p>
      </InternalCard>
    </InternalPageWrapper>
  ),
  InternalPasswordChecklist: () => {
    const [p, setP] = useState("Ikoyi2026");
    return (
      <Stack>
        <Input type="text" value={p} onChange={(e) => setP(e.target.value)} aria-label="Password" />
        <InternalPasswordChecklist password={p} />
      </Stack>
    );
  },
  InternalProgressOverlay: () => {
    const [open, setOpen] = useState(false);
    const [done, setDone] = useState(0);
    function start() {
      setDone(0);
      setOpen(true);
      let n = 0;
      const t = setInterval(() => {
        n += 140;
        setDone(Math.min(n, 1200));
        if (n >= 1200) {
          clearInterval(t);
          setTimeout(() => setOpen(false), 600);
        }
      }, 250);
    }
    return (
      <DemoShell>
        <Button variant="primary" onClick={start}>Start import</Button>
        <InternalProgressOverlay open={open} contained={false} title="Importing clients" done={done} total={1200} unit="client" />
      </DemoShell>
    );
  },
  InternalQuoteLineItem: () => (
    <InternalQuoteLineItem
      name="Ikoyi Lounge Chair"
      category="Seating"
      description="Iroko frame, sand linen cushion."
      labourHours={14}
      unitPrice={611178.93}
      unitCost={402350}
      contingency="5%"
      markup="35%"
      markupCap="45%"
      defaultQty={4}
      parts={[
        { name: "Iroko frame", spec: "Kiln dried", qty: 1, unitCost: 185000 },
        { name: "High-density foam", spec: "40 kg/m3", qty: 2, unitCost: 32500 },
        { name: "Sand linen", spec: "Per metre", qty: 3, unitCost: 18000 },
      ]}
      onRemove={() => undefined}
    />
  ),
  InternalSegmentedControl: () => {
    const [v, setV] = useState("month");
    return (
      <Stack>
        <InternalSegmentedControl label="Range" value={v} onChange={setV} options={[{ value: "week", label: "Week" }, { value: "month", label: "Month" }, { value: "quarter", label: "Quarter" }]} />
        <p style={{ margin: 0 }}>Showing sales for the {v}.</p>
      </Stack>
    );
  },
  InternalSidebar: () => (
    <div style={{ height: 480, border: "1px solid var(--border)", display: "flex" }}>
      <InternalSidebar role="superadmin" defaultActive="quotes" counts={{ quotes: 3, requests: 1 }} unread={4} />
    </div>
  ),
  InternalStockIndicator: () => (
    <Stack>
      <Row gap={32}>
        <InternalStockIndicator inStock={120} reserved={20} reorderLevel={30} />
        <InternalStockIndicator inStock={34} reserved={10} reorderLevel={30} />
        <InternalStockIndicator inStock={8} reserved={8} reorderLevel={25} />
      </Row>
    </Stack>
  ),
  InternalThemeToggle: () => {
    const [t, setT] = useState<"light" | "dark" | "system">("light");
    return (
      <Stack>
        <InternalThemeToggle value={t} onChange={setT} />
        <p style={{ margin: 0 }}>Theme: {t}</p>
      </Stack>
    );
  },
  Logo: () => (
    <Row gap={32}>
      <Logo variant="wordmark" size={160} />
      <Logo variant="mark" size={48} />
    </Row>
  ),
  Popover: () => (
    <div style={{ minHeight: 220 }}>
      <Popover trigger={<Button variant="secondary">Quote options</Button>} aria-label="Quote options">
        <Stack gap={10}>
          <Checkbox label="Include VAT (7.5%)" defaultChecked />
          <Checkbox label="Show part breakdown" />
          <Button size="sm" variant="primary">Apply</Button>
        </Stack>
      </Popover>
    </div>
  ),
  Radio: () => (
    <Radio
      aria-label="Payment terms"
      name="terms"
      defaultValue="deposit"
      options={[
        { value: "full", label: "Full payment upfront" },
        { value: "deposit", label: "70% deposit, balance on delivery" },
        { value: "credit", label: "30-day credit (contract clients)", disabled: true },
      ]}
    />
  ),
  Select: () => (
    <Stack>
      <Select aria-label="Status" placeholder="Any status" options={[{ value: "draft", label: "Draft" }, { value: "sent", label: "Sent" }, { value: "approved", label: "Approved" }]} />
      <Select aria-label="Timber" defaultValue="iroko" options={[{ value: "iroko", label: "Iroko" }, { value: "mahogany", label: "Mahogany" }, { value: "teak", label: "Teak", disabled: true }]} />
      <Select aria-label="Invalid" invalid options={[{ value: "", label: "Choose a finish" }]} />
    </Stack>
  ),
  Sheet: () => {
    const [side, setSide] = useState<"left" | "right" | null>(null);
    return (
      <>
        <Row>
          <Button variant="primary" onClick={() => setSide("right")}>Open sheet</Button>
          <Button variant="secondary" onClick={() => setSide("left")}>Open sheet from left</Button>
        </Row>
        <Sheet open={side !== null} side={side ?? "right"} onClose={() => setSide(null)} title="Filters">
          <Stack>
            <Select aria-label="Status" placeholder="Any status" options={[{ value: "draft", label: "Draft" }, { value: "sent", label: "Sent" }]} />
            <Checkbox label="Only my quotes" defaultChecked />
            <Checkbox label="Expiring this week" />
            <Button variant="primary" onClick={() => setSide(null)}>Apply filters</Button>
          </Stack>
        </Sheet>
      </>
    );
  },
  Skeleton: () => (
    <Stack gap={10}>
      <Row><Skeleton circle width={40} height={40} /><Stack gap={8}><Skeleton width={180} height={14} /><Skeleton width={120} height={12} /></Stack></Row>
      <Skeleton height={14} />
      <Skeleton height={14} width="70%" />
    </Stack>
  ),
  StatusBadge: () => (
    <Row>
      <StatusBadge tone="neutral">Draft</StatusBadge>
      <StatusBadge tone="info">Sent</StatusBadge>
      <StatusBadge tone="success">Paid</StatusBadge>
      <StatusBadge tone="warning">Part paid</StatusBadge>
      <StatusBadge tone="danger">Overdue</StatusBadge>
    </Row>
  ),
  Switch: () => {
    const [on, setOn] = useState(true);
    return (
      <Stack>
        <Row><Switch label="Email alerts" checked={on} onChange={setOn} /><span>Email alerts are {on ? "on" : "off"}</span></Row>
        <Row><Switch label="Auto-expire quotes" /><span>Auto-expire quotes</span></Row>
        <Row><Switch label="Locked" disabled /><span>Locked</span></Row>
      </Stack>
    );
  },
  Table: () => (
    <Table<Quote>
      aria-label="Quotes"
      rows={quotes}
      rowsPerPage={4}
      searchable
      searchPlaceholder="Search quotes"
      filters={[{ field: "status", label: "Status", options: ["Draft", "Sent", "Approved", "Expired"] }]}
      getRowId={(r) => r.id}
      columns={[
        { key: "id", header: "Quote" },
        { key: "client", header: "Client" },
        { key: "piece", header: "Piece" },
        { key: "total", header: "Total", align: "end" },
        { key: "status", header: "Status", cell: (r) => <StatusBadge tone={tone(r.status)}>{r.status}</StatusBadge> },
      ]}
      onView={() => undefined}
      onEdit={() => undefined}
    />
  ),
  Tabs: () => (
    <Stack gap={24}>
      <Tabs
        aria-label="Quote sections"
        tabs={[
          { value: "overview", label: "Overview", content: "Ikoyi Lounge Chair x4 for Adaeze Okafor." },
          { value: "parts", label: "Parts", content: "Iroko frame, foam, sand linen." },
          { value: "history", label: "History", content: "Sent on 12 Dec, viewed twice." },
          { value: "locked", label: "Locked", content: "", disabled: true },
        ]}
      />
      <Tabs
        variant="pill"
        aria-label="Range"
        tabs={[
          { value: "w", label: "Week", content: "12 quotes this week." },
          { value: "m", label: "Month", content: "48 quotes this month." },
        ]}
      />
    </Stack>
  ),
  Textarea: () => (
    <Stack>
      <Textarea placeholder="Delivery notes" aria-label="Delivery notes" />
      <Textarea invalid defaultValue="" placeholder="Required" aria-label="Required notes" />
    </Stack>
  ),
};

export function Demo({ name }: { name: string }) {
  const [dark, setDark] = useState("light");
  const D = demos[name];
  if (!D) return <p style={{ opacity: 0.6 }}>No live demo for {name} yet.</p>;
  return (
    <div data-theme={dark === "dark" ? "internal-dark" : undefined} style={{ background: "var(--background)", color: "var(--foreground)", margin: -24, padding: 24, minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <InternalSegmentedControl label="Theme" value={dark} onChange={setDark} options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} />
      </div>
      <D />
    </div>
  );
}
