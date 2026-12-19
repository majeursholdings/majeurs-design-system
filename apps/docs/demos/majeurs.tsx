"use client";
import { useState, type ComponentType, type ReactNode } from "react";
import {
  Accordion, BlogCard, Button, Calendar, CartSummary, Checkbox, CtaLink, CurrencySwitcher, CustomizeCta, Dialog, FilterSidebar, Footer, Form,
  InnerCircleSignup, Input, Logo, MiniCart, MobileMenu, OrderSummary, PageHero, Pagination, Popover, ProductCard, Radio, SearchForm,
  SectionHeading, Select, Sheet, ShopNowBand, SiteHeader, Skeleton, SplitFeature, StatusBadge, Switch, Table, Tabs, Textarea, TrustStrip,
} from "@majeurs/majeurs";

// Live demos for the Majeurs system. Key = component name. Each demo is a client component with realistic sample data.
const Stack = ({ children, gap = 16 }: { children: ReactNode; gap?: number }) => <div style={{ display: "flex", flexDirection: "column", gap }}>{children}</div>;
const Row = ({ children, gap = 12 }: { children: ReactNode; gap?: number }) => <div style={{ display: "flex", flexWrap: "wrap", gap, alignItems: "center" }}>{children}</div>;
const Cap = ({ children }: { children: ReactNode }) => <p style={{ margin: "0 0 8px", fontSize: 12, letterSpacing: 1, textTransform: "uppercase", opacity: 0.6 }}>{children}</p>;

const wood = "linear-gradient(135deg,#cdbfa9,#a58f74 60%,#7d6a55)";
const oak = "linear-gradient(135deg,#d8c7a8,#b59a72 55%,#8a6d48)";
const walnut = "linear-gradient(135deg,#8a6a52,#5f4531 60%,#3e2c1f)";

const products = [
  { name: "Ikoyi Lounge Chair", price: "₦611,178.93", category: "Armchair", images: [{ color: wood }, { color: oak }], purchasable: true },
  { name: "Lekki Dining Table", price: "₦1,420,000.00", category: "Table", images: [{ color: oak }, { color: walnut }], purchasable: false },
  { name: "Yaba Bar Stool", price: "₦184,500.00", category: "Stool", images: [{ color: walnut }, { color: wood }], purchasable: true },
];

const cartItems = [
  { key: "a", name: "Ikoyi Lounge Chair", options: ["Iroko", "Sand linen"], quantity: 1, price: 611178.93, image: wood },
  { key: "b", name: "Yaba Bar Stool", options: ["Walnut"], quantity: 2, price: 184500, image: walnut },
];

const AccordionDemo = () => (
  <Stack>
    <Accordion
      items={[
        { title: "Delivery within Lagos", content: "Made-to-order pieces arrive in 4 to 6 weeks. We deliver and assemble across Lagos, Abuja and Port Harcourt." },
        { title: "Materials", content: "Solid Iroko and Mahogany from certified Nigerian mills, finished with water-based lacquer." },
        { title: "Care and warranty", content: "Wipe with a dry cloth. Every piece carries a 2 year structural warranty." },
      ]}
    />
  </Stack>
);

const BlogCardDemo = () => (
  <Row gap={20}>
    <div style={{ width: 260 }}><BlogCard title="How we season Iroko for Lagos humidity" categories={["Craft", "Materials"]} image={oak} /></div>
    <div style={{ width: 260 }}><BlogCard title="Styling a compact Yaba apartment" categories={["Interiors"]} image={walnut} /></div>
  </Row>
);

const ButtonDemo = () => (
  <Stack>
    <Row>
      <Button>Add to cart</Button>
      <Button variant="outline">View details</Button>
      <Button variant="secondary">Save for later</Button>
      <Button variant="ghost">Cancel</Button>
    </Row>
    <Row>
      <Button variant="brown" arrow>Shop collection</Button>
      <Button variant="whatsapp">Chat on WhatsApp</Button>
      <Button size="sm">Small</Button>
      <Button disabled>Disabled</Button>
    </Row>
    <div style={{ background: "#111", padding: 16 }}><Button variant="onDark">On dark</Button></div>
  </Stack>
);

const CalendarDemo = () => {
  const [d, setD] = useState<Date | null>(null);
  return (
    <Stack>
      <Calendar onChange={setD} />
      <p style={{ margin: 0, fontSize: 14 }}>{d ? `Delivery date: ${d.toLocaleDateString("en-NG", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}` : "Pick a delivery date"}</p>
    </Stack>
  );
};

const CartSummaryDemo = () => (
  <div style={{ maxWidth: 380 }}>
    <CartSummary cart={{ count: 3, subtotal: "₦980,178.93", coupons: [{ code: "LAGOS10", discount: "-₦98,017.89" }], shipping: null, total: "₦882,161.04" }} />
  </div>
);

const CheckboxDemo = () => (
  <Stack gap={10}>
    <Checkbox label="Assemble on delivery" defaultChecked />
    <Checkbox label="Email me about new collections" />
    <Checkbox label="Gift wrap (unavailable)" disabled />
  </Stack>
);

const CtaLinkDemo = () => (
  <Stack>
    <Row><CtaLink variant="primary" label="Shop now" arrow /><CtaLink variant="outline" label="Our collections" /><CtaLink variant="outlineInk" label="View cart" /></Row>
    <Row><CtaLink variant="small" label="Learn more" /><CtaLink variant="text" label="Read the story" /><CtaLink variant="whatsapp" label="Order on WhatsApp" /></Row>
    <div style={{ background: "#2b2b2b", padding: 16 }}><Row><CtaLink variant="light" label="Customize" /><CtaLink variant="outlineLight" label="Visit showroom" /></Row></div>
  </Stack>
);

const CurrencySwitcherDemo = () => {
  const [c, setC] = useState("NGN");
  return (
    <Stack>
      <div style={{ minHeight: 190 }}><CurrencySwitcher currency={c} onChange={setC} /></div>
      <p style={{ margin: 0, fontSize: 14 }}>Prices shown in {c}</p>
    </Stack>
  );
};

const CustomizeCtaDemo = () => <CustomizeCta eyebrow="Made to order" title="Design a piece that fits your space" ctaLabel="Start customizing" image={walnut} />;

const DialogDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Remove Ikoyi Lounge Chair?" description="It will be taken out of your cart. You can add it again from the shop." footer={<><Button variant="outline" onClick={() => setOpen(false)}>Keep it</Button><Button onClick={() => setOpen(false)}>Remove</Button></>}>
        <p style={{ margin: 0 }}>Made-to-order pieces keep their price for 7 days.</p>
      </Dialog>
    </>
  );
};

const FilterSidebarDemo = () => (
  <div style={{ maxWidth: 300 }}>
    <FilterSidebar categories={["Armchair", "Beds", "Office", "Sofa", "Stool", "Table"]} prices={["Under ₦200,000", "₦200,000 - ₦500,000", "₦500,000 - ₦1,000,000", "Over ₦1,000,000"]} materials={[{ label: "Iroko", count: 14 }, { label: "Mahogany", count: 9 }, { label: "Walnut", count: 6 }]} activeCategory="Armchair" />
  </div>
);

const FooterDemo = () => (
  <Footer
    columns={[
      { title: "Shop", links: [{ label: "Armchairs" }, { label: "Beds" }, { label: "Tables" }] },
      { title: "Company", links: [{ label: "About" }, { label: "Trade Program" }, { label: "Furniture Care" }] },
      { title: "Help", links: [{ label: "Delivery" }, { label: "Returns" }, { label: "Contact" }] },
    ]}
    socials={["Instagram", "Pinterest", "WhatsApp"]}
  />
);

const FormDemo = () => {
  const [sent, setSent] = useState<string | null>(null);
  return (
    <Stack>
      <div style={{ maxWidth: 460 }}>
        <Form
          title="Request a quote"
          description="Tell us what you need and we reply within one working day."
          fields={[
            { name: "first_name", label: "First name", required: true },
            { name: "last_name", label: "Last name", required: true },
            { name: "email", type: "email", label: "Email", required: true },
            { name: "city", type: "select", label: "City", options: [{ value: "lagos", label: "Lagos" }, { value: "abuja", label: "Abuja" }, { value: "ph", label: "Port Harcourt" }] },
            { name: "note", type: "textarea", label: "Project notes", rows: 3 },
          ]}
          rowPairs={[["first_name", "last_name"]]}
          submitLabel="Send request"
          onSubmit={(v) => setSent(String(v.email))}
        />
      </div>
      {sent ? <p style={{ margin: 0, fontSize: 14 }}>Request sent. We will reply to {sent}.</p> : null}
    </Stack>
  );
};

const InnerCircleSignupDemo = () => <InnerCircleSignup kicker="The Inner Circle" title="First look at new collections" text="Join for early access to limited runs from our Lagos workshop." />;

const InputDemo = () => (
  <Stack>
    <div style={{ maxWidth: 360 }}><Input placeholder="Full name" /></div>
    <div style={{ maxWidth: 360 }}><Input defaultValue="not-an-email" invalid aria-label="Email" /></div>
    <div style={{ maxWidth: 360 }}><Input placeholder="Disabled" disabled /></div>
  </Stack>
);

const LogoDemo = () => (
  <Row gap={32}>
    <Logo width={180} />
    <div style={{ background: "#111", padding: 16 }}><Logo width={180} variant="light" /></div>
  </Row>
);

const MiniCartDemo = () => {
  const [open, setOpen] = useState(false);
  const [empty, setEmpty] = useState(false);
  return (
    <>
      <Row>
        <Button onClick={() => { setEmpty(false); setOpen(true); }}>Open cart</Button>
        <Button variant="outline" onClick={() => { setEmpty(true); setOpen(true); }}>Open empty cart</Button>
      </Row>
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 60, pointerEvents: open ? "auto" : "none", width: "100%", maxWidth: 448 }}>
        <MiniCart key={String(empty)} open={open} defaultItems={empty ? [] : cartItems} onClose={() => setOpen(false)} />
      </div>
    </>
  );
};

const MobileMenuDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <Stack>
      <Button onClick={() => setOpen(!open)}>{open ? "Close menu" : "Open menu"}</Button>
      <div style={{ maxWidth: 420, height: 440, overflow: "auto", border: "1px solid #e5ded2" }}>
        <MobileMenu open={open} shopOpen />
      </div>
    </Stack>
  );
};

const OrderSummaryDemo = () => (
  <div style={{ maxWidth: 400 }}>
    <OrderSummary
      items={[
        { key: "a", name: "Ikoyi Lounge Chair", options: ["Iroko"], quantity: 1, lineTotal: "₦611,178.93", image: wood },
        { key: "b", name: "Yaba Bar Stool", options: ["Walnut"], quantity: 2, lineTotal: "₦369,000.00", image: walnut },
      ]}
      rows={[{ label: "Subtotal", value: "₦980,178.93" }, { label: "Shipping (Lagos)", value: "₦25,000.00" }, { label: "VAT (7.5%)", value: "₦73,513.42" }]}
      total="₦1,078,692.35"
    />
  </div>
);

const PageHeroDemo = () => <PageHero eyebrow="Our collections" title="Furniture built for the way Lagos lives" description="Solid wood, made to order in our Ikeja workshop." ctaLabel="Shop now" image={walnut} />;

const PaginationDemo = () => {
  const [p, setP] = useState(3);
  return (
    <Stack>
      <Pagination totalPages={9} page={p} onChange={setP} />
      <p style={{ margin: 0, fontSize: 14 }}>Showing page {p} of 9</p>
    </Stack>
  );
};

const PopoverDemo = () => (
  <div style={{ minHeight: 160 }}>
    <Row gap={32}>
      <Popover trigger={<span style={{ textDecoration: "underline" }}>Delivery details</span>}>Free delivery in Lagos on orders over ₦500,000. Other states from ₦45,000.</Popover>
      <Popover trigger={<span style={{ textDecoration: "underline" }}>Materials</span>}>Iroko, Mahogany and Walnut from certified Nigerian mills.</Popover>
    </Row>
  </div>
);

const ProductCardDemo = () => (
  <Row gap={20}>
    {products.map((p) => (
      <div key={p.name} style={{ width: 200 }}><ProductCard {...p} /></div>
    ))}
  </Row>
);

const RadioDemo = () => {
  const [v, setV] = useState("lagos");
  return (
    <Stack>
      <Radio aria-label="Delivery city" value={v} onChange={setV} options={[{ value: "lagos", label: "Lagos (₦25,000)" }, { value: "abuja", label: "Abuja (₦45,000)" }, { value: "ph", label: "Port Harcourt (₦45,000)" }, { value: "pickup", label: "Pickup (unavailable)", disabled: true }]} />
      <p style={{ margin: 0, fontSize: 14 }}>Selected: {v}</p>
    </Stack>
  );
};

const suggestions = [
  { title: "Ikoyi Lounge Chair", eyebrow: "Armchair", meta: "₦611,178.93" },
  { title: "Ikoyi Side Table", eyebrow: "Table", meta: "₦210,000.00" },
];
const SearchFormDemo = () => (
  <Stack>
    <div style={{ maxWidth: 420, minHeight: 190 }}><Cap>Field (type "iko")</Cap><SearchForm placeholder="Search furniture" suggestions={suggestions} /></div>
    <div style={{ maxWidth: 420 }}><Cap>Panel</Cap><SearchForm variant="panel" placeholder="Search the catalogue" /></div>
  </Stack>
);

const SectionHeadingDemo = () => (
  <Stack>
    <SectionHeading>Bestsellers from our Lagos workshop</SectionHeading>
    <SectionHeading as="h2" style={{ textAlign: "center" }}>Centered heading</SectionHeading>
  </Stack>
);

const SelectDemo = () => (
  <Stack>
    <div style={{ maxWidth: 320 }}><Select placeholder="Choose a finish" options={[{ value: "natural", label: "Natural Iroko" }, { value: "walnut", label: "Dark Walnut" }, { value: "white", label: "White oak" }]} /></div>
    <div style={{ maxWidth: 320 }}><Select invalid placeholder="Choose a city" options={[{ value: "lagos", label: "Lagos" }]} aria-label="City" /></div>
  </Stack>
);

const SheetDemo = () => {
  const [side, setSide] = useState<"left" | "right" | "top" | "bottom" | null>(null);
  return (
    <>
      <Row>
        <Button onClick={() => setSide("right")}>Open sheet</Button>
        <Button variant="outline" onClick={() => setSide("left")}>Open sheet (left)</Button>
        <Button variant="outline" onClick={() => setSide("bottom")}>Open sheet (bottom)</Button>
      </Row>
      <Sheet open={side !== null} side={side ?? "right"} onClose={() => setSide(null)} title="Filters">
        <Stack gap={12}>
          <Checkbox label="Iroko" defaultChecked />
          <Checkbox label="Mahogany" />
          <Checkbox label="Walnut" />
          <Button onClick={() => setSide(null)}>Show 24 pieces</Button>
        </Stack>
      </Sheet>
    </>
  );
};

const ShopNowBandDemo = () => <ShopNowBand text={["Visit our Ikeja showroom and feel the wood before you choose.", "Open Monday to Saturday, 9am to 6pm."]} ctaLabel="Shop now" photo={oak} background={walnut} />;

const SiteHeaderDemo = () => {
  const [cart, setCart] = useState(2);
  return (
    <div style={{ minHeight: 420 }}>
      <SiteHeader cartCount={cart} onCart={() => setCart(cart + 1)} compact />
      <p style={{ fontSize: 14 }}>Use the menu button for the mobile menu; the cart button adds to the badge; open the currency list.</p>
    </div>
  );
};

const SkeletonDemo = () => (
  <Row gap={20}>
    <div style={{ width: 220 }}><Skeleton height={160} /><div style={{ height: 8 }} /><Skeleton width="70%" height={14} /><div style={{ height: 6 }} /><Skeleton width="40%" height={14} /></div>
    <Skeleton width={48} height={48} circle />
  </Row>
);

const SplitFeatureDemo = () => (
  <SplitFeature eyebrow="Craft" title="Seasoned, joined and finished by hand" image={oak} actions={<Button variant="outline">Visit the workshop</Button>}>
    <p>Every frame is kiln dried and joined with mortise and tenon, so it holds up in Lagos humidity for decades.</p>
  </SplitFeature>
);

const StatusBadgeDemo = () => (
  <Stack>
    <Row><StatusBadge label="In production" tone="green" /><StatusBadge label="Delayed" tone="red" /><StatusBadge label="Awaiting payment" tone="gray" /></Row>
    <Row><StatusBadge label="Delivered" tone="green" variant="pill" /><StatusBadge label="Draft" variant="pill" /></Row>
  </Stack>
);

const SwitchDemo = () => {
  const [on, setOn] = useState(true);
  return (
    <Stack>
      <Row><Switch label="Order updates" checked={on} onChange={setOn} /><span style={{ fontSize: 14 }}>Order updates {on ? "on" : "off"}</span></Row>
      <Row><Switch label="Disabled" disabled /><span style={{ fontSize: 14 }}>Disabled</span></Row>
    </Stack>
  );
};

type Order = { id: string; customer: string; piece: string; city: string; total: string; status: string };
const orders: Order[] = [
  { id: "MJ-1041", customer: "Adaeze Obi", piece: "Ikoyi Lounge Chair", city: "Lagos", total: "₦611,178.93", status: "In production" },
  { id: "MJ-1042", customer: "Tunde Bakare", piece: "Lekki Dining Table", city: "Abuja", total: "₦1,420,000.00", status: "Delivered" },
  { id: "MJ-1043", customer: "Ngozi Eze", piece: "Yaba Bar Stool x2", city: "Lagos", total: "₦369,000.00", status: "Awaiting payment" },
  { id: "MJ-1044", customer: "Ibrahim Musa", piece: "Surulere Bed Frame", city: "Port Harcourt", total: "₦890,000.00", status: "In production" },
  { id: "MJ-1045", customer: "Chiamaka Nwosu", piece: "Ikeja Office Desk", city: "Lagos", total: "₦540,000.00", status: "Delivered" },
];
const TableDemo = () => (
  <Table<Order>
    columns={[
      { key: "id", header: "Order" },
      { key: "customer", header: "Customer" },
      { key: "piece", header: "Piece" },
      { key: "total", header: "Total" },
      { key: "status", header: "Status", cell: (r) => <StatusBadge label={r.status} tone={r.status === "Delivered" ? "green" : r.status === "In production" ? "gray" : "red"} /> },
    ]}
    rows={orders}
    rowsPerPage={4}
    searchPlaceholder="Search orders"
    filter={{ field: "city", label: "City", options: ["Lagos", "Abuja", "Port Harcourt"] }}
  />
);

const TabsDemo = () => (
  <Stack gap={28}>
    <Tabs tabs={[{ value: "details", label: "Details", content: "Solid Iroko frame, linen seat, 82cm wide." }, { value: "care", label: "Care", content: "Wipe with a dry cloth; re-oil once a year." }, { value: "delivery", label: "Delivery", content: "4 to 6 weeks, assembled in your home." }]} />
    <Tabs variant="pill" tabs={[{ value: "a", label: "Armchairs", content: "12 pieces" }, { value: "b", label: "Beds", content: "8 pieces" }, { value: "c", label: "Tables", content: "15 pieces" }]} />
  </Stack>
);

const TextareaDemo = () => (
  <Stack>
    <div style={{ maxWidth: 420 }}><Textarea rows={4} placeholder="Tell us about your space" /></div>
    <div style={{ maxWidth: 420 }}><Textarea rows={2} invalid defaultValue="Too short" aria-label="Note" /></div>
  </Stack>
);

const TrustStripDemo = () => (
  <TrustStrip
    title="Why customers choose Majeurs"
    items={[
      { title: "10,000+ homes", text: "Furnished across Nigeria" },
      { title: "Nationwide delivery", text: "Lagos, Abuja and Port Harcourt" },
      { title: "2 year warranty", text: "On every frame" },
      { title: "Support on WhatsApp", text: "Replies within the hour" },
    ]}
  />
);

export const demos: Record<string, ComponentType> = {
  Accordion: AccordionDemo, BlogCard: BlogCardDemo, Button: ButtonDemo, Calendar: CalendarDemo, CartSummary: CartSummaryDemo, Checkbox: CheckboxDemo,
  CtaLink: CtaLinkDemo, CurrencySwitcher: CurrencySwitcherDemo, CustomizeCta: CustomizeCtaDemo, Dialog: DialogDemo, FilterSidebar: FilterSidebarDemo,
  Footer: FooterDemo, Form: FormDemo, InnerCircleSignup: InnerCircleSignupDemo, Input: InputDemo, Logo: LogoDemo, MiniCart: MiniCartDemo,
  MobileMenu: MobileMenuDemo, OrderSummary: OrderSummaryDemo, PageHero: PageHeroDemo, Pagination: PaginationDemo, Popover: PopoverDemo,
  ProductCard: ProductCardDemo, Radio: RadioDemo, SearchForm: SearchFormDemo, SectionHeading: SectionHeadingDemo, Select: SelectDemo, Sheet: SheetDemo,
  ShopNowBand: ShopNowBandDemo, SiteHeader: SiteHeaderDemo, Skeleton: SkeletonDemo, SplitFeature: SplitFeatureDemo, StatusBadge: StatusBadgeDemo,
  Switch: SwitchDemo, Table: TableDemo, Tabs: TabsDemo, Textarea: TextareaDemo, TrustStrip: TrustStripDemo,
};

export function Demo({ name }: { name: string }) {
  const D = demos[name];
  return D ? <D /> : <p style={{ opacity: 0.6 }}>No live demo for {name} yet.</p>;
}
