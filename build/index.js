(() => {
  // src/shared.jsx
  var __ = (text) => wp.i18n.__(text, "starter-blocks");
  var { InspectorControls, MediaUpload, MediaUploadCheck, LinkControl } = wp.blockEditor;
  var { Button, Popover, SearchControl, TextControl, CheckboxControl } = wp.components;
  var { useState, useEffect } = wp.element;
  var { useSelect } = wp.data;
  var apiFetch = wp.apiFetch;
  var STYLE_ID = "starter-fields-style";
  if (typeof document !== "undefined" && !document.getElementById(STYLE_ID)) {
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = `
.starter-fields__label,.starter-fields .components-base-control__label,.starter-fields .components-input-control__label{display:block!important;margin:0 0 6px!important;padding:0!important;font-size:11px!important;font-weight:500!important;line-height:1.4!important;text-transform:uppercase!important;letter-spacing:.02em;color:#1e1e1e}
.starter-fields .components-input-control,.starter-fields .components-select-control{margin:0!important}
.starter-fields .components-flex{gap:0!important}
.starter-fields .components-base-control{margin:0}
.starter-fields .components-base-control__field{margin:0}
.starter-card{padding:12px 14px;background:#f6f7f7;border:1px solid #e2e4e7;border-radius:6px}
.starter-card .components-text-control__input,.starter-card .components-select-control__input{background:#fff}
.starter-check .components-base-control__field,.starter-check .components-toggle-control__label{margin:0!important}.starter-check .components-flex{gap:0}.starter-section{grid-column:1/-1;margin:6px 0 0;padding-top:14px;border-top:1px solid #dcdcde;font-size:12px;line-height:1.5;color:#50575e}
.starter-link__head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:0 0 6px}
.starter-link__head .starter-fields__label{margin:0}
.starter-link__hint{font-size:11px;color:#757575;white-space:nowrap}
.starter-link__row{display:flex;gap:8px;align-items:stretch;margin-top:8px}
.starter-link__url{flex:1;min-width:0;justify-content:flex-start!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.starter-link__tools{display:flex;justify-content:flex-end;align-items:center;gap:18px;margin-top:10px}
.starter-fields .starter-poc-icon .components-button.is-secondary{background:#fff}
`;
    document.head.appendChild(el);
  }
  var toChoices = (obj) => Object.keys(obj || {}).flatMap((value) => {
    const label = obj[value];
    if (label && "object" === typeof label) {
      return [{ value: "__group_" + value, label: value, disabled: true }, ...Object.keys(label).map((v) => ({ value: v, label: "\xA0\xA0" + label[v] }))];
    }
    return [{ value, label }];
  });
  var iconLibrary = null;
  var iconRequest = null;
  function loadIcons() {
    if (iconLibrary) {
      return Promise.resolve(iconLibrary);
    }
    if (!iconRequest) {
      iconRequest = apiFetch({ path: "/starter/v1/icons" }).then((lib) => {
        iconLibrary = lib;
        return lib;
      });
    }
    return iconRequest;
  }
  function Icon({ name, size = 22 }) {
    const markup = iconLibrary && iconLibrary.icons ? iconLibrary.icons[name] : "";
    if (!markup || iconLibrary.svgs && iconLibrary.svgs[name]) {
      return /* @__PURE__ */ wp.element.createElement("span", { style: { fontSize: 11, opacity: 0.7 } }, name || "\u2014");
    }
    return /* @__PURE__ */ wp.element.createElement(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        style: { fill: "none" },
        dangerouslySetInnerHTML: { __html: markup }
      }
    );
  }
  function IconField({ value, onChange, label = __("Icona"), allowNone = false, emptyLabel = __("Nessuna"), compact = false }) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [, refresh] = useState(0);
    useEffect(() => {
      loadIcons().then(() => refresh((n) => n + 1));
    }, []);
    const names = iconLibrary ? Object.keys(iconLibrary.icons) : [];
    const q = search.trim().toLowerCase();
    const found = (q ? names.filter((n) => n.includes(q) || (iconLibrary.keywords[n] || "").toLowerCase().includes(q)) : names).slice(0, 48);
    return /* @__PURE__ */ wp.element.createElement("div", { className: "starter-poc-icon" }, !compact && /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), /* @__PURE__ */ wp.element.createElement(Button, { variant: "secondary", label: compact ? label : void 0, showTooltip: compact, onClick: () => setOpen(!open), style: compact ? { minWidth: 40, height: 40, justifyContent: "center", padding: "0 10px", whiteSpace: "nowrap" } : { width: 44, height: 44, justifyContent: "center", padding: 0 } }, allowNone ? value ? /* @__PURE__ */ wp.element.createElement(Icon, { name: value }) : /* @__PURE__ */ wp.element.createElement("span", { style: { fontSize: 11 } }, void 0 === value ? "Icona: predef." : "+ Icona") : /* @__PURE__ */ wp.element.createElement(Icon, { name: value || "key" })), open && /* @__PURE__ */ wp.element.createElement(Popover, { onClose: () => setOpen(false), placement: "left-start", focusOnMount: "firstElement" }, /* @__PURE__ */ wp.element.createElement("div", { style: { padding: 12, width: 280 } }, /* @__PURE__ */ wp.element.createElement(SearchControl, { value: search, onChange: setSearch, label: __("Cerca icona"), __nextHasNoMarginBottom: true }), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 4, marginTop: 8, maxHeight: 240, overflow: "auto" } }, found.map((n) => /* @__PURE__ */ wp.element.createElement(
      Button,
      {
        key: n,
        variant: n === value ? "primary" : "tertiary",
        label: n,
        showTooltip: true,
        onClick: () => {
          onChange(n);
          setOpen(false);
        },
        style: { justifyContent: "center", padding: 4 }
      },
      /* @__PURE__ */ wp.element.createElement(Icon, { name: n, size: 20 })
    ))))));
  }
  function ImageField({ value, onChange, label = __("Foto") }) {
    const id = parseInt(value, 10) || 0;
    const media = useSelect((select) => id ? select("core").getMedia(id) : null, [id]);
    const thumb = media && media.media_details && media.media_details.sizes && media.media_details.sizes.thumbnail ? media.media_details.sizes.thumbnail.source_url : media && media.source_url;
    return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), /* @__PURE__ */ wp.element.createElement(MediaUploadCheck, null, /* @__PURE__ */ wp.element.createElement(
      MediaUpload,
      {
        allowedTypes: ["image"],
        value: id,
        onSelect: (m) => onChange(m.id),
        render: ({ open }) => /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center" } }, thumb && /* @__PURE__ */ wp.element.createElement("img", { src: thumb, alt: "", style: { width: 64, height: 64, objectFit: "cover", borderRadius: 4 } }), /* @__PURE__ */ wp.element.createElement(Button, { variant: "secondary", onClick: open }, id ? __("Cambia") : __("Scegli foto")), id ? /* @__PURE__ */ wp.element.createElement(Button, { variant: "link", isDestructive: true, onClick: () => onChange("") }, __("Togli")) : null)
      }
    )));
  }
  function LinkField({ value, onChange, label = __("Pulsante") }) {
    const [open, setOpen] = useState(false);
    const link = value && "object" === typeof value ? value : { title: "", url: "", target: "" };
    const withIcon = !window.starterMeta;
    const set = (patch) => {
      const next = { title: "", url: "", target: "", ...link, ...patch };
      if (withIcon && void 0 === next.icon) {
        next.icon = "";
      }
      onChange(next.title || next.url ? next : "");
    };
    return /* @__PURE__ */ wp.element.createElement("div", null, /* @__PURE__ */ wp.element.createElement("div", { className: "starter-link__head" }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), /* @__PURE__ */ wp.element.createElement("span", { className: "starter-link__hint" }, __("Testo, link e icona"))), /* @__PURE__ */ wp.element.createElement(TextControl, { label: __("Testo del pulsante"), hideLabelFromVision: true, placeholder: __("Testo del pulsante"), value: link.title || "", onChange: (v) => set({ title: v }), __nextHasNoMarginBottom: true }), /* @__PURE__ */ wp.element.createElement("div", { className: "starter-link__row" }, /* @__PURE__ */ wp.element.createElement(Button, { variant: "secondary", className: "starter-link__url", onClick: () => setOpen(!open), style: { height: 40 } }, link.url ? link.url : __("Scegli il link\u2026")), withIcon && /* @__PURE__ */ wp.element.createElement(IconField, { compact: true, label: __("Icona a destra del testo"), allowNone: true, emptyLabel: __("Nessuna icona"), value: link.icon, onChange: (v) => set({ icon: v }) })), link.url ? /* @__PURE__ */ wp.element.createElement("div", { className: "starter-link__tools" }, /* @__PURE__ */ wp.element.createElement(CheckboxControl, { label: __("Apri in una nuova scheda"), checked: "_blank" === link.target, onChange: (on) => set({ target: on ? "_blank" : "" }), __nextHasNoMarginBottom: true }), /* @__PURE__ */ wp.element.createElement(Button, { variant: "link", isDestructive: true, onClick: () => set({ url: "", target: "" }) }, __("Togli il link"))) : null, open && /* @__PURE__ */ wp.element.createElement(Popover, { onClose: () => setOpen(false), placement: "left-start", focusOnMount: "firstElement" }, /* @__PURE__ */ wp.element.createElement(
      LinkControl,
      {
        value: link.url ? { url: link.url } : null,
        settings: [],
        onChange: (v) => {
          if (v && v.url) {
            set({ url: v.url });
          }
        },
        onRemove: () => {
          set({ url: "", target: "" });
          setOpen(false);
        }
      }
    )));
  }
  function iconDataUri(name) {
    const markup = iconLibrary && iconLibrary.icons ? iconLibrary.icons[name] : "";
    if (!markup) {
      return "";
    }
    const custom = iconLibrary.svgs && iconLibrary.svgs[name];
    const brand = 0 === String(name).indexOf("brand-");
    const paint = brand ? 'fill="#000" stroke="none"' : 'fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${custom ? custom.vb : "0 0 24 24"}" ${custom ? "" : paint}>${markup}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }
  function useIconLibrary() {
    const [, refresh] = useState(0);
    useEffect(() => {
      loadIcons().then(() => refresh((n) => n + 1));
    }, []);
  }

  // src/servizi.jsx
  var { registerBlockType } = wp.blocks;
  var { InspectorControls: InspectorControls2, BlockControls, useBlockProps, MediaUpload: MediaUpload2, MediaUploadCheck: MediaUploadCheck2, LinkControl: LinkControl2 } = wp.blockEditor;
  var { PanelBody, TextControl: TextControl2, TextareaControl, SelectControl, Button: Button2, Popover: Popover2, SearchControl: SearchControl2, Modal, ToolbarGroup, ToolbarButton } = wp.components;
  var { useState: useState2, useEffect: useEffect2, Fragment } = wp.element;
  var { useSelect: useSelect2 } = wp.data;
  var ServerSideRender = wp.serverSideRender;
  var __2 = (text) => wp.i18n.__(text, "starter-blocks");
  var BLOCK = "starter-theme/elenco-servizi";
  var FIELDS = ["id", "icona", "occhiello", "titolo", "etichetta", "testo", "immagine", "elenco", "cta", "cta_stile"];
  var KEYS = {
    voci: "field_ses_voci",
    voci_id: "field_ses_id",
    voci_icona: "field_ses_icona",
    voci_occhiello: "field_ses_occhiello",
    voci_titolo: "field_ses_titolo",
    voci_etichetta: "field_ses_etichetta",
    voci_testo: "field_ses_testo",
    voci_immagine: "field_ses_immagine",
    voci_elenco: "field_ses_elenco",
    voci_cta: "field_ses_cta",
    voci_cta_stile: "field_btn_fe28e255b4de",
    sfondo_sezione: "field_group_starter_elenco_servizi_adv_bg",
    classi_custom: "field_group_starter_elenco_servizi_adv_classes"
  };
  function readRows(data) {
    const count = parseInt(data.voci, 10) || 0;
    const rows = [];
    for (let i = 0; i < count; i++) {
      const row = {};
      FIELDS.forEach((f) => {
        const v = data[`voci_${i}_voci_${f}`];
        row[f] = void 0 === v || null === v ? "" : v;
      });
      rows.push(row);
    }
    return rows;
  }
  function writeRows(data, rows) {
    const next = {};
    Object.keys(data).forEach((k) => {
      if (!/^_?voci(_\d+_voci_[a-z_]+)?$/.test(k)) {
        next[k] = data[k];
      }
    });
    next.voci = rows.length;
    next._voci = KEYS.voci;
    rows.forEach((row, i) => {
      FIELDS.forEach((f) => {
        const key = `voci_${i}_voci_${f}`;
        next[key] = row[f];
        next["_" + key] = KEYS["voci_" + f];
      });
    });
    return next;
  }
  var NEW_ROW = { id: "", icona: "key", occhiello: "", titolo: "", etichetta: "", testo: "", immagine: "", elenco: "", cta: "", cta_stile: "" };
  var buttonChoices = () => toChoices(window.starterPoc && window.starterPoc.buttonChoices);
  var bgChoices = () => toChoices(window.starterPoc && window.starterPoc.bgChoices);
  function ServiceFields({ row, set, wide }) {
    if (!wide) {
      return /* @__PURE__ */ wp.element.createElement(Fragment, null, /* @__PURE__ */ wp.element.createElement("div", { style: { display: "grid", gridTemplateColumns: "44px 1fr", gap: 12, alignItems: "end" } }, /* @__PURE__ */ wp.element.createElement(IconField, { value: row.icona, onChange: set("icona") }), /* @__PURE__ */ wp.element.createElement(TextControl2, { label: __2("Ancora"), value: row.id, onChange: set("id"), placeholder: __2("vendita"), __nextHasNoMarginBottom: true })), /* @__PURE__ */ wp.element.createElement("div", { style: { height: 12 } }), /* @__PURE__ */ wp.element.createElement(TextControl2, { label: __2("Occhiello"), value: row.occhiello, onChange: set("occhiello") }), /* @__PURE__ */ wp.element.createElement(TextControl2, { label: __2("Titolo"), value: row.titolo, onChange: set("titolo") }), /* @__PURE__ */ wp.element.createElement(TextControl2, { label: __2("Etichetta nel menu"), value: row.etichetta, onChange: set("etichetta") }), /* @__PURE__ */ wp.element.createElement(TextareaControl, { label: __2("Testo"), rows: 3, value: row.testo, onChange: set("testo") }), /* @__PURE__ */ wp.element.createElement(ImageField, { value: row.immagine, onChange: set("immagine") }), /* @__PURE__ */ wp.element.createElement(TextareaControl, { label: __2("Elenco con spunte"), rows: 5, value: row.elenco, onChange: set("elenco") }), /* @__PURE__ */ wp.element.createElement(LinkField, { value: row.cta, onChange: set("cta") }), /* @__PURE__ */ wp.element.createElement(SelectControl, { label: __2("Stile pulsante"), value: row.cta_stile, options: buttonChoices(), onChange: set("cta_stile") }));
    }
    const full = { gridColumn: "1 / -1" };
    return /* @__PURE__ */ wp.element.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 24px" } }, /* @__PURE__ */ wp.element.createElement("div", { style: { display: "grid", gridTemplateColumns: "44px 1fr", gap: 12, alignItems: "end", marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement(IconField, { value: row.icona, onChange: set("icona") }), /* @__PURE__ */ wp.element.createElement(TextControl2, { label: __2("Ancora"), value: row.id, onChange: set("id"), placeholder: __2("vendita"), __nextHasNoMarginBottom: true })), /* @__PURE__ */ wp.element.createElement(TextControl2, { label: __2("Occhiello"), value: row.occhiello, onChange: set("occhiello") }), /* @__PURE__ */ wp.element.createElement(TextControl2, { label: __2("Titolo"), value: row.titolo, onChange: set("titolo") }), /* @__PURE__ */ wp.element.createElement(TextControl2, { label: __2("Etichetta nel menu"), value: row.etichetta, onChange: set("etichetta") }), /* @__PURE__ */ wp.element.createElement("div", { style: full }, /* @__PURE__ */ wp.element.createElement(TextareaControl, { label: __2("Testo"), rows: 4, value: row.testo, onChange: set("testo") })), /* @__PURE__ */ wp.element.createElement("div", { style: full }, /* @__PURE__ */ wp.element.createElement(TextareaControl, { label: __2("Elenco con spunte (una voce per riga)"), rows: 6, value: row.elenco, onChange: set("elenco") })), /* @__PURE__ */ wp.element.createElement(ImageField, { value: row.immagine, onChange: set("immagine") }), /* @__PURE__ */ wp.element.createElement("div", null, /* @__PURE__ */ wp.element.createElement(LinkField, { value: row.cta, onChange: set("cta") }), /* @__PURE__ */ wp.element.createElement(SelectControl, { label: __2("Stile pulsante"), value: row.cta_stile, options: buttonChoices(), onChange: set("cta_stile") })));
  }
  function ServiceRow({ row, index, total, onChange, onMove, onRemove }) {
    const set = (field) => (value) => onChange({ ...row, [field]: value });
    const title = row.titolo || row.etichetta || `Servizio ${index + 1}`;
    return /* @__PURE__ */ wp.element.createElement(PanelBody, { title, initialOpen: 0 === index }, /* @__PURE__ */ wp.element.createElement(ServiceFields, { row, set }), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", gap: 8, marginTop: 8 } }, /* @__PURE__ */ wp.element.createElement(Button2, { variant: "secondary", size: "small", disabled: 0 === index, onClick: () => onMove(index, -1) }, "\u2191 Su"), /* @__PURE__ */ wp.element.createElement(Button2, { variant: "secondary", size: "small", disabled: index === total - 1, onClick: () => onMove(index, 1) }, __2("\u2193 Gi\xF9")), /* @__PURE__ */ wp.element.createElement(Button2, { variant: "tertiary", size: "small", isDestructive: true, onClick: () => onRemove(index) }, __2("Elimina"))));
  }
  function EditModal({ rows, data, onSave, onClose }) {
    const [draft, setDraft] = useState2(rows);
    const [adv, setAdv] = useState2({ sfondo_sezione: data.sfondo_sezione || "", classi_custom: data.classi_custom || "" });
    const [sel, setSel] = useState2(0);
    const current = "adv" === sel ? null : draft[Math.min(sel, draft.length - 1)];
    const index = "adv" === sel ? -1 : Math.min(sel, draft.length - 1);
    const setRow = (field) => (value) => setDraft(draft.map((r, i) => i === index ? { ...r, [field]: value } : r));
    const labelOf = (r, i) => r.titolo || r.etichetta || `Servizio ${i + 1}`;
    const move = (dir) => {
      const next = draft.slice();
      [next[index], next[index + dir]] = [next[index + dir], next[index]];
      setDraft(next);
      setSel(index + dir);
    };
    return /* @__PURE__ */ wp.element.createElement(Modal, { title: __2("Elenco servizi"), onRequestClose: onClose, size: "large", style: { width: 1100, maxWidth: "96vw" }, shouldCloseOnClickOutside: false }, /* @__PURE__ */ wp.element.createElement("div", { style: { display: "grid", gridTemplateColumns: "240px 1fr", gap: 28, minHeight: 440 } }, /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 4, borderRight: "1px solid #e0e0e0", paddingRight: 16 } }, draft.map((r, i) => /* @__PURE__ */ wp.element.createElement(Button2, { key: i, variant: i === index ? "primary" : "tertiary", onClick: () => setSel(i), style: { justifyContent: "flex-start", width: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, labelOf(r, i))), /* @__PURE__ */ wp.element.createElement(Button2, { variant: "secondary", onClick: () => {
      setDraft([...draft, { ...NEW_ROW }]);
      setSel(draft.length);
    }, style: { marginTop: 8, justifyContent: "center" } }, "+ Aggiungi servizio"), /* @__PURE__ */ wp.element.createElement(Button2, { variant: "adv" === sel ? "primary" : "tertiary", onClick: () => setSel("adv"), style: { marginTop: 16, justifyContent: "flex-start" } }, __2("Avanzate"))), /* @__PURE__ */ wp.element.createElement("div", null, current && /* @__PURE__ */ wp.element.createElement(Fragment, null, /* @__PURE__ */ wp.element.createElement(ServiceFields, { row: current, set: setRow, wide: true }), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", gap: 8, marginTop: 8 } }, /* @__PURE__ */ wp.element.createElement(Button2, { variant: "secondary", size: "small", disabled: 0 === index, onClick: () => move(-1) }, "\u2191 Su"), /* @__PURE__ */ wp.element.createElement(Button2, { variant: "secondary", size: "small", disabled: index === draft.length - 1, onClick: () => move(1) }, __2("\u2193 Gi\xF9")), /* @__PURE__ */ wp.element.createElement(Button2, { variant: "tertiary", size: "small", isDestructive: true, onClick: () => {
      setDraft(draft.filter((_, i) => i !== index));
      setSel(Math.max(0, index - 1));
    } }, __2("Elimina")))), "adv" === sel && /* @__PURE__ */ wp.element.createElement("div", { style: { maxWidth: 420 } }, /* @__PURE__ */ wp.element.createElement(SelectControl, { label: __2("Sfondo della sezione"), value: adv.sfondo_sezione, options: bgChoices(), onChange: (v) => setAdv({ ...adv, sfondo_sezione: v }) }), /* @__PURE__ */ wp.element.createElement(TextControl2, { label: __2("Classi CSS"), value: adv.classi_custom, placeholder: "mt2 pb4 pb2-sma", onChange: (v) => setAdv({ ...adv, classi_custom: v }) })), !current && "adv" !== sel && /* @__PURE__ */ wp.element.createElement("p", null, __2("Nessun servizio: aggiungine uno a sinistra.")))), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 24, paddingTop: 16, borderTop: "1px solid #e0e0e0" } }, /* @__PURE__ */ wp.element.createElement(Button2, { variant: "tertiary", onClick: onClose }, __2("Annulla")), /* @__PURE__ */ wp.element.createElement(Button2, { variant: "primary", onClick: () => onSave(draft, adv) }, __2("Salva"))));
  }
  function Edit({ attributes, setAttributes }) {
    const data = attributes.data && !Array.isArray(attributes.data) ? attributes.data : {};
    const rows = readRows(data);
    const blockProps = useBlockProps();
    const [modalOpen, setModalOpen] = useState2(false);
    const save = (nextRows) => setAttributes({ data: writeRows(data, nextRows) });
    const saveField = (key, value) => setAttributes({ data: { ...data, [key]: value, ["_" + key]: KEYS[key] } });
    const saveAll = (nextRows, adv) => {
      const next = writeRows(data, nextRows);
      ["sfondo_sezione", "classi_custom"].forEach((key) => {
        next[key] = adv[key];
        next["_" + key] = KEYS[key];
      });
      setAttributes({ data: next });
      setModalOpen(false);
    };
    const move = (i, dir) => {
      const next = rows.slice();
      const j = i + dir;
      [next[i], next[j]] = [next[j], next[i]];
      save(next);
    };
    return /* @__PURE__ */ wp.element.createElement(Fragment, null, /* @__PURE__ */ wp.element.createElement(BlockControls, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup, null, /* @__PURE__ */ wp.element.createElement(ToolbarButton, { icon: "edit", label: __2("Modifica contenuti"), onClick: () => setModalOpen(true) }))), modalOpen && /* @__PURE__ */ wp.element.createElement(EditModal, { rows, data, onSave: saveAll, onClose: () => setModalOpen(false) }), /* @__PURE__ */ wp.element.createElement(InspectorControls2, null, /* @__PURE__ */ wp.element.createElement(PanelBody, { title: __2("Servizi"), initialOpen: true }, /* @__PURE__ */ wp.element.createElement("p", { style: { margin: "0 0 12px", display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ wp.element.createElement(Button2, { variant: "primary", onClick: () => setModalOpen(true) }, __2("Modifica contenuti")), /* @__PURE__ */ wp.element.createElement(Button2, { variant: "secondary", onClick: () => save([...rows, { ...NEW_ROW }]) }, __2("Aggiungi servizio")))), rows.map((row, i) => /* @__PURE__ */ wp.element.createElement(
      ServiceRow,
      {
        key: i,
        row,
        index: i,
        total: rows.length,
        onChange: (r) => save(rows.map((x, k) => k === i ? r : x)),
        onMove: move,
        onRemove: (k) => save(rows.filter((_, n) => n !== k))
      }
    )), /* @__PURE__ */ wp.element.createElement(PanelBody, { title: __2("Avanzate"), initialOpen: false }, /* @__PURE__ */ wp.element.createElement(SelectControl, { label: __2("Sfondo della sezione"), value: data.sfondo_sezione || "", options: bgChoices(), onChange: (v) => saveField("sfondo_sezione", v) }), /* @__PURE__ */ wp.element.createElement(TextControl2, { label: __2("Classi CSS"), value: data.classi_custom || "", placeholder: "mt2 pb4 pb2-sma", onChange: (v) => saveField("classi_custom", v) }))), /* @__PURE__ */ wp.element.createElement("div", { ...blockProps }, /* @__PURE__ */ wp.element.createElement(ServerSideRender, { block: BLOCK, attributes, httpMethod: "POST" })));
  }
  registerBlockType(BLOCK, {
    edit: Edit,
    save: () => null
    // Blocco dinamico: lo disegna il PHP.
  });

  // src/geo.jsx
  var __3 = (text) => wp.i18n.__(text, "starter-blocks");
  var { useState: useState3, useEffect: useEffect3, useRef } = wp.element;
  var { TextControl: TextControl3, Button: Button3 } = wp.components;
  var apiFetch2 = wp.apiFetch;
  var library;
  function loadLibrary(urls) {
    if (window.maplibregl) {
      return Promise.resolve();
    }
    if (!library) {
      library = new Promise((done, fail) => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = urls.css;
        document.head.appendChild(link);
        const script = document.createElement("script");
        script.src = urls.js;
        script.onload = done;
        script.onerror = fail;
        document.head.appendChild(script);
      });
    }
    return library;
  }
  var parse = (value) => {
    const m = /^\s*(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)\s*$/.exec(value || "");
    return m ? { lat: Number(m[1]), lng: Number(m[2]) } : null;
  };
  function GeoField({ label, value, address, onChange }) {
    const config = window.starterMeta && window.starterMeta.map || null;
    const box = useRef();
    const map = useRef();
    const marker = useRef();
    const change = useRef(onChange);
    const [busy, setBusy] = useState3(false);
    const [found, setFound] = useState3([]);
    const [notice, setNotice] = useState3("");
    change.current = onChange;
    const save = ({ lat, lng }) => change.current(`${lat.toFixed(6)},${lng.toFixed(6)}`);
    useEffect3(() => {
      let gone = false;
      if (config) {
        loadLibrary(config).then(() => {
          if (gone || !box.current) {
            return;
          }
          const start = parse(value);
          map.current = new window.maplibregl.Map({
            container: box.current,
            style: config.style,
            center: start || { lat: 42.5, lng: 12.5 },
            zoom: start ? 15 : 4.6,
            dragRotate: false,
            cooperativeGestures: true,
            locale: {
              "CooperativeGesturesHandler.WindowsHelpText": __3("Usa Ctrl + rotellina per ingrandire la mappa"),
              "CooperativeGesturesHandler.MacHelpText": __3("Usa \u2318 + rotellina per ingrandire la mappa"),
              "CooperativeGesturesHandler.MobileHelpText": __3("Usa due dita per spostare la mappa")
            }
          });
          map.current.addControl(new window.maplibregl.NavigationControl({ showCompass: false }), "top-right");
          marker.current = new window.maplibregl.Marker({ draggable: true, color: "#d63638" });
          marker.current.on("dragend", () => save(marker.current.getLngLat()));
          map.current.on("click", (e) => save(e.lngLat));
          if (start) {
            marker.current.setLngLat(start).addTo(map.current);
          }
        }).catch(() => setNotice(__3("La mappa non si carica: scrivi le coordinate a mano.")));
      }
      return () => {
        gone = true;
        if (map.current) {
          map.current.remove();
          map.current = null;
        }
      };
    }, []);
    useEffect3(() => {
      const point = parse(value);
      if (!map.current || !marker.current) {
        return;
      }
      if (!point) {
        marker.current.remove();
        return;
      }
      marker.current.setLngLat(point).addTo(map.current);
      if (!map.current.getBounds().contains(point) || map.current.getZoom() < 12) {
        map.current.jumpTo({ center: point, zoom: 16 });
      }
    }, [value]);
    const search = () => {
      setBusy(true);
      setNotice("");
      setFound([]);
      apiFetch2({ path: "/starter/v1/geocode?q=" + encodeURIComponent(address) }).then((list) => {
        if (!list.length) {
          setNotice(__3("Indirizzo non trovato: clicca sulla mappa per mettere il segnaposto."));
          return;
        }
        save(list[0]);
        setFound(list.length > 1 ? list : []);
      }).catch((e) => setNotice(e.message || __3("Ricerca non riuscita: clicca sulla mappa per mettere il segnaposto."))).finally(() => setBusy(false));
    };
    return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", margin: "4px 0 8px" } }, config && /* @__PURE__ */ wp.element.createElement(Button3, { variant: "secondary", isBusy: busy, disabled: busy || String(address || "").trim().length < 4, onClick: search }, __3("Trova sulla mappa")), /* @__PURE__ */ wp.element.createElement("div", { style: { flex: "0 1 240px" } }, /* @__PURE__ */ wp.element.createElement(TextControl3, { "aria-label": __3("Latitudine, longitudine"), placeholder: "45.478748,9.194927", value: value || "", onChange, __nextHasNoMarginBottom: true })), value && /* @__PURE__ */ wp.element.createElement(Button3, { variant: "tertiary", isDestructive: true, onClick: () => {
      setFound([]);
      onChange("");
    } }, __3("Togli dalla mappa"))), notice && /* @__PURE__ */ wp.element.createElement("p", { role: "status", style: { margin: "0 0 8px" } }, notice), found.length > 0 && /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 8 } }, found.map((f) => /* @__PURE__ */ wp.element.createElement(Button3, { key: f.label, size: "small", variant: value === `${f.lat.toFixed(6)},${f.lng.toFixed(6)}` ? "primary" : "tertiary", onClick: () => save(f) }, f.label))), config && /* @__PURE__ */ wp.element.createElement("div", { ref: box, style: { height: 320, borderRadius: 4, overflow: "hidden", background: "#eee" } }));
  }

  // src/engine.jsx
  var __4 = (text) => wp.i18n.__(text, "starter-blocks");
  var { registerBlockType: registerBlockType2 } = wp.blocks;
  var { InspectorControls: InspectorControls3, BlockControls: BlockControls2, InnerBlocks, useBlockProps: useBlockProps2, MediaUpload: MediaUpload3, MediaUploadCheck: MediaUploadCheck3 } = wp.blockEditor;
  var { PanelBody: PanelBody2, TextControl: TextControl4, TextareaControl: TextareaControl2, SelectControl: SelectControl2, ToggleControl, CheckboxControl: CheckboxControl2, Button: Button4, SearchControl: SearchControl3, Modal: Modal2, ToolbarGroup: ToolbarGroup2, ToolbarButton: ToolbarButton2 } = wp.components;
  var { useState: useState4, useEffect: useEffect4, useRef: useRef2, Fragment: Fragment2, createPortal } = wp.element;
  var { useSelect: useSelect3 } = wp.data;
  var apiFetch3 = wp.apiFetch;
  var ServerSideRender2 = wp.serverSideRender;
  var DEFS = window.starterBlocksDefs || {};
  var SKIP = ["tab", "message"];
  var VIDEO_GALLERIES = ["slide", "immagini"];
  var WIDE = ["textarea", "repeater", "gallery", "message", "relationship", "content_terms", "content_posts", "geo"];
  var LISTS = ["gallery", "relationship", "content_terms", "content_posts"];
  var isOn = (v) => true === v || 1 === v || "1" === v;
  function defaultOf(field) {
    if ("repeater" === field.type) {
      return [];
    }
    if ("true_false" === field.type) {
      return isOn(field.default_value);
    }
    if (LISTS.includes(field.type) || "select" === field.type && field.multiple) {
      return [];
    }
    return void 0 === field.default_value || null === field.default_value ? "" : field.default_value;
  }
  function readFields(fields, data, prefix = "") {
    const values = {};
    fields.forEach((f) => {
      if (!f.name || SKIP.includes(f.type)) {
        return;
      }
      const key = prefix + f.name;
      if ("repeater" === f.type) {
        const count = parseInt(data[key], 10) || 0;
        values[f.name] = Array.from({ length: count }, (_, i) => readFields(f.sub_fields || [], data, `${key}_${i}_`));
        return;
      }
      const raw = data[key];
      if (void 0 === raw || null === raw) {
        values[f.name] = defaultOf(f);
      } else if ("true_false" === f.type) {
        values[f.name] = isOn(raw);
      } else if (LISTS.includes(f.type)) {
        values[f.name] = Array.isArray(raw) ? raw : [];
      } else if ("image" === f.type && Array.isArray(raw)) {
        values[f.name] = raw[0] || "";
      } else {
        values[f.name] = raw;
      }
    });
    return values;
  }
  function writeFields(fields, values, out, prefix = "") {
    fields.forEach((f) => {
      if (!f.name || SKIP.includes(f.type)) {
        return;
      }
      const key = prefix + f.name;
      const v = values[f.name];
      out[key] = v;
      out["_" + key] = f.key;
      if ("repeater" === f.type) {
        const rows = Array.isArray(v) ? v : [];
        out[key] = rows.length;
        rows.forEach((row, i) => writeFields(f.sub_fields || [], row, out, `${key}_${i}_`));
      } else if ("true_false" === f.type) {
        out[key] = v ? 1 : 0;
      }
    });
    return out;
  }
  function mergeData(fields, data, values) {
    const names = fields.filter((f) => f.name && !SKIP.includes(f.type)).map((f) => f.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const own = new RegExp(`^_?(${names.join("|")})(_\\d+_.*)?$`);
    const next = {};
    Object.keys(data).forEach((k) => {
      if (!own.test(k)) {
        next[k] = data[k];
      }
    });
    return writeFields(fields, values, next);
  }
  function isVisible(field, siblings, values) {
    const logic = field.conditional_logic;
    if (!Array.isArray(logic) || !logic.length) {
      return true;
    }
    return logic.some(
      (group) => group.every((rule) => {
        const target = siblings.find((s) => s.key === rule.field);
        if (!target) {
          return true;
        }
        let current = values[target.name];
        if ("true_false" === target.type) {
          current = isOn(current) ? "1" : "0";
        }
        const empty = void 0 === current || null === current || "" === current || "0" === current && "true_false" === target.type || Array.isArray(current) && !current.length;
        const list = Array.isArray(current) ? current.map(String) : [String(current)];
        switch (rule.operator) {
          case "==empty":
            return empty;
          case "!=empty":
            return !empty;
          case "!=":
            return !list.includes(String(rule.value));
          case "==contains":
            return list.some((v) => v.includes(String(rule.value)));
          case "!=contains":
            return !list.some((v) => v.includes(String(rule.value)));
          default:
            return list.includes(String(rule.value));
        }
      })
    );
  }
  function GalleryField({ field, value, onChange, label }) {
    const ids = (Array.isArray(value) ? value : []).map((v) => parseInt(v, 10)).filter(Boolean);
    const media = useSelect3((select) => ids.length ? select("core").getEntityRecords("postType", "attachment", { include: ids, per_page: 100 }) : [], [ids.join(",")]) || [];
    const thumbOf = (id) => {
      const m = media.find((x) => x.id === id);
      return m && m.media_details && m.media_details.sizes && m.media_details.sizes.thumbnail ? m.media_details.sizes.thumbnail.source_url : m && m.source_url;
    };
    const move = (i, dir) => {
      const next = ids.slice();
      [next[i], next[i + dir]] = [next[i + dir], next[i]];
      onChange(next);
    };
    return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 8 } }, ids.map((id, i) => /* @__PURE__ */ wp.element.createElement("div", { key: id + "-" + i, style: { width: 84, textAlign: "center" } }, thumbOf(id) ? /* @__PURE__ */ wp.element.createElement("img", { src: thumbOf(id), alt: "", style: { width: 84, height: 64, objectFit: "cover", borderRadius: 4, display: "block" } }) : /* @__PURE__ */ wp.element.createElement("div", { style: { width: 84, height: 64, background: "#eee", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 } }, media.find((x) => x.id === id) ? "video" : ""), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", justifyContent: "center" } }, /* @__PURE__ */ wp.element.createElement(Button4, { size: "small", disabled: 0 === i, onClick: () => move(i, -1), label: __4("Sposta prima") }, "\u2190"), /* @__PURE__ */ wp.element.createElement(Button4, { size: "small", isDestructive: true, onClick: () => onChange(ids.filter((_, n) => n !== i)), label: __4("Togli") }, "\u2715"), /* @__PURE__ */ wp.element.createElement(Button4, { size: "small", disabled: i === ids.length - 1, onClick: () => move(i, 1), label: __4("Sposta dopo") }, "\u2192"))))), /* @__PURE__ */ wp.element.createElement(MediaUploadCheck3, null, /* @__PURE__ */ wp.element.createElement(
      MediaUpload3,
      {
        allowedTypes: VIDEO_GALLERIES.includes(field.name) ? ["image", "video"] : ["image"],
        multiple: "add",
        gallery: !VIDEO_GALLERIES.includes(field.name),
        value: ids,
        onSelect: (items) => onChange(items.map((m) => m.id)),
        render: ({ open }) => /* @__PURE__ */ wp.element.createElement(Button4, { variant: "secondary", onClick: open }, ids.length ? __4("Modifica la selezione") : __4("Scegli le foto"))
      }
    )));
  }
  function FileField({ value, onChange, label }) {
    const id = parseInt(value, 10) || 0;
    const media = useSelect3((select) => id ? select("core").getMedia(id) : null, [id]);
    const name = media && (media.source_url || "").split("/").pop();
    return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), /* @__PURE__ */ wp.element.createElement(MediaUploadCheck3, null, /* @__PURE__ */ wp.element.createElement(
      MediaUpload3,
      {
        value: id,
        onSelect: (m) => onChange(m.id),
        render: ({ open }) => /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" } }, id ? /* @__PURE__ */ wp.element.createElement("span", { style: { fontSize: 12, wordBreak: "break-all" } }, name || `#${id}`) : null, /* @__PURE__ */ wp.element.createElement(Button4, { variant: "secondary", onClick: open }, id ? __4("Cambia") : __4("Scegli il file")), id ? /* @__PURE__ */ wp.element.createElement(Button4, { variant: "link", isDestructive: true, onClick: () => onChange("") }, __4("Togli")) : null)
      }
    )));
  }
  function TaxonomyField({ field, value, onChange }) {
    const terms = useSelect3((select) => select("core").getEntityRecords("taxonomy", field.taxonomy, { per_page: 100 }), [field.taxonomy]) || [];
    const multi = "multi_select" === field.field_type || "checkbox" === field.field_type;
    if (multi) {
      const current = (Array.isArray(value) ? value : []).map(Number);
      return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, field.label), terms.map((t) => /* @__PURE__ */ wp.element.createElement(
        CheckboxControl2,
        {
          key: t.id,
          label: t.name,
          checked: current.includes(t.id),
          onChange: (on) => onChange(on ? [...current, t.id] : current.filter((x) => x !== t.id)),
          __nextHasNoMarginBottom: true
        }
      )));
    }
    return /* @__PURE__ */ wp.element.createElement(
      SelectControl2,
      {
        label: field.label,
        value: String(value || ""),
        options: [{ value: "", label: "\u2014" }, ...terms.map((t) => ({ value: String(t.id), label: t.name }))],
        onChange: (v) => onChange(v ? parseInt(v, 10) : "")
      }
    );
  }
  function RelationshipField({ field, value, onChange, load }) {
    const ids = (Array.isArray(value) ? value : []).map((v) => parseInt(v, 10)).filter(Boolean);
    const type = (Array.isArray(field.post_type) ? field.post_type[0] : field.post_type) || "post";
    const [search, setSearch] = useState4("");
    const [found, setFound] = useState4([]);
    const [titles, setTitles] = useState4({});
    const postInput = document.getElementById("post_ID");
    const editor = wp.data.select("core/editor");
    const currentId = postInput && parseInt(postInput.value, 10) || editor && editor.getCurrentPostId && editor.getCurrentPostId() || 0;
    const rememberAll = (list) => setTitles((t) => ({ ...t, ...Object.fromEntries(list.map((p) => [p.id, p.title && p.title.rendered ? p.title.rendered : `#${p.id}`])) }));
    useEffect4(() => {
      if (ids.length) {
        (load ? load({ include: ids.join(",") }) : apiFetch3({ path: `/wp/v2/${type}?include=${ids.join(",")}&per_page=100&_fields=id,title&context=edit` })).then(rememberAll).catch(() => {
        });
      }
    }, [ids.join(",")]);
    useEffect4(() => {
      const t = setTimeout(() => {
        (load ? load({ search }) : apiFetch3({ path: `/wp/v2/${type}?search=${encodeURIComponent(search)}&per_page=12&exclude=${currentId}&_fields=id,title&context=edit` })).then((list) => {
          rememberAll(list);
          setFound(list);
        }).catch(() => setFound([]));
      }, 250);
      return () => clearTimeout(t);
    }, [search]);
    const move = (i, dir) => {
      const next = ids.slice();
      [next[i], next[i + dir]] = [next[i + dir], next[i]];
      onChange(next);
    };
    return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, field.label), ids.map((id, i) => /* @__PURE__ */ wp.element.createElement("div", { key: id, style: { display: "flex", alignItems: "center", gap: 4, border: "1px solid #ddd", borderRadius: 4, padding: "2px 8px", marginBottom: 4 } }, /* @__PURE__ */ wp.element.createElement("span", { style: { flex: 1 }, dangerouslySetInnerHTML: { __html: titles[id] || `#${id}` } }), /* @__PURE__ */ wp.element.createElement(Button4, { size: "small", disabled: 0 === i, onClick: () => move(i, -1), label: __4("Su") }, "\u2191"), /* @__PURE__ */ wp.element.createElement(Button4, { size: "small", disabled: i === ids.length - 1, onClick: () => move(i, 1), label: __4("Gi\xF9") }, "\u2193"), /* @__PURE__ */ wp.element.createElement(Button4, { size: "small", isDestructive: true, label: __4("Togli"), onClick: () => onChange(ids.filter((x) => x !== id)) }, "\u2715"))), /* @__PURE__ */ wp.element.createElement(SearchControl3, { value: search, onChange: setSearch, label: __4("Cerca"), __nextHasNoMarginBottom: true }), /* @__PURE__ */ wp.element.createElement("div", { style: { maxHeight: 160, overflow: "auto", marginTop: 4 } }, found.filter((p) => !ids.includes(p.id)).map((p) => /* @__PURE__ */ wp.element.createElement(Button4, { key: p.id, variant: "tertiary", style: { display: "block", width: "100%", textAlign: "left" }, onClick: () => onChange([...ids, p.id]) }, "+ ", /* @__PURE__ */ wp.element.createElement("span", { dangerouslySetInnerHTML: { __html: p.title && p.title.rendered ? p.title.rendered : `#${p.id}` } })))));
  }
  var contentApi = (query) => apiFetch3({ path: "/starter-blocks/v1/content?" + new URLSearchParams(query).toString() });
  function ContentTypeField({ field, value, onChange }) {
    const [types, setTypes] = useState4([]);
    useEffect4(() => {
      contentApi({ what: "types" }).then(setTypes).catch(() => {
      });
    }, []);
    return /* @__PURE__ */ wp.element.createElement(SelectControl2, { label: field.label, value: String(value || ""), options: [{ value: "", label: "\u2014 Scegli \u2014" }, ...types.map((t) => ({ value: t.id, label: t.label }))], onChange });
  }
  function ContentTermsField({ field, value, type, onChange }) {
    const [terms, setTerms] = useState4([]);
    const current = (Array.isArray(value) ? value : []).map(Number);
    useEffect4(() => {
      setTerms([]);
      if (type) {
        contentApi({ what: "terms", type }).then(setTerms).catch(() => {
        });
      }
    }, [type]);
    return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, field.label), terms.map((t) => /* @__PURE__ */ wp.element.createElement(CheckboxControl2, { key: t.id, label: t.label, checked: current.includes(t.id), onChange: (on) => onChange(on ? [...current, t.id] : current.filter((x) => x !== t.id)), __nextHasNoMarginBottom: true })));
  }
  function ContentPostsField({ field, value, type, onChange }) {
    const load = (query) => type ? contentApi({ what: "posts", type, ...query }).then((list) => list.map((p) => ({ id: p.id, title: { rendered: p.label } }))) : Promise.resolve([]);
    return /* @__PURE__ */ wp.element.createElement(RelationshipField, { key: type, field, value, onChange, load });
  }
  function Field({ field, value, values, type, onChange }) {
    const label = field.label;
    const options = toChoices(Array.isArray(field.choices) ? Object.fromEntries(field.choices.map((c) => [c, c])) : field.choices);
    switch (field.type) {
      case "text":
      case "url":
      case "email":
        return /* @__PURE__ */ wp.element.createElement(TextControl4, { label, type: "text" === field.type ? "text" : field.type, value, placeholder: field.placeholder, onChange });
      case "textarea":
        return /* @__PURE__ */ wp.element.createElement(TextareaControl2, { label, rows: parseInt(field.rows, 10) || 4, value, placeholder: field.placeholder, onChange });
      case "number":
        return /* @__PURE__ */ wp.element.createElement(TextControl4, { label, type: "number", value, min: field.min, max: field.max, step: field.step, onChange });
      case "select":
        if (field.multiple) {
          const current = Array.isArray(value) ? value : [];
          return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), options.map((o) => /* @__PURE__ */ wp.element.createElement(CheckboxControl2, { key: o.value, label: o.label, checked: current.includes(o.value), onChange: (on) => onChange(on ? [...current, o.value] : current.filter((x) => x !== o.value)), __nextHasNoMarginBottom: true })));
        }
        return /* @__PURE__ */ wp.element.createElement(SelectControl2, { label, value: String(value), options, onChange });
      case "button_group":
        return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" } }, options.map((o) => /* @__PURE__ */ wp.element.createElement(Button4, { key: o.value, variant: String(value) === String(o.value) ? "primary" : "secondary", onClick: () => onChange(o.value) }, o.label))));
      case "true_false":
        return /* @__PURE__ */ wp.element.createElement("div", { className: "starter-check" }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), /* @__PURE__ */ wp.element.createElement(ToggleControl, { label: /* @__PURE__ */ wp.element.createElement("span", { className: "screen-reader-text" }, label), checked: !!value, onChange, __nextHasNoMarginBottom: true }));
      case "link":
        return /* @__PURE__ */ wp.element.createElement(LinkField, { label, value, onChange });
      case "image":
        return /* @__PURE__ */ wp.element.createElement(ImageField, { label, value, onChange });
      case "file":
        return /* @__PURE__ */ wp.element.createElement(FileField, { label, value, onChange });
      case "gallery":
        return /* @__PURE__ */ wp.element.createElement(GalleryField, { field, label, value, onChange });
      case "starter_icon":
        return /* @__PURE__ */ wp.element.createElement(IconField, { label, value, onChange });
      case "relationship":
        return /* @__PURE__ */ wp.element.createElement(RelationshipField, { field, value, onChange });
      case "content_type":
        return /* @__PURE__ */ wp.element.createElement(ContentTypeField, { field, value, onChange });
      case "content_terms":
        return /* @__PURE__ */ wp.element.createElement(ContentTermsField, { field, value, type, onChange });
      case "content_posts":
        return /* @__PURE__ */ wp.element.createElement(ContentPostsField, { field, value, type, onChange });
      case "geo":
        return /* @__PURE__ */ wp.element.createElement(GeoField, { label, value, address: field.address ? values[field.address] : "", onChange });
      case "taxonomy":
        return /* @__PURE__ */ wp.element.createElement(TaxonomyField, { field, value, onChange });
      case "repeater":
        return /* @__PURE__ */ wp.element.createElement(RepeaterField, { field, rows: value, onChange });
      case "message":
        return /* @__PURE__ */ wp.element.createElement("p", { style: { margin: "0 0 16px", color: "#555" } }, String(field.message || label || "").replace(/<[^>]*>/g, ""));
      default:
        return /* @__PURE__ */ wp.element.createElement(TextControl4, { label, value, onChange });
    }
  }
  var CARD = ["link", "image", "file", "gallery", "relationship", "content_posts"];
  function FieldGrid({ fields, values, onChange, columns = 2, scope }) {
    const all = scope || fields;
    const typeField = all.find((f) => "content_type" === f.type);
    const change = (f, v) => {
      const next = { ...values, [f.name]: v };
      if ("content_type" === f.type) {
        all.filter((x) => ["content_terms", "content_posts"].includes(x.type)).forEach((x) => {
          next[x.name] = [];
        });
      }
      onChange(next);
    };
    return /* @__PURE__ */ wp.element.createElement("div", { className: "starter-fields", style: { display: "grid", gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap: "16px 24px", alignItems: "start" } }, fields.filter((f) => f.name && !SKIP.includes(f.type) || "message" === f.type).map((f, i) => {
      if (!isVisible(f, scope || fields, values)) {
        return null;
      }
      if ("message" === f.type) {
        return /* @__PURE__ */ wp.element.createElement("div", { key: f.key || i, className: "starter-section" }, String(f.message || f.label || "").replace(/<[^>]*>/g, "").trim());
      }
      const wide = WIDE.includes(f.type) || CARD.includes(f.type) || 1 === columns;
      const body = /* @__PURE__ */ wp.element.createElement(Field, { field: f, value: values[f.name], values, type: typeField ? values[typeField.name] : "", onChange: (v) => change(f, v) });
      return /* @__PURE__ */ wp.element.createElement("div", { key: f.key || f.name || i, style: wide ? { gridColumn: "1 / -1" } : void 0 }, CARD.includes(f.type) ? /* @__PURE__ */ wp.element.createElement("div", { className: "starter-card" }, body) : body);
    }));
  }
  function RepeaterField({ field, rows, onChange }) {
    const list = Array.isArray(rows) ? rows : [];
    const sub = field.sub_fields || [];
    const [open, setOpen] = useState4(0);
    const emptyRow = () => readFields(sub, {});
    const titleOf = (row, i) => {
      const text = sub.filter((s) => ["text", "textarea"].includes(s.type) && !/_tag$/.test(s.name)).map((s) => String(row[s.name] || "").trim()).find(Boolean);
      return text ? text.slice(0, 60) : `${field.label} ${i + 1}`;
    };
    const move = (i, dir) => {
      const next = list.slice();
      [next[i], next[i + dir]] = [next[i + dir], next[i]];
      onChange(next);
      setOpen(i + dir);
    };
    return /* @__PURE__ */ wp.element.createElement("div", { style: { margin: "8px 0 16px" } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, field.label), list.map((row, i) => /* @__PURE__ */ wp.element.createElement("div", { key: i, style: { border: "1px solid #ddd", borderRadius: 4, marginBottom: 8 } }, /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", alignItems: "center", gap: 4, padding: "4px 8px", background: i === open ? "#f0f0f1" : "transparent" } }, /* @__PURE__ */ wp.element.createElement(Button4, { variant: "tertiary", onClick: () => setOpen(i === open ? -1 : i), style: { flex: 1, justifyContent: "flex-start", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, i === open ? "\u25BE " : "\u25B8 ", titleOf(row, i)), /* @__PURE__ */ wp.element.createElement(Button4, { size: "small", disabled: 0 === i, onClick: () => move(i, -1), label: __4("Su") }, "\u2191"), /* @__PURE__ */ wp.element.createElement(Button4, { size: "small", disabled: i === list.length - 1, onClick: () => move(i, 1), label: __4("Gi\xF9") }, "\u2193"), /* @__PURE__ */ wp.element.createElement(Button4, { size: "small", isDestructive: true, label: __4("Elimina"), onClick: () => {
      onChange(list.filter((_, n) => n !== i));
      setOpen(Math.max(0, i - 1));
    } }, "\u2715")), i === open && /* @__PURE__ */ wp.element.createElement("div", { style: { padding: "14px 14px 10px" } }, /* @__PURE__ */ wp.element.createElement(FieldGrid, { fields: sub, values: row, onChange: (r) => onChange(list.map((x, n) => n === i ? r : x)) })))), !(parseInt(field.max, 10) && list.length >= parseInt(field.max, 10)) && /* @__PURE__ */ wp.element.createElement(Button4, { variant: "secondary", onClick: () => {
      onChange([...list, emptyRow()]);
      setOpen(list.length);
    } }, "+ ", field.button_label || __4("Aggiungi")));
  }
  function splitTabs(fields) {
    const tabs = [];
    let current = null;
    fields.forEach((f) => {
      if ("tab" === f.type) {
        current = { label: f.label || __4("Contenuto"), fields: [], columns: f.columns };
        tabs.push(current);
        return;
      }
      if (!current) {
        current = { label: __4("Contenuto"), fields: [] };
        tabs.push(current);
      }
      current.fields.push(f);
    });
    return tabs.filter((t) => t.fields.length);
  }
  function EditModal2({ title, fields, initial, onSave, onClose }) {
    const [values, setValues] = useState4(initial);
    const [tab, setTab] = useState4(0);
    const tabs = splitTabs(fields).filter((t) => t.fields.some((f) => f.name && isVisible(f, fields, values)));
    const current = tabs[Math.min(tab, tabs.length - 1)];
    return /* @__PURE__ */ wp.element.createElement(Modal2, { title, onRequestClose: onClose, size: "large", style: { width: 1e3, maxWidth: "96vw" }, shouldCloseOnClickOutside: false }, /* @__PURE__ */ wp.element.createElement("div", { style: { display: "grid", gridTemplateColumns: tabs.length > 1 ? "160px 1fr" : "1fr", gap: 28, minHeight: 360 } }, tabs.length > 1 && /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 4, borderRight: "1px solid #e0e0e0", paddingRight: 16 } }, tabs.map((t, i) => /* @__PURE__ */ wp.element.createElement(Button4, { key: i, variant: current === t ? "primary" : "tertiary", onClick: () => setTab(i), style: { justifyContent: "flex-start" } }, t.label))), /* @__PURE__ */ wp.element.createElement("div", null, current && /* @__PURE__ */ wp.element.createElement(FieldGrid, { fields: current.fields, scope: fields, values, columns: current.columns || 2, onChange: setValues }))), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 24, paddingTop: 16, borderTop: "1px solid #e0e0e0" } }, /* @__PURE__ */ wp.element.createElement(Button4, { variant: "tertiary", onClick: onClose }, __4("Annulla")), /* @__PURE__ */ wp.element.createElement(Button4, { variant: "primary", onClick: () => onSave(values) }, __4("Salva"))));
  }
  function makeEdit(name, def) {
    const fields = def.fields;
    const tabs = splitTabs(fields);
    const hasFields = fields.some((f) => f.name);
    const advanced = tabs.length > 1 && __4("Avanzate") === tabs[tabs.length - 1].label ? tabs[tabs.length - 1] : null;
    return function Edit2({ attributes, setAttributes }) {
      const data = attributes.data && !Array.isArray(attributes.data) ? attributes.data : {};
      const values = readFields(fields, data);
      const wrapRef = useRef2(null);
      const blockProps = useBlockProps2({ ref: wrapRef });
      const [modalOpen, setModalOpen] = useState4(false);
      const [slot, setSlot] = useState4(null);
      useEffect4(() => {
        if (!def.inner || !wrapRef.current) {
          return void 0;
        }
        const find = () => setSlot((old) => {
          const el = wrapRef.current ? wrapRef.current.querySelector("[data-inner-slot]") : null;
          return el === old ? old : el;
        });
        const observer = new window.MutationObserver(find);
        observer.observe(wrapRef.current, { childList: true, subtree: true });
        find();
        return () => observer.disconnect();
      }, []);
      const save = (next) => setAttributes({ data: mergeData(fields, data, next) });
      return /* @__PURE__ */ wp.element.createElement(Fragment2, null, hasFields && /* @__PURE__ */ wp.element.createElement(BlockControls2, null, /* @__PURE__ */ wp.element.createElement(ToolbarGroup2, null, /* @__PURE__ */ wp.element.createElement(ToolbarButton2, { icon: "edit", label: __4("Modifica contenuti"), onClick: () => setModalOpen(true) }))), modalOpen && /* @__PURE__ */ wp.element.createElement(
        EditModal2,
        {
          title: def.title,
          fields,
          initial: values,
          onSave: (next) => {
            save(next);
            setModalOpen(false);
          },
          onClose: () => setModalOpen(false)
        }
      ), /* @__PURE__ */ wp.element.createElement(InspectorControls3, null, hasFields && /* @__PURE__ */ wp.element.createElement(PanelBody2, { title: def.title, initialOpen: true }, /* @__PURE__ */ wp.element.createElement(Button4, { variant: "primary", onClick: () => setModalOpen(true) }, __4("Modifica contenuti"))), advanced && /* @__PURE__ */ wp.element.createElement(PanelBody2, { title: __4("Avanzate"), initialOpen: false }, /* @__PURE__ */ wp.element.createElement(FieldGrid, { fields: advanced.fields, scope: fields, values, columns: 1, onChange: save }))), /* @__PURE__ */ wp.element.createElement("div", { ...blockProps }, /* @__PURE__ */ wp.element.createElement(ServerSideRender2, { block: name, attributes, httpMethod: "POST", urlQueryArgs: { post_id: wp.data.select("core/editor") && wp.data.select("core/editor").getCurrentPostId && wp.data.select("core/editor").getCurrentPostId() || 0 } }), def.inner && slot && createPortal(/* @__PURE__ */ wp.element.createElement(InnerBlocks, { template: def.inner.template }), slot)));
    };
  }

  // src/blocks.jsx
  var { registerBlockType: registerBlockType3 } = wp.blocks;
  var { InnerBlocks: InnerBlocks2 } = wp.blockEditor;
  var DEFS2 = window.starterBlocksDefs || {};
  Object.keys(DEFS2).forEach((name) => {
    registerBlockType3(name, {
      edit: makeEdit(name, DEFS2[name]),
      save: DEFS2[name].inner ? () => /* @__PURE__ */ wp.element.createElement(InnerBlocks2.Content, null) : () => null
      // Blocchi dinamici: li disegna il PHP (con i blocchi interni, se ci sono).
    });
  });

  // src/button-icon.jsx
  var __5 = (text) => wp.i18n.__(text, "starter-blocks");
  var { addFilter } = wp.hooks;
  var { createHigherOrderComponent } = wp.compose;
  var { InspectorControls: InspectorControls4 } = wp.blockEditor;
  var { PanelBody: PanelBody3 } = wp.components;
  var { Fragment: Fragment3 } = wp.element;
  addFilter("blocks.registerBlockType", "starter/button-icon-attr", (settings, name) => {
    if ("core/button" !== name) {
      return settings;
    }
    return { ...settings, attributes: { ...settings.attributes, starterIcon: { type: "string", default: "" } } };
  });
  var withIconPanel = createHigherOrderComponent((BlockEdit) => (props) => {
    if ("core/button" !== props.name) {
      return /* @__PURE__ */ wp.element.createElement(BlockEdit, { ...props });
    }
    const { attributes, setAttributes } = props;
    return /* @__PURE__ */ wp.element.createElement(Fragment3, null, /* @__PURE__ */ wp.element.createElement(BlockEdit, { ...props }), /* @__PURE__ */ wp.element.createElement(InspectorControls4, null, /* @__PURE__ */ wp.element.createElement(PanelBody3, { title: __5("Icona nel pulsante"), initialOpen: !!attributes.starterIcon }, /* @__PURE__ */ wp.element.createElement(IconField, { label: __5("Icona a destra del testo"), allowNone: true, emptyLabel: __5("Nessuna icona"), value: attributes.starterIcon || "", onChange: (v) => setAttributes({ starterIcon: v }) }), /* @__PURE__ */ wp.element.createElement("p", { style: { fontSize: 12, margin: "8px 0 0", opacity: 0.7 } }, __5("L'icona compare sul sito, a destra del testo.")))));
  }, "withStarterButtonIcon");
  addFilter("editor.BlockEdit", "starter/button-icon-panel", withIconPanel);
  var withIconPreview = createHigherOrderComponent((BlockListBlock) => (props) => {
    useIconLibrary();
    if ("core/button" !== props.name || !props.attributes || !props.attributes.starterIcon) {
      return /* @__PURE__ */ wp.element.createElement(BlockListBlock, { ...props });
    }
    const uri = iconDataUri(props.attributes.starterIcon);
    if (!uri) {
      return /* @__PURE__ */ wp.element.createElement(BlockListBlock, { ...props });
    }
    return /* @__PURE__ */ wp.element.createElement(
      BlockListBlock,
      {
        ...props,
        className: (props.className ? props.className + " " : "") + "has-starter-icon-edit",
        wrapperProps: { ...props.wrapperProps || {}, style: { ...(props.wrapperProps || {}).style || {}, "--starter-icon": uri } }
      }
    );
  }, "withStarterButtonIconPreview");
  addFilter("editor.BlockListBlock", "starter/button-icon-preview", withIconPreview);
})();
