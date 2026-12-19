"use client";
import { useState } from "react";
import { Accordion, Button, Checkbox, Dialog, Input, Switch, Tabs } from "@majeurs/internal";

export default function Harness() {
  const [open, setOpen] = useState(false);
  return (
    <div id="harness" style={{ padding: 24, display: "grid", gap: 20, maxWidth: 560 }}>
      <section data-testid="buttons">
        <Button data-testid="btn-primary">Primary</Button>{" "}
        <Button variant="secondary" data-testid="btn-secondary">Secondary</Button>
      </section>
      <section><Input aria-label="Name" placeholder="Full name" data-testid="input" /></section>
      <section><Checkbox label="Send updates" data-testid="checkbox" /></section>
      <section><Switch label="Notifications" /></section>
      <section>
        <Tabs tabs={[{ value: "a", label: "Overview", content: <p>Overview panel</p> }, { value: "b", label: "Orders", content: <p>Orders panel</p> }]} />
      </section>
      <section>
        <Accordion items={[{ title: "First question", content: <p>First answer</p> }, { title: "Second question", content: <p>Second answer</p> }]} />
      </section>
      <section>
        <Button onClick={() => setOpen(true)} data-testid="open-dialog">Open dialog</Button>
        <Dialog open={open} onClose={() => setOpen(false)} title="Confirm action" description="This is a dialog." footer={<Button onClick={() => setOpen(false)}>Close it</Button>}>
          <p>Dialog body</p>
        </Dialog>
      </section>
    </div>
  );
}
