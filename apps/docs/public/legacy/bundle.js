/* @ds-bundle: {"format":4,"namespace":"Majeurs","components":[{"name":"Button"},{"name":"Logo"},{"name":"SectionHeading"},{"name":"StatusBadge"},{"name":"ProductCard"},{"name":"Footer"},{"name":"Table"},{"name":"Form"}]} */
(function () {
  var R = window.React, h = R.createElement;
  function cx() { return Array.prototype.slice.call(arguments).filter(Boolean).join(" "); }

  var BTN = { primary: "mj-btn--primary", outline: "mj-btn--outline", secondary: "mj-btn--secondary", ghost: "mj-btn--ghost", danger: "mj-btn--danger", dangerSolid: "mj-btn--danger-solid", onDark: "mj-btn--on-dark", brown: "mj-btn--brown", whatsapp: "mj-btn--whatsapp" };
  function Button(p) {
    var Tag = p.href ? "a" : "button";
    var props = { className: cx("mj-btn", BTN[p.variant || "primary"], p.block && "mj-btn--block", p.size === "sm" && "mj-btn--sm", p.className), disabled: p.disabled, onClick: p.onClick };
    if (p.href) props.href = p.href; else props.type = p.type || "button";
    return h(Tag, props, p.children, p.arrow ? h("span", { className: "mj-btn__arrow", "aria-hidden": true }, "\u2192") : null);
  }

  var LOGO_INNER = "<g clip-path=\"url(#clip0_72_38)\"><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M0 3.4137H15.4715L50.9204 82.6156L86.3093 3.4137H102.118V96.7336H92.1861V15.481L54.9105 96.9725H46.2644L9.93222 15.481V96.7336H0V3.4137Z\" fill=\"currentColor\"></path><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M167.021 0.258137C180.857 0.258137 192.647 5.09291 202.396 14.75C212.144 24.4146 217.015 36.062 217.015 49.7023V96.9698H206.009V80.7001C201.291 86.3864 195.525 90.8784 188.717 94.1813C181.904 97.491 174.666 99.1389 167.019 99.1389C153.072 99.1389 141.234 94.309 131.49 84.6471C121.741 74.9824 116.871 63.3279 116.871 49.6876C116.871 36.0476 121.741 24.3927 131.49 14.7356C141.239 5.07136 153.077 0.243774 167.019 0.243774L167.021 0.258137ZM167.021 10.0505C155.88 10.0505 146.394 13.9177 138.559 21.645C130.721 29.3771 126.8 38.7277 126.8 49.7095C126.8 60.6909 130.723 70.0418 138.559 77.774C146.397 85.5058 155.883 89.3681 167.021 89.3681C178.051 89.3681 187.513 85.5084 195.399 77.774C203.293 70.0418 207.245 60.6909 207.245 49.7095C207.245 38.7349 203.293 29.3771 195.399 21.645C187.513 13.9177 178.051 10.0505 167.021 10.0505Z\" fill=\"currentColor\"></path><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M461.501 100.121C450.177 100.121 425.005 92.7432 425.005 62.4472V3.59735H435.41V62.4472C435.41 76.3578 444.264 89.3779 461.501 89.3779C480.497 89.3779 487.587 76.5097 487.587 62.4472V3.59735H497.85V62.4472C497.85 80.5723 488.125 100.121 461.501 100.121Z\" fill=\"currentColor\"></path><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M620.838 98.4053C602.798 98.4053 588.115 84.7578 588.115 67.9937H598.759C598.759 79.0791 608.663 88.1042 620.831 88.1042C633 88.1042 642.143 80.0655 642.143 68.973C642.143 59.5427 629.593 53.2558 619.483 50.829C604.445 47.2123 591.701 40.8533 591.701 26.3977C591.701 11.9732 605.041 1.0473 620.898 1.0473C636.763 1.0473 649.667 11.9732 649.667 26.3977H639.024C639.024 17.6523 630.898 11.269 620.903 11.269C610.916 11.269 603.109 17.6549 603.109 26.3977C603.109 32.88 608.696 38.3274 621.847 41.2634C637.914 44.8482 652.78 51.7912 652.78 69.733C652.78 86.4975 638.865 98.4102 620.824 98.4102L620.838 98.4053Z\" fill=\"currentColor\"></path><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M260.298 99.2765C245.352 99.2765 233.256 90.4902 228.322 80.0776L237.642 75.9549C241.123 83.3008 252.754 93.0569 269.204 87.9715C284.377 83.2645 284.357 67.5182 284.357 67.364V3.53687H294.603V67.3013C294.702 75.2553 290.179 91.8724 272.329 97.4067C268.174 98.6925 264.136 99.281 260.293 99.281L260.298 99.2765Z\" fill=\"currentColor\"></path><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M411.015 49.6539C411.015 22.2746 387.993 0 359.677 0C331.367 0 308.332 22.2746 308.332 49.6539C308.332 77.0332 331.367 99.3078 359.677 99.3078C379.341 99.3078 397.319 88.3332 405.874 71.2747C405.874 71.2675 405.91 71.2675 405.91 71.2675C405.91 71.2675 406.094 70.9005 406.345 70.3604C406.364 70.3121 406.393 70.2686 406.417 70.2202L406.41 70.213C406.899 69.1468 407.599 67.4918 407.838 66.2978H396.557L396.564 66.3216H396.552C389.879 80.1211 375.448 89.0185 359.675 89.0185C339.036 89.0185 321.934 74.0852 319.319 54.8069H411.008V49.6588L411.015 49.6539ZM319.326 44.5009C321.943 25.2227 339.046 10.2894 359.682 10.2894C380.314 10.2894 397.411 25.2227 400.026 44.5009H319.324H319.326Z\" fill=\"currentColor\"></path><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M550.162 0.258158C546.314 0.258158 542.276 0.839827 538.126 2.12789C533.34 3.61665 529.528 5.90855 526.491 8.61054V3.59737H515.847V96.9698H526.491V28.6534C526.491 23.5605 530.534 14.8902 541.253 11.5631C557.706 6.47775 569.337 16.2316 572.815 23.5797L582.135 19.4495C577.209 9.03989 565.112 0.250977 550.16 0.250977L550.162 0.258158Z\" fill=\"currentColor\"></path></g><defs><clipPath id=\"clip0_72_38\"><rect width=\"652.78\" height=\"100.121\" fill=\"white\"></rect></clipPath></defs>";
  function Logo(p) {
    var w = p.width || 130;
    return h("svg", { className: cx("mj-logo", p.className), role: "img", "aria-label": "Majeurs", width: w, height: Math.round(w * 101 / 653), viewBox: "0 0 653 101", fill: "none",
      style: { color: p.variant === "light" ? "var(--white)" : "var(--black)" }, dangerouslySetInnerHTML: { __html: LOGO_INNER } });
  }

  function SectionHeading(p) {
    return h(p.as || "h3", { className: cx("mj-heading", p.className) }, p.children);
  }

  var TONES = { green: "gold", amber: "amber", red: "black", gray: "charcoal", blue: "blue", indigo: "indigo" };
  function StatusBadge(p) {
    var t = TONES[p.tone || "gray"];
    return h("span", { className: cx("mj-status", "mj-status--" + t, p.variant === "pill" && "mj-status--pill") },
      p.variant === "pill" ? null : h("i", { className: "mj-status__dot" }), p.label);
  }

  function ProductCard(p) {
    var imgs = p.images || [];
    function layer(img, cls) {
      if (!img) return null;
      return h("div", { className: "mj-card__img " + cls, style: img.src ? { backgroundImage: "url(" + img.src + ")" } : { background: img.color || "var(--sand)" } });
    }
    return h("article", { className: cx("mj-card", p.className) },
      h("div", { className: "mj-card__media" },
        layer(imgs[0], "mj-card__img--a"), layer(imgs[1], "mj-card__img--b"),
        h("button", { type: "button", className: "mj-card__wish", "aria-label": "Add to wishlist" }, "\u2661"),
        h("a", { href: p.href || "#", className: "mj-card__bar" }, p.purchasable ? "Add to Cart" : "Select Options")),
      p.category ? h("p", { className: "mj-card__cat" }, p.category) : null,
      h("h3", { className: "mj-card__name" }, h("a", { href: p.href || "#" }, p.name)),
      h("p", { className: "mj-card__price" }, p.price));
  }

  function Footer(p) {
    var cols = p.columns || [];
    return h("footer", { className: "mj-footer" },
      h("div", { className: "mj-footer__cols mj-container" }, cols.map(function (c) {
        return h("nav", { key: c.title, "aria-label": c.title },
          h("h2", null, c.title),
          h("ul", null, c.links.map(function (l) { return h("li", { key: l.label }, h("a", { href: l.href || "#" }, l.label)); })));
      })),
      h("div", { className: "mj-footer__bar" }, h("div", { className: "mj-container mj-footer__bar-in" },
        h("ul", null, (p.socials || []).map(function (s) { return h("li", { key: s }, h("a", { href: "#" }, s)); })),
        h("p", null, "\u00a9 " + (p.year || new Date().getFullYear()) + " Majeurs Holdings. All rights reserved."))));
  }


  /* ---------- Table (rendition of customTable/DataTable) ---------- */
  var useState = R.useState;
  function pageNumbers(cur, total) {
    if (total <= 7) { var a = []; for (var i = 1; i <= total; i++) a.push(i); return a; }
    var l = Math.max(cur - 1, 2), r = Math.min(cur + 1, total - 1), out = [1];
    if (l > 2) out.push("\u2026");
    for (var p = l; p <= r; p++) out.push(p);
    if (r < total - 1) out.push("\u2026");
    out.push(total); return out;
  }
  function Table(p) {
    var cols = p.columns || [], rows = p.rows || [], per = p.rowsPerPage || 5;
    var q = useState(""), search = q[0], setSearch = q[1];
    var f = useState(""), filter = f[0], setFilter = f[1];
    var pg = useState(1), page = pg[0], setPage = pg[1];
    var shown = rows.filter(function (r) {
      if (filter && p.filter && String(r[p.filter.field]) !== filter) return false;
      return !search || JSON.stringify(r).toLowerCase().indexOf(search.toLowerCase()) > -1;
    });
    var pages = Math.max(1, Math.ceil(shown.length / per)); if (page > pages) page = pages;
    var slice = p.loading || p.error ? [] : shown.slice((page - 1) * per, page * per);
    var from = shown.length ? (page - 1) * per + 1 : 0;
    return h("div", { className: "mj-table" },
      h("div", { className: "mj-table__toolbar" },
        h("div", { className: "mj-table__search" }, h("span", { "aria-hidden": true }, "\u2315"),
          h("input", { value: search, placeholder: p.searchPlaceholder || "Search", "aria-label": "Search", onChange: function (e) { setSearch(e.target.value); setPage(1); } })),
        p.filter ? h("label", { className: "mj-table__filter" }, h("span", null, p.filter.label + ":"),
          h("select", { value: filter, onChange: function (e) { setFilter(e.target.value); setPage(1); } },
            [h("option", { key: "", value: "" }, "All")].concat(p.filter.options.map(function (o) { return h("option", { key: o, value: o }, o); })))) : null,
        p.toolbarAction ? h("div", { className: "mj-table__action" }, p.toolbarAction) : null),
      h("div", { className: "mj-table__box" },
        h("table", null,
          h("thead", null, h("tr", null, cols.map(function (c) { return h("th", { key: c.key, className: c.className }, c.header); }))),
          h("tbody", null,
            p.loading ? [0, 1, 2].map(function (i) { return h("tr", { key: i }, cols.map(function (c) { return h("td", { key: c.key }, h("i", { className: "mj-skel" })); })); })
            : p.error ? h("tr", null, h("td", { colSpan: cols.length, className: "mj-table__msg mj-table__msg--err" }, p.error))
            : !slice.length ? h("tr", null, h("td", { colSpan: cols.length, className: "mj-table__msg" }, p.emptyMessage || "No results found"))
            : slice.map(function (r, i) { return h("tr", { key: i }, cols.map(function (c) { return h("td", { key: c.key, className: c.className }, c.cell ? c.cell(r) : r[c.key]); })); }))),
        h("div", { className: "mj-table__foot" },
          h("span", null, "Showing " + from + "\u2013" + Math.min(page * per, shown.length) + " of " + shown.length),
          h("div", { className: "mj-table__pages" },
            h("button", { type: "button", "aria-label": "Previous page", disabled: page <= 1, onClick: function () { setPage(page - 1); } }, "\u2039"),
            pageNumbers(page, pages).map(function (n, i) {
              return n === "\u2026" ? h("span", { key: "e" + i, className: "mj-table__gap" }, n)
                : h("button", { type: "button", key: n, className: n === page ? "is-active" : "", onClick: function () { setPage(n); } }, n);
            }),
            h("button", { type: "button", "aria-label": "Next page", disabled: page >= pages, onClick: function () { setPage(page + 1); } }, "\u203a")))));
  }

  /* ---------- Form (rendition of customForm/MainForm) ---------- */
  function Field(p) {
    var f = p.field, id = f.name, err = p.error;
    var common = { id: id, name: f.name, className: cx("mj-input", err && "is-invalid"), placeholder: f.placeholder, "aria-invalid": !!err, disabled: f.disabled, value: p.value, onChange: function (e) { p.onChange(f.name, f.type === "checkbox" ? e.target.checked : e.target.value); } };
    var ctl;
    if (f.type === "textarea") ctl = h("textarea", Object.assign({ rows: f.rows || 4 }, common));
    else if (f.type === "select") ctl = h("select", common, [h("option", { key: "", value: "" }, f.placeholder || "Select")].concat((f.options || []).map(function (o) { return h("option", { key: o.value, value: o.value }, o.label); })));
    else if (f.type === "checkbox") return h("div", { className: "mj-field" },
      h("label", { className: "mj-check", htmlFor: id }, h("input", { type: "checkbox", id: id, checked: !!p.value, onChange: common.onChange }), f.label),
      err ? h("span", { className: "mj-field__err" }, "\u26a0 " + err) : null);
    else ctl = h("input", Object.assign({ type: f.type || "text" }, common));
    return h("div", { className: cx("mj-field", f.className) },
      f.label ? h("label", { htmlFor: id, className: "mj-field__label" }, f.label, f.required && !p.hideRequiredMarks ? h("span", { className: "mj-field__req" }, "*") : null) : null,
      ctl,
      f.description && !err ? h("span", { className: "mj-field__hint" }, f.description) : null,
      err ? h("span", { className: "mj-field__err" }, "\u26a0 " + err) : null);
  }
  function Form(p) {
    var fields = p.fields || [];
    var s = useState({}), vals = s[0], setVals = s[1];
    var e = useState({}), errs = e[0], setErrs = e[1];
    var pairs = p.rowPairs || [];
    function set(n, v) { setVals(Object.assign({}, vals, (function () { var o = {}; o[n] = v; return o; })())); if (errs[n]) { var c = Object.assign({}, errs); delete c[n]; setErrs(c); } }
    function submit(ev) {
      ev.preventDefault(); var er = {};
      fields.forEach(function (f) {
        var v = vals[f.name];
        if (f.required && !v) er[f.name] = (typeof f.label === "string" ? f.label : "This field") + " is required";
        else if (f.type === "email" && v && !/^\S+@\S+\.\S+$/.test(v)) er[f.name] = "Enter a valid email address";
      });
      setErrs(er); if (!Object.keys(er).length && p.onSubmit) p.onSubmit(vals);
    }
    var byName = {}; fields.forEach(function (f) { byName[f.name] = f; });
    var paired = {}; pairs.forEach(function (pr) { paired[pr[1]] = true; });
    var items = [];
    fields.forEach(function (f) {
      if (paired[f.name]) return;
      var pr = pairs.filter(function (x) { return x[0] === f.name; })[0];
      var el = function (ff) { return h(Field, { key: ff.name, field: ff, value: vals[ff.name], error: errs[ff.name], onChange: set, hideRequiredMarks: p.hideRequiredMarks }); };
      items.push(pr ? h("div", { key: f.name, className: "mj-form__pair" }, el(f), el(byName[pr[1]])) : el(f));
    });
    return h("form", { className: cx("mj-form", p.className), onSubmit: submit, noValidate: true },
      p.title ? h("h4", { className: "mj-form__title" }, p.title) : null,
      p.description ? h("p", { className: "mj-form__desc" }, p.description) : null,
      items,
      h(Button, { type: "submit", block: true, disabled: p.isLoading }, p.submitLabel || "Submit"));
  }

  var MJ_REG = {};
  function reg(n, c) { MJ_REG[n] = c; }

  /* ===== P ===== */
/* ---------- Primitives (ui/*): Input, Textarea, Checkbox, Radio, Switch, Select, Skeleton, Dialog, Sheet, Accordion, Popover, Calendar, Tabs ---------- */
function mjCtl(p, extra) {
  return Object.assign({ id: p.id, name: p.name, disabled: p.disabled, placeholder: p.placeholder, "aria-invalid": p.invalid ? true : undefined, className: cx("mj-input", p.invalid && "is-invalid", extra, p.className) }, p.value !== undefined ? { value: p.value } : { defaultValue: p.defaultValue }, p.onChange ? { onChange: p.onChange } : {});
}
function Input(p) {
  var inner = h("input", Object.assign({ type: p.type || "text" }, mjCtl(p, p.icon ? "mj-input--icon" : "")));
  if (!p.icon) return inner;
  return h("span", { className: "mj-ig" }, h("span", { className: "mj-ig__icon", "aria-hidden": true }, p.icon), inner);
}
function Textarea(p) { return h("textarea", Object.assign({ rows: p.rows || 4 }, mjCtl(p, "mj-input--area"))); }
function Checkbox(p) {
  return h("label", { className: cx("mj-check", p.disabled && "is-disabled") },
    h("input", { type: "checkbox", disabled: p.disabled, defaultChecked: p.defaultChecked, checked: p.checked, onChange: p.onChange }), h("span", null, p.label));
}
function Radio(p) {
  var opts = p.options || [], s = useState(p.defaultValue || "");
  return h("div", { role: "radiogroup", className: "mj-radios" }, opts.map(function (o) {
    return h("label", { key: o.value, className: "mj-check" }, h("input", { type: "radio", name: p.name || "mj-radio", value: o.value, checked: (p.value !== undefined ? p.value : s[0]) === o.value, onChange: function () { s[1](o.value); if (p.onChange) p.onChange(o.value); } }), h("span", null, o.label));
  }));
}
function Switch(p) {
  var s = useState(!!p.defaultChecked), on = p.checked !== undefined ? p.checked : s[0];
  return h("button", { type: "button", role: "switch", "aria-checked": on, "aria-label": p.label, disabled: p.disabled, className: cx("mj-switch", on && "is-on"), onClick: function () { s[1](!on); if (p.onChange) p.onChange(!on); } }, h("span", { className: "mj-switch__thumb" }));
}
function Select(p) {
  return h("span", { className: "mj-select" }, h("select", mjCtl(p, ""), [h("option", { key: "", value: "" }, p.placeholder || "Select")].concat((p.options || []).map(function (o) { return h("option", { key: o.value, value: o.value }, o.label); }))), h("span", { className: "mj-select__chev", "aria-hidden": true }, "\u2304"));
}
function Skeleton(p) { return h("span", { "aria-hidden": true, className: cx("mj-skeleton", p.className), style: Object.assign({ width: p.width || "100%", height: p.height || 16 }, p.circle ? { borderRadius: "9999px" } : {}) }); }
function Dialog(p) {
  if (!p.open) return null;
  return h("div", { className: "mj-overlay", onClick: p.onClose }, h("div", { role: "dialog", "aria-modal": true, className: "mj-dialog", onClick: function (e) { e.stopPropagation(); } },
    h("button", { type: "button", className: "mj-dialog__x", "aria-label": "Close", onClick: p.onClose }, "\u00d7"),
    p.title ? h("h3", { className: "mj-dialog__title" }, p.title) : null,
    p.description ? h("p", { className: "mj-dialog__desc" }, p.description) : null,
    p.children, p.footer ? h("div", { className: "mj-dialog__foot" }, p.footer) : null));
}
function Sheet(p) {
  if (!p.open) return null;
  return h("div", { className: "mj-overlay mj-overlay--sheet", onClick: p.onClose }, h("aside", { role: "dialog", "aria-modal": true, className: cx("mj-sheet", "mj-sheet--" + (p.side || "right")), onClick: function (e) { e.stopPropagation(); } },
    h("div", { className: "mj-sheet__head" }, h("h3", null, p.title), h("button", { type: "button", "aria-label": "Close", onClick: p.onClose }, "\u00d7")), h("div", { className: "mj-sheet__body" }, p.children)));
}
function Accordion(p) {
  var s = useState(p.defaultOpen === undefined ? 0 : p.defaultOpen), open = s[0];
  return h("div", { className: "mj-acc" }, (p.items || []).map(function (it, i) {
    var o = open === i;
    return h("div", { key: i, className: cx("mj-acc__item", o && "is-open") },
      h("button", { type: "button", "aria-expanded": o, className: "mj-acc__trigger", onClick: function () { s[1](o ? -1 : i); } }, it.title, h("span", { className: "mj-acc__chev", "aria-hidden": true }, "\u2304")),
      o ? h("div", { className: "mj-acc__panel" }, it.content) : null);
  }));
}
function Popover(p) {
  var s = useState(!!p.defaultOpen);
  return h("span", { className: "mj-pop" }, h("span", { onClick: function () { s[1](!s[0]); } }, p.trigger), s[0] ? h("div", { className: "mj-pop__box", role: "dialog" }, p.children) : null);
}
function Calendar(p) {
  var y = p.year || 2026, m = p.month === undefined ? 11 : p.month, sel = useState(p.selected || 19);
  var first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate(), cells = [];
  for (var i = 0; i < first; i++) cells.push(h("span", { key: "b" + i }));
  for (var d = 1; d <= days; d++) (function (d) { cells.push(h("button", { type: "button", key: d, className: cx("mj-cal__day", sel[0] === d && "is-sel"), onClick: function () { sel[1](d); } }, d)); })(d);
  return h("div", { className: "mj-cal" }, h("div", { className: "mj-cal__head" }, h("span", null, new Date(y, m, 1).toLocaleString("en", { month: "long", year: "numeric" }))),
    h("div", { className: "mj-cal__grid" }, ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(function (w) { return h("span", { key: w, className: "mj-cal__dow" }, w); }), cells));
}
function Tabs(p) {
  var s = useState(p.defaultValue || (p.tabs && p.tabs[0].value));
  return h("div", { className: cx("mj-tabs", p.variant === "pill" && "mj-tabs--pill") },
    h("div", { role: "tablist", className: "mj-tabs__list" }, (p.tabs || []).map(function (t) { return h("button", { key: t.value, role: "tab", type: "button", "aria-selected": s[0] === t.value, className: cx("mj-tabs__tab", s[0] === t.value && "is-active"), onClick: function () { s[1](t.value); } }, t.label); })),
    h("div", { className: "mj-tabs__panel", role: "tabpanel" }, (p.tabs || []).filter(function (t) { return t.value === s[0]; }).map(function (t) { return t.content; })));
}
reg("Input", Input); reg("Textarea", Textarea); reg("Checkbox", Checkbox); reg("Radio", Radio); reg("Switch", Switch); reg("Select", Select);
reg("Skeleton", Skeleton); reg("Dialog", Dialog); reg("Sheet", Sheet); reg("Accordion", Accordion); reg("Popover", Popover); reg("Calendar", Calendar); reg("Tabs", Tabs);

  /* ===== A ===== */
  /* ===== Majeurs site components (agent A, prefix mjs-) ===== */
  var MJS_ICONS = {
    arrow: '<path d="M18 8L22 12L18 16"/><path d="M2 12H22"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    badge: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.78 4.78 4 4 0 0 1-6.74 0 4 4 0 0 1-4.78-4.78 4 4 0 0 1 0-6.75Z"/><path d="m9 12 2 2 4-4"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    basket: '<path d="m15 11-1 9"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"/><path d="m5 11 4-7"/><path d="m9 11 1 9"/>',
    menu: '<path d="M4 12h16"/><path d="M4 6h16"/><path d="M4 18h16"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    minus: '<path d="M5 12h14"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    hammer: '<path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'
  };
  function MjsIc(name, size, sw, cls) {
    return h("svg", { width: size || 16, height: size || 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: sw || 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, className: cls, dangerouslySetInnerHTML: { __html: MJS_ICONS[name] } });
  }
  var MJS_WOOD = "repeating-linear-gradient(92deg,#5a4636 0,#6b5441 3px,#4f3d2f 7px,#624c3a 12px)";
  var MJS_PHOTO = "linear-gradient(135deg,#cdbfa9,#a58f74 55%,#7d6a55)";

  function MjsLogo(w) {
    var inner = typeof LOGO_INNER !== "undefined" ? LOGO_INNER : null;
    if (!inner) return h("span", { className: "mjs-wordmark", style: { fontSize: Math.round(w / 6) } }, "MAJEURS");
    return h("svg", { className: "mjs-logo", role: "img", "aria-label": "Majeurs", width: w, height: Math.round(w * 101 / 653), viewBox: "0 0 653 101", fill: "none", style: { color: "var(--black)" }, dangerouslySetInnerHTML: { __html: inner } });
  }

  /* ---------- CtaLink ---------- */
  var MJS_CTA = { primary: "mjs-cta--primary", outline: "mjs-cta--outline", light: "mjs-cta--light", outlineLight: "mjs-cta--outline-light", small: "mjs-cta--small", hero: "mjs-cta--hero" };
  function MjsCtaLink(p) {
    var v = p.variant || "primary";
    if (v === "text") return h("a", { href: p.href || "#", className: cx("mjs-textlink", p.className), onClick: p.onClick }, p.label, MjsIc("arrow", 16, 1.5, "mjs-textlink__ic"));
    return h("a", { href: p.href || "#", className: cx("mjs-cta", MJS_CTA[v], p.className), onClick: p.onClick }, p.label, p.arrow || v === "hero" ? MjsIc("arrow", 24, 2, "mjs-cta__arrow") : null);
  }

  /* ---------- PageHero ---------- */
  function MjsPageHero(p) {
    var size = p.size || "banner", pos = p.position || "center";
    return h("section", { className: cx("mjs-hero", "mjs-hero--" + size, "mjs-hero--" + pos, p.className) },
      h("div", { className: "mjs-hero__img", style: { background: p.image || "linear-gradient(120deg,#6f5a46,#3d2f24 60%,#8a7258)" } }),
      h("div", { className: "mjs-hero__overlay", style: p.overlay ? { background: p.overlay } : null }),
      h("div", { className: cx("mjs-hero__body", size === "tall" && "mjs-hero__body--tall") },
        p.eyebrow ? h("p", { className: "mjs-eyebrow mjs-eyebrow--sand" }, p.eyebrow) : null,
        h("h1", { className: cx("mjs-hero__title", size === "tall" && "mjs-hero__title--tall") }, p.title),
        p.description ? h("p", { className: "mjs-hero__desc" }, p.description) : null,
        p.ctaLabel ? h(MjsCtaLink, { variant: "hero", label: p.ctaLabel, href: p.ctaHref }) : null,
        p.children));
  }

  /* ---------- TrustStrip ---------- */
  var MJS_TRUST_ICONS = ["users", "truck", "badge", "phone"];
  function MjsTrustStrip(p) {
    return h("section", { className: "mjs-trust" }, h("div", { className: "mjs-trust__in" },
      h("h2", { className: "mjs-h3 mjs-center" }, p.title),
      h("ul", { className: "mjs-trust__grid" }, (p.items || []).map(function (it, i) {
        return h("li", { key: it.title, className: "mjs-trust__item" }, MjsIc(MJS_TRUST_ICONS[i % 4], 24, 1.5, "mjs-trust__ic"), h("h3", null, it.title), h("p", null, it.text));
      }))));
  }

  /* ---------- SplitFeature ---------- */
  function MjsSplitFeature(p) {
    var Hd = p.as || "h2";
    return h("section", { className: cx("mjs-split", p.className) }, h("div", { className: "mjs-split__in" },
      h("div", { className: cx("mjs-split__media", p.imageSide === "right" && "mjs-split__media--right"), style: { background: p.image || MJS_PHOTO } }, p.media || null),
      h("div", { className: "mjs-split__text" },
        p.eyebrow ? h("p", { className: "mjs-eyebrow" }, p.eyebrow) : null,
        h(Hd, { className: "mjs-h3" }, p.title),
        p.children ? h("div", { className: "mjs-split__copy" }, p.children) : null,
        p.actions ? h("div", { className: "mjs-split__actions" }, p.actions) : null)));
  }

  /* ---------- ShopNowBand ---------- */
  function MjsShopNowBand(p) {
    var paras = typeof p.text === "string" ? [p.text] : (p.text || []);
    return h("section", { className: "mjs-band" },
      h("div", { className: "mjs-band__top" },
        h("div", { className: "mjs-band__wood", style: { background: p.background || MJS_WOOD } }),
        h("a", { href: p.href || "#", className: "mjs-band__photo", style: { background: p.photo || MJS_PHOTO } },
          h("span", { className: "mjs-band__sign" }, p.sign || "Shop Now"))),
      h("div", { className: "mjs-band__copy" }, paras.map(function (t) { return h("p", { key: t }, t); }),
        p.ctaLabel ? h("a", { href: p.href || "#", className: "mjs-cta mjs-cta--primary" }, p.ctaLabel) : null));
  }

  /* ---------- BlogCard ---------- */
  function MjsBlogCard(p) {
    var cats = p.categories || [];
    return h("article", { className: cx("mjs-blog", p.className) },
      h("a", { href: p.href || "#", "aria-label": p.title, className: "mjs-blog__media" }, h("span", { className: "mjs-blog__img", style: { background: p.image || MJS_PHOTO } })),
      cats.length ? h("p", { className: "mjs-blog__cats" }, MjsIc("tag", 14), cats.join(" \u00b7 ")) : null,
      h("h3", { className: "mjs-blog__title" }, h("a", { href: p.href || "#" }, p.title)),
      h("a", { href: p.href || "#", tabIndex: -1, className: "mjs-blog__read" }, "Read blog", MjsIc("arrow", 16, 1.5, "mjs-blog__arrow")));
  }

  /* ---------- CurrencySwitcher ---------- */
  var MJS_CURRENCIES = [{ code: "USD", label: "USD", flag: "\ud83c\uddfa\ud83c\uddf8" }, { code: "NGN", label: "NGN", flag: "\ud83c\uddf3\ud83c\uddec" }, { code: "GBP", label: "GBP", flag: "\ud83c\uddec\ud83c\udde7" }, { code: "EUR", label: "EUR", flag: "\ud83c\uddea\ud83c\uddfa" }];
  function MjsCurrencySwitcher(p) {
    var opts = p.options || MJS_CURRENCIES;
    var st = useState(p.currency || "NGN"), code = st[0], setCode = st[1];
    var o = useState(!!p.defaultOpen), open = o[0], setOpen = o[1];
    var cur = opts.filter(function (c) { return c.code === code; })[0] || opts[0];
    return h("div", { className: "mjs-cur", onMouseLeave: function () { setOpen(false); }, onBlur: function (e) { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); } },
      h("button", { type: "button", className: "mjs-cur__btn", "aria-label": "Currency: " + cur.code + ". Change currency", "aria-expanded": open, onClick: function () { setOpen(!open); } },
        h("span", { "aria-hidden": true, className: "mjs-cur__flag" }, cur.flag), h("span", { className: "mjs-cur__code" }, cur.code),
        MjsIc("chev", 14, 1.5, cx("mjs-cur__chev", open && "is-open"))),
      open ? h("ul", { className: "mjs-cur__list" }, opts.map(function (c) {
        return h("li", { key: c.code }, h("a", { href: "?currency=" + c.code, "aria-current": c.code === cur.code ? "true" : undefined, className: cx("mjs-cur__opt", c.code === cur.code && "is-current"),
          onClick: function (e) { e.preventDefault(); setCode(c.code); setOpen(false); if (p.onChange) p.onChange(c.code); } }, h("span", { "aria-hidden": true }, c.flag), c.label));
      })) : null);
  }

  /* ---------- MobileMenu ---------- */
  var MJS_TOP = ["About", "Catalogue", "Furniture Care", "Trade Program"];
  var MJS_MAIN = ["Custom-Made Furniture", "Our Collections"];
  var MJS_CATS = ["Armchair", "Beds", "Children", "Office", "Sofa", "Stool", "Table"];
  function MjsMobileMenu(p) {
    var s = useState(!!p.shopOpen), shop = s[0], setShop = s[1];
    if (p.open === false) return null;
    return h("nav", { id: "mobile-menu", "aria-label": "Mobile", className: cx("mjs-mm", p.className) },
      h("div", { className: "mjs-mm__in" },
        h("button", { type: "button", className: "mjs-mm__item", "aria-expanded": shop, onClick: function () { setShop(!shop); } }, "Shop", MjsIc(shop ? "minus" : "plus", 16, 1.5)),
        shop ? h("ul", { className: "mjs-mm__sub" }, [h("li", { key: "all" }, h("a", { href: "#" }, "All products"))].concat((p.categories || MJS_CATS).map(function (c) { return h("li", { key: c }, h("a", { href: "#" }, c)); }))) : null,
        (p.mainNav || MJS_MAIN).map(function (l) { return h("a", { key: l, href: "#", className: "mjs-mm__item" }, l); }),
        h("div", { className: "mjs-mm__more" }, h("p", { className: "mjs-eyebrow mjs-eyebrow--charcoal" }, "More from Majeurs"),
          h("ul", null, (p.topBarLinks || MJS_TOP).map(function (l) { return h("li", { key: l }, h("a", { href: "#" }, l, MjsIc("arrow", 14, 1.5))); })))));
  }

  /* ---------- SiteHeader ---------- */
  function MjsSiteHeader(p) {
    var m = useState(!!p.menuOpen), menu = m[0], setMenu = m[1];
    var count = p.cartCount == null ? 0 : p.cartCount;
    var compact = !!p.compact;
    return h("div", { className: cx("mjs-hdr", compact && "mjs-hdr--compact", p.className) },
      h("div", { className: "mjs-hdr__top" }, h("nav", { "aria-label": "Company", className: "mjs-hdr__topin" }, (p.topBarLinks || MJS_TOP).map(function (l) { return h("a", { key: l, href: "#" }, l); }))),
      h("header", { className: "mjs-hdr__bar" }, h("div", { className: "mjs-hdr__in" },
        h("a", { href: "#", "aria-label": "Majeurs home", className: "mjs-hdr__logo" }, MjsLogo(compact ? 104 : 151)),
        h("nav", { "aria-label": "Main", className: "mjs-hdr__nav" },
          h("a", { href: "#", className: "mjs-hdr__link" }, "Shop", MjsIc("chev", 14, 1.5)),
          (p.mainNav || MJS_MAIN).map(function (l) { return h("a", { key: l, href: "#", className: "mjs-hdr__link" }, l); })),
        h("div", { className: "mjs-hdr__actions" },
          h("a", { href: "#", title: "My account", "aria-label": "My account", className: "mjs-ib" }, MjsIc("user", 18)),
          h("button", { type: "button", "aria-label": "Search products", className: "mjs-ib" }, MjsIc("search", 18)),
          h("button", { type: "button", "aria-label": "Cart, " + count + " items", className: "mjs-ib mjs-ib--rel", onClick: p.onCart }, MjsIc("basket", 19),
            count > 0 ? h("span", { className: "mjs-ib__badge" }, count) : null),
          h(MjsCurrencySwitcher, { currency: p.currency || "NGN" }),
          h("button", { type: "button", "aria-label": menu ? "Close menu" : "Open menu", "aria-expanded": menu, "aria-controls": "mobile-menu", className: "mjs-ib mjs-hdr__burger", onClick: function () { setMenu(!menu); } },
            MjsIc(menu ? "x" : "menu", 24, menu ? 1.5 : 1.75))))),
      menu ? h(MjsMobileMenu, { className: "mjs-mm--abs" }) : null);
  }

  /* ---------- SearchForm ---------- */
  var MJS_SUGG = [{ title: "Adaeze Lounge Chair", eyebrow: "Armchair", meta: "\u20a6611,178.93" }, { title: "Ife Three-Seater Sofa", eyebrow: "Sofa", meta: "\u20a62,450,000.00" }, { title: "Okoro Dining Table", eyebrow: "Table", meta: "\u20a61,380,500.00" }, { title: "Zaria Writing Desk", eyebrow: "Office", meta: "\u20a6920,000.00" }];
  function MjsSearchForm(p) {
    var panel = p.variant === "panel";
    var v = useState(p.defaultValue || ""), val = v[0], setVal = v[1];
    var a = useState(-1), active = a[0], setActive = a[1];
    var x = useState(true), expanded = x[0], setExpanded = x[1];
    var term = val.trim();
    var pool = p.suggestions || [];
    var items = term.length >= 3 ? pool.filter(function (s) { return s.title.toLowerCase().indexOf(term.toLowerCase()) > -1 || (s.eyebrow || "").toLowerCase().indexOf(term.toLowerCase()) > -1; }) : [];
    var show = pool.length > 0 && expanded && term.length >= 3;
    function key(e) {
      if (!show) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!items.length) return; setActive(e.key === "ArrowDown" ? (active + 1) % items.length : active <= 0 ? items.length - 1 : active - 1); }
      else if (e.key === "Escape") { e.stopPropagation(); setExpanded(false); setActive(-1); }
    }
    return h("div", { className: cx("mjs-sf", p.className) },
      h("form", { className: cx("mjs-sf__form", panel && "mjs-sf__form--panel"), role: "search", onSubmit: function (e) { e.preventDefault(); if (p.onSearch) p.onSearch(term); } },
        h("div", { className: "mjs-sf__field" },
          panel ? MjsIc("search", 20, 1.5, "mjs-sf__icon") : null,
          h("input", { type: "search", className: cx("mjs-sf__input", panel && "mjs-sf__input--panel"), placeholder: p.placeholder || "Search Products...", autoComplete: "off", value: val,
            role: pool.length ? "combobox" : undefined, "aria-expanded": show, "aria-autocomplete": pool.length ? "list" : undefined,
            onChange: function (e) { setVal(e.target.value); setExpanded(true); setActive(-1); }, onKeyDown: key })),
        h("button", { type: "submit", "aria-label": "Search", className: cx("mjs-sf__btn", panel && "mjs-sf__btn--panel") }, panel ? MjsIc("arrow", 16, 2) : MjsIc("search", 14, 2))),
      show ? h("div", { className: cx("mjs-sf__pop", panel && "mjs-sf__pop--panel") },
        h("ul", { role: "listbox", "aria-label": "Suggestions", className: cx(panel ? "mjs-sf__list--panel" : "mjs-sf__list") }, items.map(function (s, i) {
          return h("li", { key: s.title, role: "option", "aria-selected": i === active }, h("a", { href: "#", tabIndex: -1, onMouseEnter: function () { setActive(i); }, className: cx("mjs-sf__opt", i === active && "is-active") },
            h("span", { className: cx("mjs-sf__thumb", panel && "mjs-sf__thumb--lg") }),
            h("span", { className: "mjs-sf__txt" }, h("span", { className: "mjs-sf__eb" }, s.eyebrow), h("span", { className: cx("mjs-sf__ti", panel && "mjs-sf__ti--lg") }, s.title), h("span", { className: "mjs-sf__me" }, s.meta))));
        })),
        !items.length ? h("p", { className: "mjs-sf__none" }, "No products match \u201c" + term + "\u201d.") : null,
        h("a", { href: "#", tabIndex: -1, className: "mjs-sf__all" }, "See all results for \u201c" + term + "\u201d", MjsIc("arrow", 16, 1.5))) : null);
  }

  /* ---------- InnerCircleSignup ---------- */
  function MjsInnerCircleSignup(p) {
    var s = useState({}), vals = s[0], setVals = s[1];
    var d = useState(false), done = d[0], setDone = d[1];
    var e = useState({}), errs = e[0], setErrs = e[1];
    function set(n, v) { var o = Object.assign({}, vals); o[n] = v; setVals(o); }
    function submit(ev) {
      ev.preventDefault(); var er = {};
      if (!vals.first_name) er.first_name = "First name is required";
      if (!vals.last_name) er.last_name = "Last name is required";
      if (!vals.email || !/^\S+@\S+\.\S+$/.test(vals.email)) er.email = "Enter a valid email address";
      setErrs(er); if (!Object.keys(er).length) { setDone(true); if (p.onSubmit) p.onSubmit(vals); }
    }
    function fld(name, type, ph) {
      return h("div", { className: "mjs-ic__f" }, h("input", { type: type, name: name, placeholder: ph, "aria-label": ph, "aria-invalid": !!errs[name], value: vals[name] || "", onChange: function (ev) { set(name, ev.target.value); }, className: cx("mj-input", "mjs-ic__input", errs[name] && "is-invalid") }),
        errs[name] ? h("span", { className: "mj-field__err" }, "\u26a0 " + errs[name]) : null);
    }
    return h("section", { className: "mjs-ic" }, h("div", { className: "mjs-ic__in" },
      h("p", { className: "mjs-ic__kicker" }, p.kicker || "Be the first to know"),
      h("h2", { className: "mjs-ic__title" }, p.title || "Join the Inner Circle to be the first to grab our new and rarest collection"),
      h("p", { className: "mjs-ic__text" }, p.text || "We offer premium first-look opportunities to our inner circle members for our latest products and services. Just tell us where to send it when they drop!"),
      done ? h("p", { className: "mjs-ic__done", role: "status" }, "Thank you. You are on the list.")
      : h("form", { className: "mjs-ic__form", onSubmit: submit, noValidate: true },
        h("div", { className: "mjs-ic__pair" }, fld("first_name", "text", "First Name"), fld("last_name", "text", "Last Name")),
        fld("email", "email", "Enter Email Address"), fld("phone", "tel", "Phone number (optional)"),
        h(Button, { type: "submit", block: true }, "Sign up"))));
  }

  /* ---------- CustomizeCta ---------- */
  function MjsCustomizeCta(p) {
    return h("section", { className: cx(!p.fullBleed && "mjs-cc--pad", p.className) },
      h("div", { className: cx("mjs-cc", p.fullBleed && "mjs-cc--full") },
        h("div", { className: "mjs-cc__img", style: { background: p.image || "linear-gradient(120deg,#7b6650,#3c2f25 65%,#8d7a62)" } }),
        h("div", { className: "mjs-cc__overlay", "aria-hidden": true }),
        h("div", { className: "mjs-cc__body" },
          h("p", { className: "mjs-cc__eb" }, p.eyebrow || "Made for you"),
          h("p", { className: "mjs-cc__title" }, p.title || "Customize your furniture style"),
          h("a", { href: p.href || "#", className: "mjs-cta mjs-cta--primary mjs-cc__cta" }, p.ctaLabel || "Start your custom order", MjsIc("arrow", 20, 2, "mjs-cta__arrow")))));
  }

  /* ---------- Pagination ---------- */
  function MjsPagination(p) {
    var s = useState(p.page || 1), page = s[0], setPage = s[1];
    var total = p.totalPages || 1;
    if (total <= 1) return null;
    var nums = []; for (var i = 1; i <= total; i++) nums.push(i);
    return h("nav", { "aria-label": "Pagination", className: cx("mjs-pg", p.className) }, nums.map(function (n) {
      return h("a", { key: n, href: "#", "aria-current": n === page ? "page" : undefined, className: cx("mjs-pg__n", n === page && "is-current"), onClick: function (e) { e.preventDefault(); setPage(n); if (p.onChange) p.onChange(n); } }, n);
    }));
  }

  /* ---------- MiniCart ---------- */
  var MJS_ITEMS = [{ key: "a", name: "Adaeze Lounge Chair", options: ["Fabric: Ankara Rust", "Legs: Iroko"], quantity: 1, price: 611178.93 }, { key: "b", name: "Okoro Dining Table", options: ["Size: 6-seater"], quantity: 2, price: 1380500 }];
  function mjsNaira(n) { return "\u20a6" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function MjsMiniCart(p) {
    var s = useState(p.items || MJS_ITEMS), items = s[0], setItems = s[1];
    function upd(k, d) { setItems(items.map(function (i) { return i.key === k ? Object.assign({}, i, { quantity: Math.max(1, i.quantity + d) }) : i; })); }
    function rm(k) { setItems(items.filter(function (i) { return i.key !== k; })); }
    var count = items.reduce(function (a, i) { return a + i.quantity; }, 0);
    var sub = items.reduce(function (a, i) { return a + i.quantity * i.price; }, 0);
    return h("aside", { className: cx("mjs-mc", p.className), role: "dialog", "aria-label": "Your cart" },
      h("div", { className: "mjs-mc__head" }, h("h2", null, "Your cart"), h("p", null, count + (count === 1 ? " item" : " items")), h("button", { type: "button", "aria-label": "Close", className: "mjs-mc__close", onClick: p.onClose }, MjsIc("x", 16))),
      items.length ? [
        h("ul", { key: "l", "aria-label": "Items in your cart", className: "mjs-mc__list" }, items.map(function (it) {
          return h("li", { key: it.key, className: "mjs-mc__line" },
            h("span", { className: "mjs-mc__thumb", "aria-hidden": true }),
            h("div", { className: "mjs-mc__info" },
              h("div", { className: "mjs-mc__row" }, h("a", { href: "#", className: "mjs-mc__name" }, it.name),
                h("button", { type: "button", "aria-label": "Remove " + it.name, className: "mjs-mc__rm", onClick: function () { rm(it.key); } }, MjsIc("x", 16))),
              it.options.map(function (o) { return h("p", { key: o, className: "mjs-mc__opt" }, o); }),
              h("div", { className: "mjs-mc__row mjs-mc__row--end" },
                h("div", { role: "group", "aria-label": "Quantity of " + it.name, className: "mjs-qty" },
                  h("button", { type: "button", "aria-label": "Decrease quantity", disabled: it.quantity <= 1, onClick: function () { upd(it.key, -1); } }, MjsIc("minus", 14)),
                  h("span", { "aria-live": "polite" }, it.quantity),
                  h("button", { type: "button", "aria-label": "Increase quantity", onClick: function () { upd(it.key, 1); } }, MjsIc("plus", 14))),
                h("p", { className: "mjs-mc__total" }, mjsNaira(it.quantity * it.price)))));
        })),
        h("div", { key: "f", className: "mjs-mc__foot" },
          h("div", { className: "mjs-mc__sub" }, h("span", null, "Subtotal"), h("span", null, mjsNaira(sub))),
          h("p", { className: "mjs-mc__note" }, "Delivery and VAT are worked out at checkout."),
          h("a", { href: "#", className: "mjs-cta mjs-cta--primary mjs-cta--block" }, "Checkout", MjsIc("arrow", 20, 2, "mjs-cta__arrow")),
          h("a", { href: "#", className: "mjs-cta mjs-cta--outline-ink mjs-cta--block" }, "View cart"))
      ] : h("div", { className: "mjs-mc__empty" }, h("p", { className: "mjs-mc__eh" }, "Your cart is empty"), h("p", { className: "mjs-mc__et" }, "Pieces you add will show up here."), h("a", { href: "#", className: "mjs-cta mjs-cta--primary" }, "Browse the shop")));
  }

  /* ---------- CartSummary ---------- */
  var MJS_ASSURE = [["hammer", "Made to order", "Every piece is made for you in our Lagos workshop. Production takes 4 to 6 weeks per product.", "FAQs"], ["truck", "Door-to-door delivery", "To Nigeria, other African countries, the UK, Europe and the USA. International orders travel in protective crates.", "Shipping policy"], ["shield", "12-month warranty", "Covers manufacturing faults, materials and workmanship from the day of delivery.", "Warranty policy"], ["rotate", "30-day returns", "On unused pieces in their original condition. Made-to-order pieces can be exchanged or credited.", "Returns policy"]];
  function MjsCouponForm(p) {
    var s = useState(""), code = s[0], setCode = s[1];
    var e = useState(""), err = e[0], setErr = e[1];
    return h("form", { className: "mjs-cp", noValidate: true, onSubmit: function (ev) { ev.preventDefault(); if (!code.trim()) { setErr("Please enter a coupon code"); return; } setErr(""); if (p.onApply) p.onApply(code.trim()); setCode(""); } },
      h("label", { htmlFor: p.id || "mjs-coupon", className: "mjs-cp__l" }, "Have a coupon?"),
      h("div", { className: "mjs-cp__row" },
        h("input", { id: p.id || "mjs-coupon", type: "text", autoComplete: "off", placeholder: "Coupon code", "aria-invalid": err ? true : undefined, value: code, onChange: function (ev) { setCode(ev.target.value); }, className: "mjs-cp__in" }),
        h("button", { type: "submit", className: "mjs-cp__btn" }, "Apply")),
      err ? h("p", { className: "mjs-cp__err" }, err) : null);
  }
  function MjsCartSummary(p) {
    var c = p.cart || { count: 3, subtotal: "\u20a63,371,178.93", coupons: [{ code: "welcome10", discount: "\u20a6337,117.89" }], shipping: null, total: "\u20a63,034,061.04" };
    var s = useState(c.coupons), coupons = s[0], setCoupons = s[1];
    return h("aside", { "aria-labelledby": "mjs-os-title", className: cx("mjs-cs", p.className) },
      h("div", { className: "mjs-cs__box" },
        h("h2", { id: "mjs-os-title", className: "mjs-cs__h" }, "Order summary"),
        h("dl", { className: "mjs-cs__dl" },
          h("div", null, h("dt", null, "Subtotal (" + c.count + (c.count === 1 ? " item)" : " items)")), h("dd", null, c.subtotal)),
          coupons.map(function (cp) {
            return h("div", { key: cp.code, className: "mjs-cs__cp" }, h("dt", null, h("span", null, "Coupon: ", h("span", { className: "mjs-up" }, cp.code)),
              h("button", { type: "button", className: "mjs-link-sm", onClick: function () { setCoupons(coupons.filter(function (x) { return x.code !== cp.code; })); } }, "Remove")), h("dd", null, "\u2212" + cp.discount));
          }),
          h("div", null, h("dt", null, "Shipping"), h("dd", { className: "mjs-right" }, c.shipping || "Calculated at checkout")),
          h("div", { className: "mjs-cs__total" }, h("dt", null, "Total"), h("dd", null, coupons.length ? c.total : c.subtotal))),
        h(MjsCouponForm, { id: "mjs-cs-coupon" }),
        h("a", { href: "#", className: "mjs-cta mjs-cta--primary mjs-cta--block" }, "Proceed to checkout", MjsIc("arrow", 20, 2, "mjs-cta__arrow")),
        h("a", { href: "#", className: "mjs-cta mjs-cta--whatsapp mjs-cta--block" }, MjsIc("chat", 20, 1.75), "Order via WhatsApp")),
      h("ul", { className: "mjs-cs__assure" }, MJS_ASSURE.map(function (a) {
        return h("li", { key: a[1] }, MjsIc(a[0], 20, 1.5, "mjs-cs__aic"), h("div", null, h("p", { className: "mjs-cs__at" }, a[1]), h("p", { className: "mjs-cs__ax" }, a[2] + " ", h("a", { href: "#", className: "mjs-link" }, a[3]))));
      }).concat([h("li", { key: "help" }, MjsIc("phone", 20, 1.5, "mjs-cs__aic"), h("div", null, h("p", { className: "mjs-cs__at" }, "Need help with your order?"), h("p", { className: "mjs-cs__ax" }, "Call ", h("a", { href: "#", className: "mjs-link" }, "+234 800 000 0000"), " or email ", h("a", { href: "#", className: "mjs-link" }, "orders@majeurs.com"), ".")))])));
  }

  /* ---------- FilterSidebar ---------- */
  var MJS_PRICES = ["Under \u20a6500,000", "\u20a6500,000 to \u20a61,000,000", "\u20a61,000,000 to \u20a62,500,000", "Over \u20a62,500,000"];
  var MJS_MATS = [["Iroko", 14], ["Mahogany", 9], ["Ankara fabric", 21], ["Leather", 7], ["Rattan", 5]];
  function MjsFilterSection(p) {
    return h("div", { className: "mjs-fs__sec" },
      h("button", { type: "button", "aria-expanded": p.open, onClick: p.onToggle, className: "mjs-fs__head" }, p.title, MjsIc(p.open ? "minus" : "plus", 16, 1.5)),
      p.open ? h("div", { className: "mjs-fs__body" }, p.children) : null);
  }
  function MjsFilterSidebar(p) {
    var cats = p.categories || MJS_CATS, prices = p.prices || MJS_PRICES, mats = p.materials || MJS_MATS;
    var o = useState(p.openSection || "categories"), open = o[0], setOpen = o[1];
    var pr = useState(p.price == null ? -1 : p.price), price = pr[0], setPrice = pr[1];
    var m = useState(p.selectedMaterials || []), sel = m[0], setSel = m[1];
    var ac = p.activeCategory;
    function tog(k) { setOpen(open === k ? null : k); }
    function toggleMat(n) { setSel(sel.indexOf(n) > -1 ? sel.filter(function (x) { return x !== n; }) : sel.concat([n])); }
    return h("aside", { "aria-label": "Product filters", className: cx("mjs-fs", p.className) },
      h("p", { className: "mjs-fs__lab" }, "Filter by:"),
      h(MjsSearchForm, { placeholder: "Search Products...", suggestions: MJS_SUGG }),
      h("div", { className: "mjs-fs__list" },
        h(MjsFilterSection, { title: "Filter by Categories", open: open === "categories", onToggle: function () { tog("categories"); } },
          h("ul", { className: "mjs-fs__ul" }, cats.map(function (c) { return h("li", { key: c }, h("a", { href: "#", className: cx("mjs-fs__a", ac === c && "is-on") }, c)); }))),
        h(MjsFilterSection, { title: "Filter by Prices", open: open === "prices", onToggle: function () { tog("prices"); } },
          h("ul", { className: "mjs-fs__ul" }, prices.map(function (l, i) { return h("li", { key: l }, h("button", { type: "button", "aria-pressed": price === i, className: cx("mjs-fs__a", price === i && "is-on"), onClick: function () { setPrice(price === i ? -1 : i); } }, l)); }))),
        h(MjsFilterSection, { title: sel.length ? "Filter by Materials (" + sel.length + ")" : "Filter by Materials", open: open === "materials", onToggle: function () { tog("materials"); } },
          h("ul", { className: "mjs-fs__ul mjs-fs__ul--scroll" }, mats.map(function (mt) {
            var on = sel.indexOf(mt[0]) > -1;
            return h("li", { key: mt[0] }, h("label", { className: "mjs-fs__mat" },
              h("input", { type: "checkbox", checked: on, onChange: function () { toggleMat(mt[0]); }, className: "mjs-sr" }),
              h("span", { "aria-hidden": true, className: cx("mjs-fs__box", on && "is-on") }, on ? MjsIc("check", 12, 2) : null),
              h("span", { className: on ? "is-on" : null }, mt[0] + " ", h("span", { className: "mjs-fs__n" }, "(" + mt[1] + ")"))));
          })))),
      h("a", { href: "#", className: "mjs-cta mjs-cta--dark mjs-cta--block mjs-fs__reset", onClick: function (e) { e.preventDefault(); setPrice(-1); setSel([]); } }, "Reset filter"));
  }

  /* ---------- OrderSummary ---------- */
  var MJS_ORDER_ITEMS = [{ key: "a", name: "Adaeze Lounge Chair", options: ["Fabric: Ankara Rust"], quantity: 1, lineTotal: "\u20a6611,178.93" }, { key: "b", name: "Okoro Dining Table", options: ["Size: 6-seater"], quantity: 2, lineTotal: "\u20a62,761,000.00" }];
  function MjsOrderSummary(p) {
    var items = p.items || MJS_ORDER_ITEMS, pickup = p.delivery === "pickup";
    var rows = p.rows || [["Subtotal (3 items)", "\u20a63,372,178.93"], [pickup ? "Pickup" : "Shipping", pickup ? "Free (pickup)" : "\u20a685,000.00"], ["VAT (7.5%)", "\u20a6253,963.37"]];
    return h("div", { className: cx("mjs-os", p.className) },
      h("ul", { "aria-label": "Items in your order", className: "mjs-os__items" }, items.map(function (it) {
        return h("li", { key: it.key, className: "mjs-os__item" },
          h("div", { className: "mjs-os__thumb" }, h("span", { className: "mjs-os__qty", "aria-label": "Quantity " + it.quantity }, it.quantity)),
          h("div", { className: "mjs-os__info" }, h("p", { className: "mjs-os__name" }, it.name), it.options.map(function (o) { return h("p", { key: o, className: "mjs-os__opt" }, o); })),
          h("p", { className: "mjs-os__lt" }, it.lineTotal));
      })),
      h(MjsCouponForm, { id: "mjs-os-coupon" }),
      h("dl", { className: "mjs-os__dl" },
        rows.map(function (r) { return h("div", { key: r[0] }, h("dt", null, r[0]), h("dd", null, r[1])); }),
        h("div", { className: "mjs-os__total" }, h("dt", null, "Total"), h("dd", null, h("span", { className: "mjs-os__cur" }, p.currency || "NGN"), p.total || "\u20a63,711,142.30"))));
  }

  reg("PageHero", MjsPageHero);
  reg("TrustStrip", MjsTrustStrip);
  reg("SplitFeature", MjsSplitFeature);
  reg("ShopNowBand", MjsShopNowBand);
  reg("CtaLink", MjsCtaLink);
  reg("BlogCard", MjsBlogCard);
  reg("SiteHeader", MjsSiteHeader);
  reg("MobileMenu", MjsMobileMenu);
  reg("SearchForm", MjsSearchForm);
  reg("CurrencySwitcher", MjsCurrencySwitcher);
  reg("InnerCircleSignup", MjsInnerCircleSignup);
  reg("CustomizeCta", MjsCustomizeCta);
  reg("Pagination", MjsPagination);
  reg("MiniCart", MjsMiniCart);
  reg("CartSummary", MjsCartSummary);
  reg("FilterSidebar", MjsFilterSidebar);
  reg("OrderSummary", MjsOrderSummary);

  /* ===== B ===== */
  /* ================= Mande platform (agent B), prefix mjm- ================= */
  var MJM_ICONS = {
    bell: ["M10.268 21a2 2 0 0 0 3.464 0", "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"],
    down: ["m6 9 6 6 6-6"], right: ["m9 18 6-6-6-6"],
    dash: ["r:3,3,7,9,1", "r:14,3,7,5,1", "r:14,12,7,9,1", "r:3,16,7,5,1"],
    brief: ["M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", "r:2,6,20,14,2"],
    users: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "c:9,7,4", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
    file: ["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", "M14 2v4a2 2 0 0 0 2 2h4", "M16 13H8", "M16 17H8", "M10 9H8"],
    wallet: ["M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1", "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"],
    out: ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "m16 17 5-5-5-5", "M21 12H9"],
    clock: ["c:12,12,10", "M12 6v6l4 2"],
    arrow: ["M5 12h14", "m12 5 7 7-7 7"],
    alert: ["c:12,12,10", "M12 8v4", "M12 16h.01"],
    copy: ["r:8,8,14,14,2", "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"],
    check: ["M20 6 9 17l-5-5"],
    refresh: ["M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", "M21 3v5h-5", "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", "M8 16H3v5"],
    home: ["M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],
    redo: ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5"],
    leaf: ["M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z", "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"],
    user: ["M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", "c:12,7,4"],
    cart: ["c:8,21,1", "c:19,21,1", "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"],
    heart: ["M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"],
    search: ["c:11,11,8", "m21 21-4.3-4.3"],
    noimg: ["M2 2l20 20", "M10.41 10.41a2 2 0 1 1-2.83-2.83", "M13.5 13.5 6 21", "M18 12l3 3", "M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59", "M21 15V5a2 2 0 0 0-2-2H9"],
    star: ["M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"],
    hammer: ["m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9", "m18 15 4-4", "m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"]
  };
  function mjmIcon(name, size, sw, cls) {
    var inner = (MJM_ICONS[name] || []).map(function (d) {
      if (d.indexOf("c:") === 0) { var c = d.slice(2).split(","); return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; }
      if (d.indexOf("r:") === 0) { var r = d.slice(2).split(","); return '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="' + r[4] + '"/>'; }
      return '<path d="' + d + '"/>';
    }).join("");
    return h("svg", { className: cls, width: size || 16, height: size || 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: sw || 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: "false", dangerouslySetInnerHTML: { __html: inner } });
  }
  function mjmNaira(n) {
    var d = Math.round(n) === n ? 0 : 2;
    return "\u20a6" + n.toLocaleString("en-NG", { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function mjmKobo(k) { return mjmNaira(k / 100); }
  function MandeWordmark(p) {
    return h("span", { className: cx("mjm-wordmark", p.light && "mjm-wordmark--light", p.className) }, "MANDE");
  }

  /* ---------- MandeUserAvatar (frontend ui/userAvatar) ---------- */
  function MandeUserAvatar(p) {
    var name = p.name || "";
    var initials = name.split(" ").filter(Boolean).slice(0, 2).map(function (w) { return w[0].toUpperCase(); }).join("");
    var size = p.size || 36;
    return h("span", { className: cx("mjm mjm-avatar", p.className), style: { width: size, height: size, fontSize: p.fontSize || Math.round(size * 0.38) } },
      p.src ? h("span", { className: "mjm-avatar__img", style: { background: p.src }, role: "img", "aria-label": name }) : null,
      !p.src ? (initials || mjmIcon("user", Math.round(size / 2), 1.75)) : null);
  }

  /* ---------- MandeDashboardSidebar (frontend ui/dashboardSidebar) ---------- */
  function MandeSidebarLink(p) {
    var it = p.item;
    return h("a", { href: "#", "aria-current": it.isActive ? "page" : undefined, onClick: function (e) { e.preventDefault(); if (p.onNavigate) p.onNavigate(it); },
      className: cx("mjm-side__row", p.nested && "mjm-side__row--nested", it.isActive ? "mjm-side__row--active" : "mjm-side__row--idle") },
      mjmIcon(it.icon || "dash", p.nested ? 16 : 20, 1.75, "mjm-side__icon"), it.label,
      it.badge ? h("span", { className: "mjm-side__badge" }, it.badge, h("span", { className: "mjm-sr" }, " waiting")) : null);
  }
  function MandeDashboardSidebar(p) {
    var items = p.items || [];
    return h("aside", { className: cx("mjm mjm-side", p.className) },
      h("div", { className: "mjm-side__top" },
        h("div", { className: "mjm-side__logo" }, h("a", { href: "#", "aria-label": "MANDE, go to your dashboard", className: "mjm-side__logolink" }, h(MandeWordmark, null))),
        h("nav", { className: "mjm-side__nav" }, items.map(function (it) {
          return h("div", { key: it.label, className: "mjm-side__group" },
            h(MandeSidebarLink, { item: it, onNavigate: p.onNavigate }),
            it.children && it.children.length ? h("div", { className: "mjm-side__kids" },
              h("span", { className: "mjm-side__guide", "aria-hidden": true }),
              it.children.map(function (c) { return h(MandeSidebarLink, { key: c.label, item: c, nested: true, onNavigate: p.onNavigate }); })) : null);
        }))),
      h("div", { className: "mjm-side__bottom" },
        p.logout === undefined ? h("a", { href: "#", className: "mjm-side__row mjm-side__row--idle", onClick: function (e) { e.preventDefault(); } }, mjmIcon("out", 20, 1.75, "mjm-side__icon"), "Logout") : p.logout,
        p.standing ? h("div", { className: "mjm-side__standing" }, p.standing) : null,
        h("p", { className: "mjm-side__platform" }, p.platformName || "Platform")));
  }

  /* ---------- MandeTopbarControls (frontend ui/topbarControls) ---------- */
  function MandeTopbarControls(p) {
    var name = p.name || "", unread = !!p.hasUnread;
    var dot = unread ? h("span", { className: cx("mjm-bell__dot", p.mobile && "mjm-bell__dot--sm") }) : null;
    var bell = p.mobile
      ? h("button", { type: "button", className: "mjm-bell mjm-bell--bare", "aria-label": "Notifications" }, mjmIcon("bell", 20, 1.75, "mjm-bell__ico mjm-bell__ico--sm"), dot)
      : h("button", { type: "button", className: "mjm-bell", "aria-label": "Notifications", "data-open": p.bellOpen ? "" : undefined }, mjmIcon("bell", 18, 1.75, "mjm-bell__ico"), dot);
    var user = p.mobile
      ? h("button", { type: "button", className: "mjm-usercard mjm-usercard--bare", "aria-label": "Open user menu" }, h(MandeUserAvatar, { name: name, size: 32 }))
      : h("button", { type: "button", className: "mjm-usercard", "aria-haspopup": "menu", "aria-expanded": !!p.menuOpen, "data-open": p.menuOpen ? "" : undefined },
          h(MandeUserAvatar, { name: name, size: 28, fontSize: 12 }),
          name ? h("span", { className: "mjm-usercard__name" }, name) : null,
          mjmIcon("down", 16, 2, "mjm-usercard__chev"));
    var inner = [h("span", { key: "b", className: "mjm-topbar__cell" }, bell), h("span", { key: "u", className: "mjm-topbar__cell" }, user)];
    if (p.bar === false) return h("div", { className: cx("mjm mjm-controls", p.className) }, inner);
    return h("div", { className: cx("mjm", p.mobile ? "mjm-topbar mjm-topbar--mobile" : "mjm-topbar", p.className) },
      p.mobile ? h(MandeWordmark, null) : null,
      h("div", { className: "mjm-controls" }, inner));
  }

  /* ---------- MandeDashboardFrame (frontend ui/dashboardFrame) ---------- */
  function MandeDashboardFrame(p) {
    return h("div", { className: cx("mjm mjm-frame", p.className), style: p.height ? { minHeight: p.height } : undefined },
      p.sidebar,
      h("div", { className: "mjm-frame__col" },
        p.topbar,
        h("main", { className: "mjm-frame__main" }, p.beforeContent, p.children)));
  }

  /* ---------- MandeJobCard / MandeJobCardSkeleton (frontend ui/jobCard, jobCardSkeleton) ---------- */
  function MandeJobCard(p) {
    return h("div", { className: cx("mjm mjm-job", p.className) },
      h("div", { className: "mjm-job__img", style: { background: p.image || "linear-gradient(135deg,var(--mjm-mist-200),var(--mjm-mist-100))" } }),
      h("div", { className: "mjm-job__body" },
        h("div", null,
          h("h4", { className: "mjm-job__title" }, h("a", { href: p.href || "#", onClick: function (e) { e.preventDefault(); } }, p.title)),
          h("span", { className: "mjm-job__meta" }, p.meta)),
        h("p", { className: "mjm-job__desc" }, p.description),
        h("div", { className: "mjm-job__foot" },
          h("div", { className: "mjm-job__pay" },
            h("span", { className: "mjm-job__price" }, mjmNaira(p.price)),
            p.duration ? h("span", { className: "mjm-job__dur" }, mjmIcon("clock", 14, 2), h("span", null, h("span", { className: "mjm-sr" }, "Takes "), p.duration)) : null),
          p.trailing ? h("div", { className: "mjm-job__trail" }, p.trailing) : null)));
  }
  function MandeJobCardSkeleton(p) {
    return h("div", { className: cx("mjm mjm-job", p.className), "aria-hidden": true },
      h("i", { className: "mjm-skel mjm-job__img", style: { borderRadius: 0 } }),
      h("div", { className: "mjm-job__body" },
        h("div", { className: "mjm-col", style: { gap: 6 } }, h("i", { className: "mjm-skel", style: { height: 16, width: "75%" } }), h("i", { className: "mjm-skel", style: { height: 12, width: "50%" } })),
        h("div", { className: "mjm-col", style: { gap: 6 } }, h("i", { className: "mjm-skel", style: { height: 12, width: "100%" } }), h("i", { className: "mjm-skel", style: { height: 12, width: "66%" } })),
        h("div", { className: "mjm-job__foot mjm-job__foot--row" },
          h("div", { className: "mjm-col", style: { gap: 6 } }, h("i", { className: "mjm-skel", style: { height: 16, width: 80 } }), h("i", { className: "mjm-skel", style: { height: 12, width: 56 } })),
          h("i", { className: "mjm-skel", style: { height: 32, width: 80, borderRadius: 8 } }))));
  }

  /* ---------- MandeListPrice (frontend ui/listPrice) ---------- */
  function MandeListPrice(p) {
    if (!p.discountPercent) return null;
    return h("s", { className: cx("mjm mjm-listprice", p.className) }, h("span", { className: "mjm-sr" }, "Usually "), mjmNaira(p.listPrice));
  }

  /* ---------- MandeNotificationsList (frontend ui/notificationsList) ---------- */
  function MandeNotificationRow(p) {
    var it = p.item;
    return h("li", { className: cx("mjm-note", !it.isRead && "mjm-note--unread"), onClick: function () { if (!it.isRead) p.onRead(it.id); } },
      it.avatarName ? h(MandeUserAvatar, { name: it.avatarName, size: 36, fontSize: 14 }) : h("span", { className: "mjm-note__leaf" }, mjmIcon("leaf", 16, 1.75)),
      h("div", { className: "mjm-note__main" },
        h("p", { className: "mjm-note__msg" }, it.message, it.link ? [" ", h("a", { key: "l", href: "#", className: "mjm-note__link", onClick: function (e) { e.preventDefault(); p.onRead(it.id); } }, it.link.label)] : null),
        h("span", { className: "mjm-note__time" }, it.timestamp)),
      h("span", { className: cx("mjm-note__dot", it.isRead && "is-read"), "aria-hidden": true }),
      !it.isRead ? h("span", { className: "mjm-sr" }, "Unread") : null);
  }
  function MandeNotificationsList(p) {
    var s = useState(p.items || []), items = s[0], setItems = s[1];
    var hasUnread = items.some(function (i) { return !i.isRead; });
    function mark(id) { setItems(items.map(function (i) { return i.id === id ? Object.assign({}, i, { isRead: true }) : i; })); }
    function markAll() { setItems(items.map(function (i) { return Object.assign({}, i, { isRead: true }); })); if (p.onMarkAllAsRead) p.onMarkAllAsRead(); }
    return h("div", { className: cx("mjm mjm-notes", p.className) },
      h("div", { className: "mjm-notes__head" },
        h("h2", null, "Notifications"),
        h("button", { type: "button", onClick: markAll, disabled: !!p.loading || !hasUnread }, "Mark all as read")),
      p.loading ? h("ul", { className: "mjm-notes__list", "aria-busy": true }, [0, 1, 2, 3].map(function (i) {
          return h("li", { key: i, className: "mjm-note" }, h("i", { className: "mjm-skel", style: { width: 36, height: 36, borderRadius: 999, flexShrink: 0 } }),
            h("div", { className: "mjm-col", style: { gap: 6, flex: 1 } }, h("i", { className: "mjm-skel", style: { height: 16, width: "100%" } }), h("i", { className: "mjm-skel", style: { height: 16, width: "66%" } }), h("i", { className: "mjm-skel", style: { height: 12, width: 56 } })));
        }))
      : p.error ? h("p", { role: "alert", className: "mjm-notes__empty mjm-notes__empty--err" }, p.error)
      : !items.length ? h("p", { className: "mjm-notes__empty" }, "You're all caught up.")
      : h("ul", { className: "mjm-notes__list" }, items.map(function (i) { return h(MandeNotificationRow, { key: i.id, item: i, onRead: mark }); })),
      p.footer);
  }

  /* ---------- MandeOverviewCard (frontend common/overviewCard) ---------- */
  function MandeOverviewCard(p) {
    var d = p.detail;
    return h("section", { className: cx("mjm mjm-ov", p.className) },
      h("div", { className: "mjm-ov__top" },
        h("div", { className: "mjm-ov__main" },
          h("span", { className: "mjm-ov__tile" }, mjmIcon(p.icon || "wallet", 20, 1.75)),
          h("div", { className: "mjm-ov__txt" },
            h("div", { className: "mjm-ov__lab" }, h("h3", null, p.label), !p.loading ? p.badge : null),
            p.loading ? h("i", { className: "mjm-skel", style: { height: 28, width: 96, marginTop: 4 } }) : h("p", { className: "mjm-ov__val", title: p.fullValue }, p.value))),
        d ? h("div", { className: "mjm-ov__detail" },
          h("span", { className: "mjm-ov__dl" }, h("span", { className: "mjm-ov__dot mjm-ov__dot--" + d.tone, "aria-hidden": true }), h("span", null, d.label)),
          p.loading ? h("i", { className: "mjm-skel", style: { height: 16, width: 48 } }) : h("span", { className: "mjm-ov__dv mjm-ov__dv--" + d.tone }, d.value)) : null),
      p.href ? h("a", { href: p.href, className: "mjm-ov__link", onClick: function (e) { e.preventDefault(); } }, p.linkLabel || "See in details", mjmIcon("arrow", 16, 2, "mjm-ov__arrow")) : null);
  }

  /* ---------- MandePlatformErrorView (frontend common/platformErrorView) ---------- */
  function MandePlatformErrorView(p) {
    var name = p.platformName || "Application";
    var a = useState(false), show = a[0], setShow = a[1];
    var b = useState(false), copied = b[0], setCopied = b[1];
    function copy() { setCopied(true); setTimeout(function () { setCopied(false); }, 2000); }
    return h("div", { className: cx("mjm mjm-err", p.className) },
      h("div", { className: "mjm-err__card" },
        h("div", { className: "mjm-err__head" },
          h("div", { className: "mjm-err__ico" }, mjmIcon("alert", 24, 2)),
          h("div", { className: "mjm-err__hd" },
            h("div", { className: "mjm-err__badges" }, h("span", { className: "mjm-err__pill" }, name), h("span", { className: "mjm-err__iso" }, "Isolated Error Boundary")),
            h("h1", null, "Failed to load page content"),
            h("p", null, "An error occurred in this view. Other sections of " + name + " and other platforms remain unaffected."))),
        h("div", { className: "mjm-err__box" },
          h("div", { className: "mjm-err__boxrow" },
            h("div", { className: "mjm-err__boxmain" },
              h("div", { className: "mjm-err__names" }, h("span", { className: "mjm-err__chip" }, p.errorName || "Error"), p.digest ? h("span", { className: "mjm-err__digest" }, "Digest: " + p.digest) : null),
              h("p", { className: "mjm-err__msg" }, p.message || "An unexpected error occurred.")),
            h("button", { type: "button", className: "mjm-err__copy", onClick: copy, title: "Copy error details to clipboard" },
              copied ? mjmIcon("check", 14, 2, "mjm-err__ok") : mjmIcon("copy", 14, 2), h("span", null, copied ? "Copied" : "Copy details"))),
          p.stack ? h("div", { className: "mjm-err__stack" },
            h("button", { type: "button", className: "mjm-err__toggle", onClick: function () { setShow(!show); }, "aria-expanded": show },
              mjmIcon(show ? "down" : "right", 14, 2), h("span", null, show ? "Hide technical stack trace" : "View technical stack trace")),
            show ? h("pre", null, p.stack) : null) : null),
        h("div", { className: "mjm-err__actions" },
          p.showReset !== false ? h("button", { type: "button", className: "mjm-err__btn mjm-err__btn--primary" }, mjmIcon("redo", 16, 2), h("span", null, "Try again")) : null,
          h("button", { type: "button", className: "mjm-err__btn mjm-err__btn--outline" }, mjmIcon("refresh", 16, 2), h("span", null, "Reload page")),
          h("a", { href: "#", className: "mjm-err__btn mjm-err__btn--link", onClick: function (e) { e.preventDefault(); } }, mjmIcon("home", 16, 2), h("span", null, p.homeLabel || "Return home")))));
  }

  /* ---------- MandeResponsiveTabs (frontend ui/responsiveTabs) ---------- */
  function MandeResponsiveTabs(p) {
    var tabs = p.tabs || [], variant = p.variant || "underline";
    var s = useState(p.defaultValue || (tabs[0] && tabs[0].value)), uv = s[0], setUv = s[1];
    var value = p.value !== undefined ? p.value : uv;
    function pick(v) { if (p.value === undefined) setUv(v); if (p.onValueChange) p.onValueChange(v); }
    function onKey(e) {
      var i = tabs.findIndex(function (t) { return t.value === value; }), n = -1;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length; else if (e.key === "ArrowLeft") n = (i + tabs.length - 1) % tabs.length;
      if (n > -1) { e.preventDefault(); pick(tabs[n].value); var el = e.currentTarget.parentNode.children[n]; if (el) el.focus(); }
    }
    return h("div", { className: cx("mjm mjm-tabs", p.forceMobile && "mjm-tabs--mobile", p.className) },
      h("div", { className: "mjm-tabs__select" },
        h("select", { "aria-label": p.label, value: value, className: "mjm-tabs__sel mjm-tabs__sel--" + variant, onChange: function (e) { pick(e.target.value); } },
          tabs.map(function (t) { return h("option", { key: t.value, value: t.value }, t.label); }))),
      h("div", { role: "tablist", "aria-label": p.label, className: "mjm-tabs__list mjm-tabs__list--" + variant }, tabs.map(function (t) {
        var on = t.value === value;
        return h("button", { key: t.value, type: "button", role: "tab", "aria-selected": on, tabIndex: on ? 0 : -1, "data-active": on ? "" : undefined, onClick: function () { pick(t.value); }, onKeyDown: onKey, className: "mjm-tabs__tab mjm-tabs__tab--" + variant }, t.label);
      })),
      tabs.map(function (t) { return h("div", { key: t.value, role: "tabpanel", hidden: t.value !== value, className: "mjm-tabs__panel" }, t.panel); }));
  }

  /* ---------- MandeBreadcrumbs (shop layout/breadcrumbs) ---------- */
  function MandeBreadcrumbs(p) {
    var items = p.items || [];
    return h("nav", { "aria-label": "Breadcrumb", className: cx("mjm", p.className) },
      h("ol", { className: "mjm-crumbs" }, items.map(function (it, i) {
        return h("li", { key: it.label + i }, i > 0 ? mjmIcon("right", 14, 2) : null,
          it.href ? h("a", { href: it.href, onClick: function (e) { e.preventDefault(); } }, it.label) : h("span", { "aria-current": "page" }, it.label));
      })));
  }

  /* ---------- MandeAccountMenu / MandeCartLink (shop layout) ---------- */
  function MandeAccountMenu(p) {
    var c = p.customer;
    var initials = c ? ((c.firstName || "").charAt(0) + (c.lastName || "").charAt(0)).toUpperCase() : "";
    return h("a", { href: "#", className: cx("mjm mjm-shopicon", p.className), "aria-label": c ? "Your account (" + (c.firstName || c.email) + ")" : "Sign in", onClick: function (e) { e.preventDefault(); } },
      c ? h("span", { className: "mjm-shopicon__me" }, initials || mjmIcon("user", 16)) : mjmIcon("user", 20));
  }
  function MandeCartLink(p) {
    var n = p.count || 0;
    return h("a", { href: "#", className: cx("mjm mjm-shopicon", p.className), "aria-label": n ? "Cart, " + n + (n === 1 ? " item" : " items") : "Cart", onClick: function (e) { e.preventDefault(); } },
      mjmIcon("cart", 20),
      n > 0 ? h("span", { className: "mjm-shopicon__count", "aria-hidden": true }, n > 99 ? "99+" : n) : null);
  }

  /* ---------- MandeShopHeader / MandeShopFooter (shop layout) ---------- */
  function MandeShopHeader(p) {
    return h("header", { className: cx("mjm mjm-shophead", p.className) },
      h("div", { className: "mjm-shophead__in" },
        h("a", { href: "#", "aria-label": "MANDE Shop, go to the homepage", className: "mjm-shophead__logo", onClick: function (e) { e.preventDefault(); } }, h(MandeWordmark, { light: true }), h("span", { className: "mjm-shophead__tag" }, "Shop")),
        h("nav", { "aria-label": "Your shop", className: "mjm-shophead__nav" },
          h("a", { href: "#", className: "mjm-shophead__link", onClick: function (e) { e.preventDefault(); } }, "Sellers"),
          h("a", { href: "#", "aria-label": "Search the shop", className: "mjm-shopicon", onClick: function (e) { e.preventDefault(); } }, mjmIcon("search", 20)),
          h("a", { href: "#", "aria-label": "Wishlist", className: "mjm-shopicon", onClick: function (e) { e.preventDefault(); } }, mjmIcon("heart", 20)),
          h(MandeCartLink, { count: p.cartCount }),
          h(MandeAccountMenu, { customer: p.customer }))));
  }
  function MandeShopFooter(p) {
    var links = p.links || ["Sellers", "mande.com.ng", "Help and support", "Terms and policies"];
    return h("footer", { className: cx("mjm mjm-shopfoot", p.className) },
      h("div", { className: "mjm-shopfoot__in" },
        h("p", null, "MANDE Shop. Furniture from verified Nigerian manufacturers."),
        h("nav", { "aria-label": "Footer" }, links.map(function (l) { return h("a", { key: l, href: "#", onClick: function (e) { e.preventDefault(); } }, l); }))));
  }

  /* ---------- MandeShopProductCard (shop products/productCard + cart/cardAddToCart) ---------- */
  function MandeShopProductCard(p) {
    var soldOut = p.stock === 0, mto = p.stock === null;
    var range = p.priceMaxKobo != null && p.priceMaxKobo > p.priceKobo;
    var hasVariants = range;
    var s = useState(!!p.inCart), inCart = s[0], setInCart = s[1];
    var w = useState(false), saved = w[0], setSaved = w[1];
    var r = p.rating;
    var btn;
    if (hasVariants) btn = soldOut ? h("button", { type: "button", disabled: true, className: "mjm-pc__btn mjm-pc__btn--sold" }, "Sold out")
      : h("a", { href: "#", className: "mjm-pc__btn mjm-pc__btn--outline", onClick: function (e) { e.preventDefault(); } }, "Choose options");
    else btn = h("button", { type: "button", disabled: soldOut, onClick: function () { setInCart(true); }, className: cx("mjm-pc__btn", inCart ? "mjm-pc__btn--outline" : "mjm-pc__btn--solid", soldOut && "mjm-pc__btn--sold") },
      soldOut ? null : mjmIcon(inCart ? "check" : "cart", 16, 2), soldOut ? "Sold out" : inCart ? "In cart (1), add one" : "Add to cart");
    return h("article", { className: cx("mjm mjm-pc", p.className) },
      h("div", { className: "mjm-pc__media", style: p.image ? { background: p.image } : undefined },
        p.image ? null : h("span", { className: "mjm-pc__noimg" }, mjmIcon("noimg", 32, 2)),
        h("button", { type: "button", className: cx("mjm-pc__heart", saved && "is-saved"), "aria-pressed": saved, "aria-label": (saved ? "Remove " : "Save ") + p.title + (saved ? " from" : " to") + " your wishlist", onClick: function () { setSaved(!saved); } }, mjmIcon("heart", 18, 2)),
        soldOut || mto ? h("span", { className: "mjm-pc__flag" }, soldOut ? "Sold out" : "Made to order") : null),
      h("div", { className: "mjm-pc__body" },
        h("h3", { className: "mjm-pc__title" }, h("a", { href: "#", onClick: function (e) { e.preventDefault(); } }, p.title)),
        h("p", { className: "mjm-pc__seller" }, p.seller),
        r && r.count > 0 ? h("p", { className: "mjm-pc__rating" }, mjmIcon("star", 14, 2, "mjm-pc__star"), h("span", null, r.average.toFixed(1), h("span", { className: "mjm-sr" }, " out of 5")), h("span", { className: "mjm-pc__count" }, "(" + r.count + (r.count === 1 ? " review)" : " reviews)"))) : null,
        h("p", { className: "mjm-pc__price" }, range ? h("span", null, "From ") : null, mjmKobo(p.priceKobo)),
        btn));
  }

  reg("MandeUserAvatar", MandeUserAvatar); reg("MandeDashboardSidebar", MandeDashboardSidebar); reg("MandeTopbarControls", MandeTopbarControls);
  reg("MandeDashboardFrame", MandeDashboardFrame); reg("MandeJobCard", MandeJobCard); reg("MandeJobCardSkeleton", MandeJobCardSkeleton);
  reg("MandeListPrice", MandeListPrice); reg("MandeNotificationsList", MandeNotificationsList); reg("MandeOverviewCard", MandeOverviewCard);
  reg("MandePlatformErrorView", MandePlatformErrorView); reg("MandeResponsiveTabs", MandeResponsiveTabs); reg("MandeBreadcrumbs", MandeBreadcrumbs);
  reg("MandeAccountMenu", MandeAccountMenu); reg("MandeCartLink", MandeCartLink); reg("MandeShopHeader", MandeShopHeader);
  reg("MandeShopFooter", MandeShopFooter); reg("MandeShopProductCard", MandeShopProductCard);

  /* ===== C ===== */
/* ===== Internal tool (Sales-Production-Workflow-Tool) renditions, prefix mji- ===== */
var MJI_ICONS = {
  x: "<path d=\"M18 6 6 18M6 6l12 12\"/>",
  alert: "<path d=\"M12 9v4M12 17h.01\"/><path d=\"M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z\"/>",
  bell: "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0\"/>",
  panelClose: "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M9 3v18m7-6-3-3 3-3\"/>",
  panelOpen: "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M9 3v18m5-12 3 3-3 3\"/>",
  settings: "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
  moon: "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"/>",
  sun: "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41\"/>",
  logout: "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4m7 14 5-5-5-5m5 5H9\"/>",
  dashboard: "<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>",
  file: "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4M10 9H8m8 4H8m8 4H8\"/>",
  users: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75\"/>",
  userSearch: "<circle cx=\"10\" cy=\"7\" r=\"4\"/><path d=\"M10.3 15H7a4 4 0 0 0-4 4v2\"/><circle cx=\"17\" cy=\"17\" r=\"3\"/><path d=\"m21 21-1.9-1.9\"/>",
  trending: "<path d=\"M22 7 13.5 15.5l-5-5L2 17M16 7h6v6\"/>",
  receipt: "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"/><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8m4 1.5v-11\"/>",
  wrench: "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/>",
  armchair: "<path d=\"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3\"/><path d=\"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\"/><path d=\"M5 18v2m14-2v2\"/>",
  cog: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9 7 7m10 10 2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1\"/>",
  pkg: "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"/><path d=\"M12 22V12M3.29 7 12 12l8.71-5M7.5 4.27l9 5.15\"/>",
  msg: "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>",
  truck: "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9\"/><path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/>",
  bag: "<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0\"/>",
  tag: "<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\".5\"/>",
  calc: "<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"/><path d=\"M8 6h8M16 14v4m0-8h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01\"/>",
  userPlus: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M19 8v6m3-3h-6\"/>",
  shield: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>",
  bot: "<path d=\"M12 8V4H8\"/><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"/><path d=\"M2 14h2m16 0h2m-7-1v2m-4-2v2\"/>",
  history: "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5m4-1v5l4 2\"/>",
  buoy: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"m4.93 4.93 4.24 4.24m5.66 0 4.24-4.24m-4.24 9.9 4.24 4.24m-9.9-4.24-4.24 4.24\"/>",
  menu: "<path d=\"M4 12h16M4 6h16M4 18h16\"/>",
  up: "<path d=\"m5 12 7-7 7 7M12 19V5\"/>",
  down: "<path d=\"M12 5v14m7-7-7 7-7-7\"/>",
  minus: "<path d=\"M5 12h14\"/>",
  plus: "<path d=\"M5 12h14M12 5v14\"/>",
  check: "<path d=\"M20 6 9 17l-5-5\"/>",
  chevD: "<path d=\"m6 9 6 6 6-6\"/>",
  chevL: "<path d=\"m15 18-6-6 6-6\"/>",
  chevR: "<path d=\"m9 18 6-6-6-6\"/>",
  cal: "<rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01\"/>",
  mail: "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/>",
  wa: "<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/>",
  phone: "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z\"/>",
  eye: "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
  search: "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>",
  trash: "<path d=\"M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6m4-6v6\"/>"
};
function mjiIc(name, size) {
  return h("svg", { className: "mji-ic mji-ic--" + (size || 20), viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: "false", dangerouslySetInnerHTML: { __html: MJI_ICONS[name] || "" } });
}
function mjiNaira(n, dp) {
  return "\u20a6" + Number(n).toLocaleString("en-NG", { minimumFractionDigits: dp === undefined ? 2 : dp, maximumFractionDigits: dp === undefined ? 2 : dp });
}
function mjiPlural(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
function mjiControlled(p, key, dflt) {
  var s = useState(p["default" + key.charAt(0).toUpperCase() + key.slice(1)] !== undefined ? p["default" + key.charAt(0).toUpperCase() + key.slice(1)] : dflt);
  var val = p[key] !== undefined ? p[key] : s[0];
  return [val, function (v) { if (p[key] === undefined) s[1](v); }];
}

/* ---------- InternalBadge (common/badge: Badge + Chip) ---------- */
function InternalBadge(p) {
  var v = p.variant || "neutral";
  if (p.chip) return h("span", { className: cx("mji mji-chip", p.className) }, p.children);
  return h("span", { className: cx("mji mji-badge", "mji-badge--" + v, p.className) }, h("span", { className: "mji-badge__dot", "aria-hidden": true }), p.children);
}
reg("InternalBadge", InternalBadge);

/* ---------- InternalCard (common/card: Card, CardHeader, CardTitle) ---------- */
function InternalCard(p) {
  var hasHead = p.title || p.actions;
  return h("section", { className: cx("mji mji-card", p.flush && "mji-card--flush", p.className) },
    hasHead ? h("div", { className: "mji-card__head" }, p.title ? h("h3", { className: "mji-h3" }, p.title) : null, p.actions ? h("div", { className: "mji-card__actions" }, p.actions) : null) : null,
    p.flush && hasHead ? h("div", { className: "mji-card__body" }, p.children) : p.children);
}
reg("InternalCard", InternalCard);

/* ---------- InternalOverviewCard (common/overViewCard: OverviewCards strip) ---------- */
function InternalOverviewCell(it) {
  var tr = it.trend, icon = tr ? (tr.direction === "up" ? "up" : tr.direction === "down" ? "down" : "minus") : null;
  var trendCls = tr ? (tr.direction === "flat" ? "mji-ov__trend--flat" : tr.good ? "mji-ov__trend--good" : "mji-ov__trend--bad") : "";
  return h("div", { className: cx("mji-ov__cell", it.tone && "mji-ov__cell--" + it.tone) },
    h("dt", { className: "mji-ov__label" }, it.label),
    h("dd", { className: "mji-ov__value", title: it.exactValue && it.exactValue !== it.value ? it.exactValue : undefined }, it.value),
    it.note && tr ? h("dd", { className: cx("mji-ov__trend", trendCls) }, mjiIc(icon, 16), it.note) : (it.note ? h("dd", { className: "mji-ov__note" }, it.note) : null));
}
function InternalOverviewCard(p) {
  return h("dl", { className: cx("mji mji-ov", p.className), "aria-label": p["aria-label"] },
    (p.items || []).map(function (it) { return h(InternalOverviewCell, Object.assign({ key: it.label }, it)); }));
}
reg("InternalOverviewCard", InternalOverviewCard);

/* ---------- InternalModal (common/modal: ConfirmDialog + Dialog) ---------- */
function InternalModal(p) {
  if (p.open === false) return null;
  var confirm = (p.kind || "confirm") === "confirm", busy = !!p.busy;
  var close = confirm ? p.onCancel : (p.onClose || p.onCancel);
  var contained = p.contained !== false;
  return h("div", { className: cx("mji mji-scrim", contained && "mji-scrim--contained"), onClick: function () { if (!busy && close) close(); }, onKeyDown: function (e) { if (e.key === "Escape" && !busy && close) close(); } },
    h("div", { role: confirm ? "alertdialog" : "dialog", "aria-modal": "true", "aria-label": p.title, className: "mji-modal", onClick: function (e) { e.stopPropagation(); } },
      confirm ? h("span", { className: "mji-modal__icon", "aria-hidden": true }, mjiIc("alert", 20)) : null,
      h("div", { className: "mji-modal__titles" },
        h("h2", { className: "mji-modal__title" }, p.title),
        !confirm && p.description ? h("p", { className: "mji-modal__desc" }, p.description) : null),
      confirm ? h("div", { className: "mji-modal__body" }, p.children) : p.children,
      confirm ? h("div", { className: "mji-modal__actions" },
        h(Button, { variant: "secondary", onClick: p.onCancel, disabled: busy }, p.cancelLabel || "Cancel"),
        p.alternative ? h(Button, { variant: "danger", onClick: p.alternative.onClick, disabled: busy }, p.alternative.label) : null,
        h(Button, { variant: "dangerSolid", onClick: p.onConfirm, disabled: busy }, p.confirmLabel || "Delete")) : null));
}
reg("InternalModal", InternalModal);

/* ---------- InternalDrawer (common/drawer) ---------- */
function InternalDrawer(p) {
  if (p.open === false) return null;
  var contained = p.contained !== false;
  return h("div", { className: cx("mji", "mji-drawerwrap", contained && "mji-drawerwrap--contained"), onKeyDown: function (e) { if (e.key === "Escape" && p.onClose) p.onClose(); } },
    h("div", { className: "mji-drawer__scrim", onClick: p.onClose }),
    h("section", { role: "dialog", "aria-modal": "true", "aria-label": typeof p.title === "string" ? p.title : undefined, tabIndex: -1, className: "mji-drawer" },
      h("div", { className: "mji-drawer__head" },
        h("div", { className: "mji-drawer__titles" }, h("h2", { className: "mji-h2" }, p.title), p.description ? h("p", { className: "mji-drawer__desc" }, p.description) : null),
        h("button", { type: "button", className: "mji-iconbtn mji-iconbtn--md", "aria-label": "Close", title: "Close", onClick: p.onClose }, mjiIc("x", 16))),
      h("div", { className: "mji-drawer__body" }, p.children),
      p.footer ? h("div", { className: "mji-drawer__foot" }, p.footer) : null));
}
reg("InternalDrawer", InternalDrawer);

/* ---------- InternalSegmentedControl (common/segmented-control) ---------- */
function InternalSegmentedControl(p) {
  var st = mjiControlled(p, "value", (p.options && p.options[0] || {}).value), val = st[0];
  return h("div", { role: "group", "aria-label": p.label, className: cx("mji mji-seg", p.className) },
    (p.options || []).map(function (o) {
      return h("button", { key: o.value, type: "button", "aria-pressed": val === o.value, className: "mji-seg__btn", onClick: function () { st[1](o.value); if (p.onChange) p.onChange(o.value); } }, o.label);
    }));
}
reg("InternalSegmentedControl", InternalSegmentedControl);

/* ---------- InternalThemeToggle (common/theme-toggle) ---------- */
function InternalThemeToggle(p) {
  return h(InternalSegmentedControl, { label: "Colour theme", value: p.value, defaultValue: p.defaultValue || "light", onChange: p.onChange, className: p.className,
    options: [{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }, { value: "system", label: "System" }] });
}
reg("InternalThemeToggle", InternalThemeToggle);

/* ---------- InternalFollowUpMenu (common/followUpMenu + tables/menu) ---------- */
function InternalFollowUpMenu(p) {
  var o = useState(false), open = o[0], setOpen = o[1];
  var trig = R.useRef(null), list = R.useRef(null);
  var size = p.size || "sm";
  function items() { return list.current ? Array.prototype.slice.call(list.current.querySelectorAll("[role=menuitem]:not(:disabled)")) : []; }
  function pick(kind, extra) { setOpen(false); if (p.onSelect) p.onSelect(kind); if (kind !== "open" && p.onFollowed) p.onFollowed(); if (extra) extra(); }
  function onKey(e) {
    if (!open) return;
    if (e.key === "Escape") { setOpen(false); if (trig.current) trig.current.focus(); return; }
    var step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0; if (!step) return;
    e.preventDefault(); var it = items(); if (!it.length) return;
    it[(it.indexOf(document.activeElement) + step + it.length) % it.length].focus();
  }
  function mi(kind, icon, label, side) {
    return h("button", { type: "button", role: "menuitem", className: "mji-menu__item", onClick: function () { pick(kind); } }, mjiIc(icon, 16), label, side ? h("span", { className: "mji-menu__side" }, side) : null);
  }
  return h("div", { className: "mji mji-menuwrap", onKeyDown: onKey, onBlur: function (e) { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); } },
    h("button", { ref: trig, type: "button", "aria-haspopup": "menu", "aria-expanded": open, "aria-label": "Follow up with " + p.client, title: "Follow up with " + p.client, className: cx("mj-btn mj-btn--secondary", size === "sm" && "mj-btn--sm"),
      onClick: function () { var n = !open; setOpen(n); if (n) setTimeout(function () { var it = items(); if (it[0]) it[0].focus(); }, 0); } },
      mjiIc("wa", size === "sm" ? 16 : 20), "Follow up", mjiIc("chevD", size === "sm" ? 16 : 20)),
    open ? h("div", { ref: list, role: "menu", className: "mji-menu", onMouseDown: function (e) { e.preventDefault(); } },
      p.email ? mi("email", "mail", "Email") : null,
      p.whatsapp ? mi("whatsapp", "wa", "WhatsApp", "Preferred") : null,
      p.phone ? mi("call", "phone", "Call", p.phoneLabel) : null,
      p.open ? h("div", { role: "separator", className: "mji-menu__sep" }) : null,
      p.open ? h("button", { type: "button", role: "menuitem", className: "mji-menu__item", onClick: function () { pick("open", p.open.onSelect); } }, mjiIc("eye", 16), p.open.label) : null) : null);
}
reg("InternalFollowUpMenu", InternalFollowUpMenu);

/* ---------- InternalProgressOverlay (common/progressOverlay) ---------- */
function InternalProgressOverlay(p) {
  var total = p.total || 0, done = p.done || 0, unit = p.unit || "row";
  var pct = total > 0 ? Math.min(100, Math.round(done / total * 100)) : 0;
  var u = total === 1 ? unit : unit + "s", contained = p.contained !== false;
  return h("div", { className: cx("mji mji-scrim mji-scrim--blur", contained && "mji-scrim--contained") },
    h("div", { role: "dialog", "aria-modal": "true", "aria-label": p.title, "aria-busy": "true", className: "mji-modal mji-progress" },
      h("div", { className: "mji-progress__top" }, h("h2", { className: "mji-h3" }, p.title), h("span", { className: "mji-h3 mji-tab", "aria-hidden": true }, pct + "%")),
      h("div", { role: "progressbar", "aria-label": p.title, "aria-valuemin": 0, "aria-valuemax": total, "aria-valuenow": done, "aria-valuetext": done + " of " + total + " " + u, className: "mji-progress__track" },
        h("div", { className: "mji-progress__bar", style: { width: pct + "%" } })),
      h("p", { className: "mji-progress__meta" }, h("span", { className: "mji-tab" }, done.toLocaleString("en-NG") + " of " + total.toLocaleString("en-NG") + " " + u), h("span", null, p.note || "Keep this tab open until it finishes."))));
}
reg("InternalProgressOverlay", InternalProgressOverlay);

/* ---------- Navigation data (layout/navigation.ts) ---------- */
var MJI_NAV = {
  dashboard: ["Dashboard", "Home", "dashboard"], quotes: ["Quotes", "Quotes", "file"], clients: ["Clients", "Clients", "users"], prospects: ["Prospects", "Prospects", "userSearch"],
  finance: ["Revenue & expenses", "Finance", "trending"], invoices: ["Invoices", "Invoices", "receipt"], productionLog: ["Production log", "Production log", "wrench"],
  jobCards: ["Job cards", "Job cards", "armchair"], machines: ["Machines", "Machines", "cog"], inventory: ["Inventory & parts", "Stock", "pkg"],
  requests: ["Cost requests", "Requests", "msg"], suppliers: ["Suppliers", "Suppliers", "truck"], purchaseOrders: ["Purchase orders", "POs", "bag"],
  pricing: ["Pricing & margins", "Pricing", "tag"], costs: ["Cost rates", "Costs", "calc"], staff: ["Staff", "Staff", "userPlus"], team: ["Team & access", "Team", "shield"],
  aiAgent: ["AI agent", "AI agent", "bot"], activityLog: ["Activity log", "Activity", "history"], support: ["Support", "Support", "buoy"]
};
var MJI_GROUPS = [
  ["", ["dashboard"]], ["Sales", ["quotes", "prospects", "clients"]], ["Finance", ["finance", "invoices"]], ["Production", ["productionLog", "jobCards", "machines"]],
  ["Stock & purchasing", ["inventory", "requests", "suppliers", "purchaseOrders"]], ["Admin", ["pricing", "costs", "staff", "team", "aiAgent", "activityLog"]], ["Help", ["support"]]
];
var MJI_ROLES = {
  superadmin: { allowed: null, tabs: ["dashboard", "quotes", "finance", "productionLog"] },
  sales: { allowed: ["dashboard", "quotes", "prospects", "clients", "jobCards", "support"], tabs: ["dashboard", "quotes", "clients", "jobCards"] },
  production: { allowed: ["dashboard", "productionLog", "jobCards", "machines", "inventory", "support"], tabs: ["dashboard", "productionLog", "jobCards", "inventory"] }
};
function mjiNavFor(role) {
  var r = MJI_ROLES[role] || MJI_ROLES.superadmin;
  var groups = MJI_GROUPS.map(function (g) { return { label: g[0], keys: g[1].filter(function (k) { return !r.allowed || r.allowed.indexOf(k) > -1; }) }; }).filter(function (g) { return g.keys.length; });
  return { groups: groups, tabs: r.tabs };
}
function mjiInitials(n) { return String(n).split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase(); }
var MJI_ICON_MARK = "<path d=\"M140.252 115.228C120.879 126.212 98.4874 132.49 74.6262 132.49C50.765 132.49 28.3727 126.212 9 115.228C14.438 73.1904 39.4624 37.2965 74.6262 17C109.79 37.2965 134.814 73.1904 140.252 115.228Z\" fill=\"#201E1E\"/><path d=\"M42.8438 60.7288H52.4741L74.5397 110.028L96.5678 60.7288H106.408V118.816H100.226V68.2401L77.0229 118.965H71.641L49.0262 68.2401V118.816H42.8438V60.7288Z\" fill=\"#848688\"/>";
function InternalMark(p) {
  return h("svg", { width: p.size || 36, height: p.size || 36, viewBox: "0 0 150 150", fill: "none", role: "img", "aria-label": "Majeurs", dangerouslySetInnerHTML: { __html: MJI_ICON_MARK } });
}
function InternalWordmark() {
  return h("svg", { className: "mji-wordmark", width: 104, height: 16, viewBox: "0 0 653 101", fill: "none", role: "img", "aria-label": "Majeurs", style: { color: "var(--foreground)" }, dangerouslySetInnerHTML: { __html: typeof LOGO_INNER !== "undefined" ? LOGO_INNER : "" } });
}
function InternalAvatar(p) {
  return h("span", { className: "mji-avatar", "aria-hidden": true }, p.initials);
}
function InternalNavLink(p) {
  var it = MJI_NAV[p.k], big = p.size === "lg";
  return h("a", { href: "#", title: it[0], "aria-current": p.active ? "page" : undefined, className: cx("mji-nav__link", big && "mji-nav__link--lg", p.collapsed && "mji-nav__link--c"),
    onClick: function (e) { e.preventDefault(); if (p.onNavigate) p.onNavigate(p.k); } },
    mjiIc(it[2], 20), h("span", { className: cx("mji-nav__label", p.collapsed && "mji-sr") }, it[0]),
    p.count > 0 ? h("span", { "aria-label": p.count + " waiting", className: cx("mji-nav__count", p.collapsed && "mji-nav__count--c") }, p.count) : null);
}
function InternalSidebarFooter(p) {
  var isDark = !!p.dark, c = !!p.collapsed;
  return h("div", { className: "mji-sf" },
    h("div", { className: "mji-sf__links" },
      h("a", { href: "#", title: "Settings", className: cx("mji-nav__link", c && "mji-nav__link--c"), onClick: function (e) { e.preventDefault(); } }, mjiIc("settings", 20), h("span", { className: cx("mji-nav__label", c && "mji-sr") }, "Settings")),
      h("button", { type: "button", role: "switch", "aria-checked": isDark, title: "Dark mode", className: cx("mji-nav__link", "mji-sf__switch", c && "mji-nav__link--c"), onClick: function () { if (p.onToggleDark) p.onToggleDark(!isDark); } },
        mjiIc(isDark ? "moon" : "sun", 20), h("span", { className: cx("mji-nav__label", c && "mji-sr") }, "Dark mode"),
        !c ? h("span", { className: "mji-sw", "aria-hidden": true }, h("span", { className: "mji-sw__knob" })) : null)),
    h("div", { className: cx("mji-sf__user", c && "mji-sf__user--c") },
      h(InternalAvatar, { initials: mjiInitials(p.userName) }),
      h("div", { className: cx("mji-sf__who", c && "mji-sr") }, h("span", { className: "mji-sf__name" }, p.userName), h("span", { className: "mji-sf__role" }, p.userRole)),
      h("button", { type: "button", "aria-label": "Sign out", title: "Sign out", className: "mji-iconbtn mji-iconbtn--lg" }, mjiIc("logout", 20))));
}

/* ---------- InternalSidebar (layout/sidebar + sidebarHeader + sidebarFooter + navLink) ---------- */
function InternalSidebar(p) {
  var cs = mjiControlled(p, "collapsed", false), collapsed = cs[0];
  var as = mjiControlled(p, "active", "quotes"), active = as[0];
  var ds = useState(false), dk = p.dark !== undefined ? p.dark : ds[0];
  var nav = mjiNavFor(p.role || "superadmin"), counts = p.counts || {}, unread = p.unread || 0;
  function toggleDark(v) { ds[1](v); if (p.onThemeChange) p.onThemeChange(v); }
  var tl = collapsed ? "Expand sidebar" : "Collapse sidebar";
  return h("nav", { "aria-label": "Main", className: cx("mji mji-sidebar", collapsed && "mji-sidebar--c", p.className), style: { height: p.height || 560 } },
    h("div", { className: cx("mji-sh", collapsed && "mji-sh--c") },
      collapsed ? h("div", { className: "mji-sh__mark" }, h(InternalMark, { size: 36 })) : h("div", { className: "mji-sh__brand" }, h(InternalWordmark), h("span", { className: "mji-sh__tool" }, "Quote tool")),
      h("a", { href: "#", className: "mji-iconbtn mji-iconbtn--lg mji-sh__bell", "aria-label": unread > 0 ? "Notifications, " + unread + " unread" : "Notifications", title: "Notifications", onClick: function (e) { e.preventDefault(); } },
        mjiIc("bell", 20), unread > 0 ? h("span", { "aria-hidden": true, className: "mji-sh__badge" }, unread > 99 ? "99+" : unread) : null),
      h("button", { type: "button", className: "mji-iconbtn mji-iconbtn--lg", "aria-expanded": !collapsed, "aria-label": tl, title: tl, onClick: function () { cs[1](!collapsed); if (p.onToggleCollapsed) p.onToggleCollapsed(!collapsed); } }, mjiIc(collapsed ? "panelOpen" : "panelClose", 20))),
    h("div", { className: cx("mji-nav", collapsed && "mji-nav--c") },
      nav.groups.map(function (g) {
        return h("div", { key: g.label || "overview", role: "group", "aria-label": g.label || "Overview", className: cx("mji-nav__group", collapsed && "mji-nav__group--c") },
          g.label ? h("span", { "aria-hidden": true, className: cx("mji-nav__heading", collapsed && "mji-sr") }, g.label) : null,
          g.keys.map(function (k) { return h(InternalNavLink, { key: k, k: k, active: active === k, count: counts[k], collapsed: collapsed, onNavigate: function (x) { as[1](x); if (p.onNavigate) p.onNavigate(x); } }); }));
      })),
    h(InternalSidebarFooter, { userName: p.userName || "Adaeze Okafor", userRole: p.userRole || "Managing Director", collapsed: collapsed, dark: dk, onToggleDark: toggleDark }));
}
reg("InternalSidebar", InternalSidebar);

/* ---------- InternalMobileNav (layout/mobileNav) ---------- */
function InternalMobileNav(p) {
  var as = mjiControlled(p, "active", "quotes"), active = as[0];
  var mo = useState(false), more = mo[0], setMore = mo[1];
  var ds = useState(false), dk = p.dark !== undefined ? p.dark : ds[0];
  var nav = mjiNavFor(p.role || "superadmin"), counts = p.counts || {}, unread = p.unread || 0;
  var sheet = nav.groups.map(function (g) { return { label: g.label, keys: g.keys.filter(function (k) { return nav.tabs.indexOf(k) < 0; }) }; }).filter(function (g) { return g.keys.length; });
  var moreCurrent = nav.tabs.indexOf(active) < 0;
  function go(k) { as[1](k); setMore(false); if (p.onNavigate) p.onNavigate(k); }
  return h("div", { className: cx("mji mji-phone", p.className), style: { height: p.height || 600 } },
    h("header", { className: "mji-mh" }, h(InternalWordmark), h("span", { style: { flex: 1 } }),
      h("a", { href: "#", "aria-label": unread > 0 ? "Notifications, " + unread + " unread" : "Notifications", className: "mji-iconbtn mji-iconbtn--xl mji-mh__bell", onClick: function (e) { e.preventDefault(); } }, mjiIc("bell", 20),
        unread > 0 ? h("span", { "aria-hidden": true, className: "mji-mh__badge" }, unread) : null)),
    h("div", { className: "mji-phone__main" }, p.children),
    h("nav", { "aria-label": "Main", className: "mji-tabs" },
      nav.tabs.map(function (k) {
        var it = MJI_NAV[k], n = counts[k] || 0;
        return h("a", { key: k, href: "#", "aria-current": active === k ? "page" : undefined, className: "mji-tab-item", onClick: function (e) { e.preventDefault(); go(k); } },
          mjiIc(it[2], 20), h("span", null, it[1]), n > 0 ? h("span", { "aria-label": n + " waiting", className: "mji-tab-item__count" }, n) : null);
      }),
      h("button", { type: "button", className: "mji-tab-item", "aria-current": moreCurrent ? "page" : undefined, "aria-expanded": more, "aria-haspopup": "dialog", onClick: function () { setMore(true); } }, mjiIc("menu", 20), h("span", null, "More"))),
    more ? h("div", { className: "mji-phone__layer", onKeyDown: function (e) { if (e.key === "Escape") setMore(false); } },
      h("div", { className: "mji-phone__scrim", onClick: function () { setMore(false); } }),
      h("section", { role: "dialog", "aria-modal": "true", "aria-labelledby": "mji-more-title", className: "mji-sheet" },
        h("div", { className: "mji-sheet__head" }, h("h2", { id: "mji-more-title", className: "mji-sheet__title" }, "Menu"),
          h("button", { type: "button", autoFocus: true, "aria-label": "Close menu", title: "Close", className: "mji-iconbtn mji-iconbtn--xl", onClick: function () { setMore(false); } }, mjiIc("x", 20))),
        h("div", { className: "mji-sheet__body" },
          sheet.map(function (g) {
            return h("div", { key: g.label || "overview", role: "group", "aria-label": g.label || "Overview", className: "mji-nav__group" },
              g.label ? h("span", { "aria-hidden": true, className: "mji-nav__heading mji-nav__heading--sm" }, g.label) : null,
              g.keys.map(function (k) { return h(InternalNavLink, { key: k, k: k, size: "lg", active: active === k, count: counts[k], onNavigate: go }); }));
          }),
          h(InternalSidebarFooter, { userName: p.userName || "Adaeze Okafor", userRole: p.userRole || "Managing Director", dark: dk, onToggleDark: function (v) { ds[1](v); if (p.onThemeChange) p.onThemeChange(v); } })))) : null);
}
reg("InternalMobileNav", InternalMobileNav);

/* ---------- InternalPageTitle / InternalPageWrapper (layout) ---------- */
function InternalPageTitle(p) {
  var bc = p.breadcrumbs || [];
  return h("div", { className: cx("mji mji-pt", p.className) },
    h("div", { className: "mji-pt__main" },
      bc.length ? h("nav", { "aria-label": "Breadcrumb" }, h("ol", { className: "mji-pt__crumbs" }, bc.map(function (c, i) {
        var cur = i === bc.length - 1;
        return h("li", { key: c.label + i }, c.href && !cur ? h("a", { href: c.href, className: "mji-link", onClick: function (e) { e.preventDefault(); } }, c.label) : h("span", { "aria-current": cur ? "page" : undefined }, c.label), !cur ? h("span", { "aria-hidden": true }, "/") : null);
      }))) : null,
      h("div", { className: "mji-pt__row" }, h("h1", { className: "mji-h1" }, p.pageTitle), p.badge ? h(InternalBadge, { variant: p.badge.variant }, p.badge.label) : null),
      h("p", { className: "mji-pt__desc" }, p.pageDescription)),
    p.actions ? h("div", { className: "mji-pt__actions" }, p.actions) : null);
}
reg("InternalPageTitle", InternalPageTitle);
function InternalPageWrapper(p) { return h("div", { className: cx("mji mji-pw", p.className) }, p.children); }
reg("InternalPageWrapper", InternalPageWrapper);

/* ---------- InternalInput (forms/input: Input, Select, Textarea, SearchInput) ---------- */
var mjiUid = 0;
function InternalInput(p) {
  var idr = R.useRef(null); if (!idr.current) idr.current = "mji-f" + (++mjiUid);
  var id = p.id || idr.current, as = p.as || "input", err = p.error, msg = err || p.hint;
  var common = { id: id, name: p.name, placeholder: p.placeholder, disabled: p.disabled, value: p.value, defaultValue: p.defaultValue, onChange: p.onChange, onBlur: p.onBlur, "aria-invalid": err ? true : undefined, "aria-describedby": msg ? id + "-msg" : undefined };
  var ctl;
  if (p.search) {
    return h("div", { className: cx("mji mji-search", p.className) }, mjiIc("search", 20), h("input", { type: "search", placeholder: p.placeholder, "aria-label": p["aria-label"] || p.label || "Search", value: p.value, defaultValue: p.defaultValue, onChange: p.onChange }));
  }
  if (as === "select") ctl = h("select", Object.assign({ className: "mji-control mji-control--h" }, common), (p.options || []).map(function (o) { return h("option", { key: o.value, value: o.value }, o.label); }));
  else if (as === "textarea") ctl = h("textarea", Object.assign({ className: "mji-control mji-control--ta", rows: p.rows }, common));
  else ctl = h("input", Object.assign({ type: p.type || "text", className: "mji-control mji-control--h" }, common));
  return h("div", { className: cx("mji mji-field", p.className) },
    h("label", { htmlFor: id, className: "mji-field__label" }, p.label),
    ctl,
    msg ? h("small", { id: id + "-msg", className: cx("mji-field__msg", err && "mji-field__msg--err") }, msg) : null);
}
reg("InternalInput", InternalInput);

/* ---------- InternalDatePicker (forms/datePicker: DatePicker + DateField) ---------- */
var MJI_MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var MJI_MONFULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var MJI_DAYFULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var MJI_WK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
function mjiP2(n) { return (n < 10 ? "0" : "") + n; }
function mjiYmd(d) { return d.getFullYear() + "-" + mjiP2(d.getMonth() + 1) + "-" + mjiP2(d.getDate()); }
function mjiParseYmd(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
function mjiParseDM(s) { var m = /^(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(2000, +m[1] - 1, +m[2]) : null; }
function mjiDim(y, m) { return new Date(y, m + 1, 0).getDate(); }
function mjiAddDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
function mjiAddMonths(d, n) { var t = new Date(d.getFullYear(), d.getMonth() + n, 1); return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), mjiDim(t.getFullYear(), t.getMonth()))); }
function mjiSameDay(a, b) { return !!a && !!b && mjiYmd(a) === mjiYmd(b); }
function mjiFormatPicked(v, mode) {
  if (!v) return "";
  if (mode === "day-month") { var a = mjiParseDM(v); return a ? a.getDate() + " " + MJI_MONFULL[a.getMonth()] : v; }
  var d = mjiParseYmd(v); return d ? d.getDate() + " " + MJI_MON[d.getMonth()] + " " + d.getFullYear() : v;
}
function InternalDatePicker(p) {
  var mode = p.mode || "date", dm = mode === "day-month", Y = 2000, PAGE = 12;
  var st = mjiControlled(p, "value", ""), value = st[0];
  var o = useState(!!p.defaultOpen), open = o[0], setOpen = o[1];
  var td = new Date(); var today = new Date(td.getFullYear(), td.getMonth(), td.getDate());
  var picked = value ? (dm ? mjiParseDM(value) : mjiParseYmd(value)) : null;
  var c = useState(today), cursor = c[0], setCursor = c[1];
  var vw = useState("days"), view = vw[0], setView = vw[1];
  var focusCur = R.useRef(false), trig = R.useRef(null), uid = R.useRef(null);
  if (!uid.current) uid.current = "mji-dp" + (++mjiUid);
  var minS = p.min || "", maxS = p.max || "";
  function blocked(d) { if (dm) return false; var s = mjiYmd(d); return (minS && s < minS) || (maxS && s > maxS) || (p.isDateDisabled ? !!p.isDateDisabled(d) : false); }
  function outOfRange(start, unit) {
    if (dm) return false;
    var end = unit === "month" ? new Date(start.getFullYear(), start.getMonth() + 1, 0) : new Date(start.getFullYear(), 11, 31);
    var beg = unit === "month" ? new Date(start.getFullYear(), start.getMonth(), 1) : new Date(start.getFullYear(), 0, 1);
    return (!!minS && mjiYmd(end) < minS) || (!!maxS && mjiYmd(beg) > maxS);
  }
  function clamp(d) { if (dm) return new Date(Y, d.getMonth(), d.getDate()); var s = mjiYmd(d); if (minS && s < minS) return mjiParseYmd(minS); if (maxS && s > maxS) return mjiParseYmd(maxS); return d; }
  function show(next, at) { focusCur.current = true; setCursor(at || cursor); setView(next); }
  function openPanel() { setCursor(clamp(picked || today)); setView("days"); focusCur.current = true; setOpen(true); }
  function close(refocus) { setOpen(false); if (refocus && trig.current) trig.current.focus(); }
  function setVal(v) { st[1](v); if (p.onChange) p.onChange(v); }
  function pick(d) { if (blocked(d)) return; setVal(dm ? mjiP2(d.getMonth() + 1) + "-" + mjiP2(d.getDate()) : mjiYmd(d)); close(true); }
  function inMonth(d, m, y) { var yy = y === undefined ? d.getFullYear() : y; return new Date(yy, m, Math.min(d.getDate(), mjiDim(yy, m))); }
  function move(d) { show(view, dm ? new Date(Y, d.getMonth(), d.getDate()) : d); }
  var yearStart = Math.floor(cursor.getFullYear() / PAGE) * PAGE;
  function onGridKey(e) {
    var k = e.key, across = view === "days" ? 7 : 3, n = null;
    if (view === "days") {
      n = { ArrowLeft: function () { return mjiAddDays(cursor, -1); }, ArrowRight: function () { return mjiAddDays(cursor, 1); }, ArrowUp: function () { return mjiAddDays(cursor, -7); }, ArrowDown: function () { return mjiAddDays(cursor, 7); },
        PageUp: function () { return mjiAddMonths(cursor, e.shiftKey ? -12 : -1); }, PageDown: function () { return mjiAddMonths(cursor, e.shiftKey ? 12 : 1); },
        Home: function () { return new Date(cursor.getFullYear(), cursor.getMonth(), 1); }, End: function () { return new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0); } }[k];
    } else if (view === "months") {
      n = { ArrowLeft: function () { return inMonth(cursor, cursor.getMonth() - 1); }, ArrowRight: function () { return inMonth(cursor, cursor.getMonth() + 1); }, ArrowUp: function () { return inMonth(cursor, cursor.getMonth() - across); }, ArrowDown: function () { return inMonth(cursor, cursor.getMonth() + across); } }[k];
    } else {
      n = { ArrowLeft: function () { return inMonth(cursor, cursor.getMonth(), cursor.getFullYear() - 1); }, ArrowRight: function () { return inMonth(cursor, cursor.getMonth(), cursor.getFullYear() + 1); }, ArrowUp: function () { return inMonth(cursor, cursor.getMonth(), cursor.getFullYear() - across); }, ArrowDown: function () { return inMonth(cursor, cursor.getMonth(), cursor.getFullYear() + across); } }[k];
    }
    if (!n) return; e.preventDefault(); move(n());
  }
  function focusIf(isCur) { return isCur ? function (el) { if (el && focusCur.current) { focusCur.current = false; el.focus(); } } : undefined; }
  var first = new Date(cursor.getFullYear(), cursor.getMonth(), 1), lead = dm ? 0 : (first.getDay() + 6) % 7, nd = mjiDim(cursor.getFullYear(), cursor.getMonth());
  var shown = value ? mjiFormatPicked(value, mode) : "";
  function stepBy(dir) { if (view === "days") return move(mjiAddMonths(cursor, dir)); if (view === "months") return move(inMonth(cursor, cursor.getMonth(), cursor.getFullYear() + dir)); return move(inMonth(cursor, cursor.getMonth(), cursor.getFullYear() + dir * PAGE)); }
  function stepLabel(dir) { return (dir < 0 ? "Previous " : "Next ") + (view === "days" ? "month" : view === "months" ? "year" : PAGE + " years"); }
  function stepDisabled(dir) {
    if (dm) return false;
    if (view === "days") return outOfRange(new Date(cursor.getFullYear(), cursor.getMonth() + dir, 1), "month");
    if (view === "months") return outOfRange(new Date(cursor.getFullYear() + dir, 0, 1), "year");
    return outOfRange(new Date(yearStart + (dir < 0 ? -1 : PAGE), 0, 1), "year");
  }
  function navBtn(dir) {
    if (dm && view === "months") return h("span", { "aria-hidden": true, className: "mji-dp__spacer" });
    return h("button", { type: "button", "aria-label": stepLabel(dir), disabled: stepDisabled(dir), className: "mji-dp__nav", onClick: function () { stepBy(dir); } }, mjiIc(dir < 0 ? "chevL" : "chevR", 16));
  }
  function caption(label, target, a11y) {
    return h("button", { type: "button", "aria-label": a11y, "aria-expanded": view === target, className: cx("mji-dp__cap", view === target && "is-on"), onClick: function () { show(view === target ? "days" : target); } }, label, mjiIc("chevD", 14));
  }
  function cell(cur, isPicked, off) { return cx("mji-dp__cell", cur && !isPicked && "is-today", isPicked && "is-picked", off && "is-off"); }
  var pm = picked ? picked.getMonth() : -1, py = picked ? picked.getFullYear() : -1;
  var fid = p.id || (uid.current + "-f");
  var trigger = h("button", { ref: trig, type: "button", id: p.label ? fid : p.id, disabled: p.disabled, "aria-haspopup": "dialog", "aria-expanded": open, "aria-controls": open ? uid.current : undefined, "aria-describedby": p["aria-describedby"], "aria-label": p["aria-label"],
    className: cx("mji-control mji-dp__trigger", p.compact && "mji-dp__trigger--compact", p.invalid && "is-invalid", p.className), onClick: function () { open ? close() : openPanel(); } },
    h("span", { className: cx("mji-dp__val", !shown && "is-ph") }, shown || p.placeholder || (dm ? "Day and month" : "Pick a date")), mjiIc("cal", 16));
  var panel = open ? h("div", { id: uid.current, role: "dialog", "aria-label": dm ? "Pick a day and month" : "Pick a date", className: "mji-dp__panel" },
    h("div", { className: "mji-dp__bar" }, navBtn(-1),
      h("div", { "aria-live": "polite", className: "mji-dp__caps" },
        view === "years" ? h("button", { type: "button", "aria-label": "Back to the months", className: "mji-dp__cap", onClick: function () { show("months"); } }, yearStart + " \u2013 " + (yearStart + PAGE - 1)) : [
          view === "days" ? h("span", { key: "m" }, caption(MJI_MONFULL[cursor.getMonth()], "months", MJI_MONFULL[cursor.getMonth()] + ", change the month")) : null,
          !dm ? h("span", { key: "y" }, caption(String(cursor.getFullYear()), "years", cursor.getFullYear() + ", change the year")) : null,
          dm && view === "months" ? h("strong", { key: "pm", className: "mji-dp__pm" }, "Pick a month") : null]),
      navBtn(1)),
    view === "days" ? h("div", { role: "grid", onKeyDown: onGridKey, className: "mji-dp__days" },
      !dm ? MJI_WK.map(function (w) { return h("span", { key: w, role: "columnheader", className: "mji-dp__wk" }, w); }) : null,
      Array.apply(null, { length: lead }).map(function (_, i) { return h("span", { key: "l" + i, "aria-hidden": true }); }),
      Array.apply(null, { length: nd }).map(function (_, i) {
        var d = new Date(cursor.getFullYear(), cursor.getMonth(), i + 1), isC = mjiSameDay(d, cursor), off = blocked(d), isP = mjiSameDay(d, picked);
        return h("button", { key: i, type: "button", role: "gridcell", tabIndex: isC ? 0 : -1, ref: focusIf(isC), "aria-selected": isP, "aria-disabled": off || undefined,
          "aria-label": dm ? d.getDate() + " " + MJI_MONFULL[d.getMonth()] : MJI_DAYFULL[d.getDay()] + " " + d.getDate() + " " + MJI_MONFULL[d.getMonth()] + " " + d.getFullYear(),
          onClick: function () { pick(d); }, className: cx(cell(!dm && mjiSameDay(d, today), isP, off), "mji-dp__day", off && "is-strike") }, i + 1);
      })) : null,
    view === "months" ? h("div", { role: "grid", onKeyDown: onGridKey, className: "mji-dp__grid" },
      Array.apply(null, { length: 12 }).map(function (_, m) {
        var at = inMonth(cursor, m), isC = m === cursor.getMonth(), off = outOfRange(new Date(at.getFullYear(), m, 1), "month"), isP = pm === m && (dm || py === cursor.getFullYear());
        return h("button", { key: m, type: "button", role: "gridcell", tabIndex: isC ? 0 : -1, ref: focusIf(isC), "aria-selected": isP, "aria-disabled": off || undefined, "aria-label": MJI_MONFULL[m] + (dm ? "" : " " + at.getFullYear()),
          onClick: function () { if (!off) show("days", clamp(at)); }, className: cx(cell(!dm && today.getFullYear() === cursor.getFullYear() && today.getMonth() === m, isP, off), "mji-dp__big") }, MJI_MON[m]);
      })) : null,
    view === "years" ? h("div", { role: "grid", onKeyDown: onGridKey, className: "mji-dp__grid" },
      Array.apply(null, { length: PAGE }).map(function (_, i) {
        var yr = yearStart + i, at = inMonth(cursor, cursor.getMonth(), yr), isC = yr === cursor.getFullYear(), off = outOfRange(new Date(yr, 0, 1), "year");
        return h("button", { key: yr, type: "button", role: "gridcell", tabIndex: isC ? 0 : -1, ref: focusIf(isC), "aria-selected": py === yr, "aria-disabled": off || undefined,
          onClick: function () { if (!off) show("months", at); }, className: cx(cell(today.getFullYear() === yr, py === yr, off), "mji-dp__big") }, yr);
      })) : null,
    (p.clearable || !dm) ? h("div", { className: "mji-dp__foot" },
      !dm && !blocked(today) ? h("button", { type: "button", className: "mji-dp__today", onClick: function () { pick(today); } }, "Today") : h("span"),
      p.clearable && value ? h("button", { type: "button", className: "mji-dp__clear", onClick: function () { setVal(""); close(true); } }, "Clear") : null) : null) : null;
  var picker = h("div", { className: "mji-dp", onBlur: function (e) { if (e.currentTarget.contains(e.relatedTarget)) return; setOpen(false); if (p.onBlur) p.onBlur(); },
    onKeyDown: function (e) { if (e.key !== "Escape" || !open) return; e.stopPropagation(); if (view !== "days") show("days"); else close(true); } }, trigger, panel);
  if (!p.label) return h("div", { className: "mji" }, picker);
  return h("div", { className: cx("mji mji-field", p.fieldClassName) },
    h("label", { htmlFor: fid, className: "mji-field__label" }, p.label), picker,
    p.hint ? h("small", { className: "mji-field__msg" }, p.hint) : null);
}
reg("InternalDatePicker", InternalDatePicker);

/* ---------- InternalPasswordChecklist (forms/passwordChecklist + lib/passwordRules) ---------- */
var MJI_PW_RULES = [
  { id: "length", label: "At least 12 characters", test: function (s) { return s.length >= 12; } },
  { id: "upper", label: "An uppercase letter", test: function (s) { return /[A-Z]/.test(s); } },
  { id: "lower", label: "A lowercase letter", test: function (s) { return /[a-z]/.test(s); } },
  { id: "number", label: "A number", test: function (s) { return /\d/.test(s); } },
  { id: "symbol", label: "A symbol, such as ! ? # or @", test: function (s) { return /[^A-Za-z0-9]/.test(s); } }
];
function InternalPasswordChecklist(p) {
  var pw = p.password || "";
  return h("ul", { "aria-label": "Password requirements", className: cx("mji mji-pwl", p.className) }, MJI_PW_RULES.map(function (r) {
    var met = r.test(pw);
    return h("li", { key: r.id, className: cx("mji-pwl__item", met && "is-met") }, mjiIc(met ? "check" : "minus", 16), r.label, h("span", { className: "mji-sr" }, met ? " (met)" : " (not met yet)"));
  }));
}
reg("InternalPasswordChecklist", InternalPasswordChecklist);

/* ---------- InternalStockIndicator (inventory/inventoryTable "Available" cell + lib/inventory stockFlag) ---------- */
function InternalStockIndicator(p) {
  var avail = p.inStock - p.reserved, flag = avail <= 0 ? "Out" : avail < p.reorderLevel ? "Low" : null;
  return h("span", { className: cx("mji mji-stock", p.align === "start" && "mji-stock--start", p.className) },
    h("span", { className: "mji-stock__main" }, flag ? h(InternalBadge, { variant: flag === "Out" ? "danger" : "warning" }, flag) : null, h("strong", { className: "mji-tab" }, avail)),
    h("span", { className: "mji-stock__sub" }, p.inStock + " in stock, " + p.reserved + " reserved"));
}
reg("InternalStockIndicator", InternalStockIndicator);

/* ---------- InternalQuoteLineItem (quotes/builder/itemsStep item card + stepper) ---------- */
function InternalStepper(p) {
  return h("span", { className: "mji-step" },
    h("button", { type: "button", "aria-label": p.decLabel, disabled: p.value <= p.min, className: "mji-step__btn", onClick: function () { p.onChange(p.value - 1); } }, mjiIc("minus", 16)),
    h("span", { "aria-live": "polite", className: "mji-step__val mji-tab" }, p.value),
    h("button", { type: "button", "aria-label": p.incLabel, className: "mji-step__btn", onClick: function () { p.onChange(p.value + 1); } }, mjiIc("plus", 16)));
}
function InternalQuoteLineItem(p) {
  var qs = mjiControlled(p, "qty", 1), qty = qs[0];
  var os = mjiControlled(p, "open", false), open = os[0];
  var parts = p.parts || [], unit = p.unitPrice || 0;
  return h("section", { className: cx("mji mji-card mji-qli", p.className) },
    h("div", { className: "mji-qli__row" },
      h("button", { type: "button", "aria-expanded": open, "aria-label": (open ? "Collapse " : "Expand ") + p.name, title: (open ? "Collapse " : "Expand ") + p.name, className: "mji-iconbtn mji-iconbtn--md", onClick: function () { os[1](!open); } },
        h("span", { className: cx("mji-qli__chev", !open && "is-shut") }, mjiIc("chevD", 16))),
      h("div", { className: "mji-qli__title" }, h("h2", { className: "mji-h2" }, p.name),
        h("span", { className: "mji-qli__meta" }, [p.category, p.description].filter(Boolean).join(" \u00b7 ") + " \u00b7 " + parts.length + " parts, " + (p.labourHours || 0) + " production hours")),
      h(InternalStepper, { value: qty, min: 1, onChange: function (n) { qs[1](Math.max(1, n)); if (p.onQtyChange) p.onQtyChange(Math.max(1, n)); }, decLabel: "Decrease " + p.name + " quantity", incLabel: "Increase " + p.name + " quantity" }),
      h("div", { className: "mji-qli__price" }, h("strong", { className: "mji-h3 mji-tab" }, mjiNaira(unit * qty)),
        h("span", { className: "mji-qli__cost" }, "Cost " + mjiNaira(p.unitCost * qty, 0) + " incl. " + (p.contingency || "5%") + " contingency \u00b7 markup " + (p.markup || "30%") + " (cap " + (p.markupCap || "40%") + ")")),
      h("button", { type: "button", "aria-label": "Take " + p.name + " off the quote", title: "Take off the quote", className: "mji-iconbtn mji-iconbtn--md mji-iconbtn--dangerhover", onClick: p.onRemove }, mjiIc("trash", 16))),
    open && parts.length ? h("div", { className: "mji-tablewrap" }, h("table", { className: "mji-table" },
      h("thead", null, h("tr", null, h("th", { scope: "col" }, "Part"), h("th", { scope: "col", className: "is-end" }, "Qty"), h("th", { scope: "col", className: "is-end" }, "Unit cost"), h("th", { scope: "col", className: "is-end" }, "Total"))),
      h("tbody", null, parts.map(function (pt) {
        return h("tr", { key: pt.name }, h("td", null, h("span", { className: "mji-table__two" }, h("span", { className: "mji-table__strong" }, pt.name), pt.spec ? h("span", { className: "mji-table__sub" }, pt.spec) : null)),
          h("td", { className: "is-end mji-table__strong mji-tab" }, pt.qty * qty), h("td", { className: "is-end mji-tab nowrap" }, mjiNaira(pt.unitCost)), h("td", { className: "is-end mji-table__strong mji-tab nowrap" }, mjiNaira(pt.unitCost * pt.qty * qty)));
      })))) : null);
}
reg("InternalQuoteLineItem", InternalQuoteLineItem);

  window.Majeurs = { Button: Button, Logo: Logo, SectionHeading: SectionHeading, StatusBadge: StatusBadge, ProductCard: ProductCard, Footer: Footer, Table: Table, Form: Form };
  Object.keys(MJ_REG).forEach(function (k) { window.Majeurs[k] = MJ_REG[k]; });
})();
