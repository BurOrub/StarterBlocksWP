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

  // src/geo.jsx
  var __2 = (text) => wp.i18n.__(text, "starter-blocks");
  var { useState: useState2, useEffect: useEffect2, useRef } = wp.element;
  var { TextControl: TextControl2, Button: Button2 } = wp.components;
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
    const [busy, setBusy] = useState2(false);
    const [found, setFound] = useState2([]);
    const [notice, setNotice] = useState2("");
    change.current = onChange;
    const save = ({ lat, lng }) => change.current(`${lat.toFixed(6)},${lng.toFixed(6)}`);
    useEffect2(() => {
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
              "CooperativeGesturesHandler.WindowsHelpText": __2("Usa Ctrl + rotellina per ingrandire la mappa"),
              "CooperativeGesturesHandler.MacHelpText": __2("Usa \u2318 + rotellina per ingrandire la mappa"),
              "CooperativeGesturesHandler.MobileHelpText": __2("Usa due dita per spostare la mappa")
            }
          });
          map.current.addControl(new window.maplibregl.NavigationControl({ showCompass: false }), "top-right");
          marker.current = new window.maplibregl.Marker({ draggable: true, color: "#d63638" });
          marker.current.on("dragend", () => save(marker.current.getLngLat()));
          map.current.on("click", (e) => save(e.lngLat));
          if (start) {
            marker.current.setLngLat(start).addTo(map.current);
          }
        }).catch(() => setNotice(__2("La mappa non si carica: scrivi le coordinate a mano.")));
      }
      return () => {
        gone = true;
        if (map.current) {
          map.current.remove();
          map.current = null;
        }
      };
    }, []);
    useEffect2(() => {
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
          setNotice(__2("Indirizzo non trovato: clicca sulla mappa per mettere il segnaposto."));
          return;
        }
        save(list[0]);
        setFound(list.length > 1 ? list : []);
      }).catch((e) => setNotice(e.message || __2("Ricerca non riuscita: clicca sulla mappa per mettere il segnaposto."))).finally(() => setBusy(false));
    };
    return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", margin: "4px 0 8px" } }, config && /* @__PURE__ */ wp.element.createElement(Button2, { variant: "secondary", isBusy: busy, disabled: busy || String(address || "").trim().length < 4, onClick: search }, __2("Trova sulla mappa")), /* @__PURE__ */ wp.element.createElement("div", { style: { flex: "0 1 240px" } }, /* @__PURE__ */ wp.element.createElement(TextControl2, { "aria-label": __2("Latitudine, longitudine"), placeholder: "45.478748,9.194927", value: value || "", onChange, __nextHasNoMarginBottom: true })), value && /* @__PURE__ */ wp.element.createElement(Button2, { variant: "tertiary", isDestructive: true, onClick: () => {
      setFound([]);
      onChange("");
    } }, __2("Togli dalla mappa"))), notice && /* @__PURE__ */ wp.element.createElement("p", { role: "status", style: { margin: "0 0 8px" } }, notice), found.length > 0 && /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 8 } }, found.map((f) => /* @__PURE__ */ wp.element.createElement(Button2, { key: f.label, size: "small", variant: value === `${f.lat.toFixed(6)},${f.lng.toFixed(6)}` ? "primary" : "tertiary", onClick: () => save(f) }, f.label))), config && /* @__PURE__ */ wp.element.createElement("div", { ref: box, style: { height: 320, borderRadius: 4, overflow: "hidden", background: "#eee" } }));
  }

  // src/engine.jsx
  var __3 = (text) => wp.i18n.__(text, "starter-blocks");
  var { registerBlockType } = wp.blocks;
  var { InspectorControls: InspectorControls2, BlockControls, InnerBlocks, useBlockProps, MediaUpload: MediaUpload2, MediaUploadCheck: MediaUploadCheck2 } = wp.blockEditor;
  var { PanelBody, TextControl: TextControl3, TextareaControl, SelectControl, ToggleControl, CheckboxControl: CheckboxControl2, Button: Button3, SearchControl: SearchControl2, Modal, ToolbarGroup, ToolbarButton } = wp.components;
  var { useState: useState3, useEffect: useEffect3, useRef: useRef2, Fragment, createPortal } = wp.element;
  var { useSelect: useSelect2 } = wp.data;
  var apiFetch3 = wp.apiFetch;
  var ServerSideRender = wp.serverSideRender;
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
    const media = useSelect2((select) => ids.length ? select("core").getEntityRecords("postType", "attachment", { include: ids, per_page: 100 }) : [], [ids.join(",")]) || [];
    const thumbOf = (id) => {
      const m = media.find((x) => x.id === id);
      return m && m.media_details && m.media_details.sizes && m.media_details.sizes.thumbnail ? m.media_details.sizes.thumbnail.source_url : m && m.source_url;
    };
    const move = (i, dir) => {
      const next = ids.slice();
      [next[i], next[i + dir]] = [next[i + dir], next[i]];
      onChange(next);
    };
    return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 8 } }, ids.map((id, i) => /* @__PURE__ */ wp.element.createElement("div", { key: id + "-" + i, style: { width: 84, textAlign: "center" } }, thumbOf(id) ? /* @__PURE__ */ wp.element.createElement("img", { src: thumbOf(id), alt: "", style: { width: 84, height: 64, objectFit: "cover", borderRadius: 4, display: "block" } }) : /* @__PURE__ */ wp.element.createElement("div", { style: { width: 84, height: 64, background: "#eee", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 } }, media.find((x) => x.id === id) ? "video" : ""), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", justifyContent: "center" } }, /* @__PURE__ */ wp.element.createElement(Button3, { size: "small", disabled: 0 === i, onClick: () => move(i, -1), label: __3("Sposta prima") }, "\u2190"), /* @__PURE__ */ wp.element.createElement(Button3, { size: "small", isDestructive: true, onClick: () => onChange(ids.filter((_, n) => n !== i)), label: __3("Togli") }, "\u2715"), /* @__PURE__ */ wp.element.createElement(Button3, { size: "small", disabled: i === ids.length - 1, onClick: () => move(i, 1), label: __3("Sposta dopo") }, "\u2192"))))), /* @__PURE__ */ wp.element.createElement(MediaUploadCheck2, null, /* @__PURE__ */ wp.element.createElement(
      MediaUpload2,
      {
        allowedTypes: VIDEO_GALLERIES.includes(field.name) ? ["image", "video"] : ["image"],
        multiple: "add",
        gallery: !VIDEO_GALLERIES.includes(field.name),
        value: ids,
        onSelect: (items) => onChange(items.map((m) => m.id)),
        render: ({ open }) => /* @__PURE__ */ wp.element.createElement(Button3, { variant: "secondary", onClick: open }, ids.length ? __3("Modifica la selezione") : __3("Scegli le foto"))
      }
    )));
  }
  function FileField({ value, onChange, label }) {
    const id = parseInt(value, 10) || 0;
    const media = useSelect2((select) => id ? select("core").getMedia(id) : null, [id]);
    const name = media && (media.source_url || "").split("/").pop();
    return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), /* @__PURE__ */ wp.element.createElement(MediaUploadCheck2, null, /* @__PURE__ */ wp.element.createElement(
      MediaUpload2,
      {
        value: id,
        onSelect: (m) => onChange(m.id),
        render: ({ open }) => /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" } }, id ? /* @__PURE__ */ wp.element.createElement("span", { style: { fontSize: 12, wordBreak: "break-all" } }, name || `#${id}`) : null, /* @__PURE__ */ wp.element.createElement(Button3, { variant: "secondary", onClick: open }, id ? __3("Cambia") : __3("Scegli il file")), id ? /* @__PURE__ */ wp.element.createElement(Button3, { variant: "link", isDestructive: true, onClick: () => onChange("") }, __3("Togli")) : null)
      }
    )));
  }
  function TaxonomyField({ field, value, onChange }) {
    const terms = useSelect2((select) => select("core").getEntityRecords("taxonomy", field.taxonomy, { per_page: 100 }), [field.taxonomy]) || [];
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
      SelectControl,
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
    const [search, setSearch] = useState3("");
    const [found, setFound] = useState3([]);
    const [titles, setTitles] = useState3({});
    const postInput = document.getElementById("post_ID");
    const editor = wp.data.select("core/editor");
    const currentId = postInput && parseInt(postInput.value, 10) || editor && editor.getCurrentPostId && editor.getCurrentPostId() || 0;
    const rememberAll = (list) => setTitles((t) => ({ ...t, ...Object.fromEntries(list.map((p) => [p.id, p.title && p.title.rendered ? p.title.rendered : `#${p.id}`])) }));
    useEffect3(() => {
      if (ids.length) {
        (load ? load({ include: ids.join(",") }) : apiFetch3({ path: `/wp/v2/${type}?include=${ids.join(",")}&per_page=100&_fields=id,title&context=edit` })).then(rememberAll).catch(() => {
        });
      }
    }, [ids.join(",")]);
    useEffect3(() => {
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
    return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, field.label), ids.map((id, i) => /* @__PURE__ */ wp.element.createElement("div", { key: id, style: { display: "flex", alignItems: "center", gap: 4, border: "1px solid #ddd", borderRadius: 4, padding: "2px 8px", marginBottom: 4 } }, /* @__PURE__ */ wp.element.createElement("span", { style: { flex: 1 }, dangerouslySetInnerHTML: { __html: titles[id] || `#${id}` } }), /* @__PURE__ */ wp.element.createElement(Button3, { size: "small", disabled: 0 === i, onClick: () => move(i, -1), label: __3("Su") }, "\u2191"), /* @__PURE__ */ wp.element.createElement(Button3, { size: "small", disabled: i === ids.length - 1, onClick: () => move(i, 1), label: __3("Gi\xF9") }, "\u2193"), /* @__PURE__ */ wp.element.createElement(Button3, { size: "small", isDestructive: true, label: __3("Togli"), onClick: () => onChange(ids.filter((x) => x !== id)) }, "\u2715"))), /* @__PURE__ */ wp.element.createElement(SearchControl2, { value: search, onChange: setSearch, label: __3("Cerca"), __nextHasNoMarginBottom: true }), /* @__PURE__ */ wp.element.createElement("div", { style: { maxHeight: 160, overflow: "auto", marginTop: 4 } }, found.filter((p) => !ids.includes(p.id)).map((p) => /* @__PURE__ */ wp.element.createElement(Button3, { key: p.id, variant: "tertiary", style: { display: "block", width: "100%", textAlign: "left" }, onClick: () => onChange([...ids, p.id]) }, "+ ", /* @__PURE__ */ wp.element.createElement("span", { dangerouslySetInnerHTML: { __html: p.title && p.title.rendered ? p.title.rendered : `#${p.id}` } })))));
  }
  var contentApi = (query) => apiFetch3({ path: "/starter-blocks/v1/content?" + new URLSearchParams(query).toString() });
  function ContentTypeField({ field, value, onChange }) {
    const [types, setTypes] = useState3([]);
    useEffect3(() => {
      contentApi({ what: "types" }).then(setTypes).catch(() => {
      });
    }, []);
    return /* @__PURE__ */ wp.element.createElement(SelectControl, { label: field.label, value: String(value || ""), options: [{ value: "", label: "\u2014 Scegli \u2014" }, ...types.map((t) => ({ value: t.id, label: t.label }))], onChange });
  }
  function ContentTermsField({ field, value, type, onChange }) {
    const [terms, setTerms] = useState3([]);
    const current = (Array.isArray(value) ? value : []).map(Number);
    useEffect3(() => {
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
        return /* @__PURE__ */ wp.element.createElement(TextControl3, { label, type: "text" === field.type ? "text" : field.type, value, placeholder: field.placeholder, onChange });
      case "textarea":
        return /* @__PURE__ */ wp.element.createElement(TextareaControl, { label, rows: parseInt(field.rows, 10) || 4, value, placeholder: field.placeholder, onChange });
      case "number":
        return /* @__PURE__ */ wp.element.createElement(TextControl3, { label, type: "number", value, min: field.min, max: field.max, step: field.step, onChange });
      case "select":
        if (field.multiple) {
          const current = Array.isArray(value) ? value : [];
          return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), options.map((o) => /* @__PURE__ */ wp.element.createElement(CheckboxControl2, { key: o.value, label: o.label, checked: current.includes(o.value), onChange: (on) => onChange(on ? [...current, o.value] : current.filter((x) => x !== o.value)), __nextHasNoMarginBottom: true })));
        }
        return /* @__PURE__ */ wp.element.createElement(SelectControl, { label, value: String(value), options, onChange });
      case "button_group":
        return /* @__PURE__ */ wp.element.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, label), /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" } }, options.map((o) => /* @__PURE__ */ wp.element.createElement(Button3, { key: o.value, variant: String(value) === String(o.value) ? "primary" : "secondary", onClick: () => onChange(o.value) }, o.label))));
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
        return /* @__PURE__ */ wp.element.createElement(TextControl3, { label, value, onChange });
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
    const [open, setOpen] = useState3(0);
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
    return /* @__PURE__ */ wp.element.createElement("div", { style: { margin: "8px 0 16px" } }, /* @__PURE__ */ wp.element.createElement("span", { className: "starter-fields__label" }, field.label), list.map((row, i) => /* @__PURE__ */ wp.element.createElement("div", { key: i, style: { border: "1px solid #ddd", borderRadius: 4, marginBottom: 8 } }, /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", alignItems: "center", gap: 4, padding: "4px 8px", background: i === open ? "#f0f0f1" : "transparent" } }, /* @__PURE__ */ wp.element.createElement(Button3, { variant: "tertiary", onClick: () => setOpen(i === open ? -1 : i), style: { flex: 1, justifyContent: "flex-start", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, i === open ? "\u25BE " : "\u25B8 ", titleOf(row, i)), /* @__PURE__ */ wp.element.createElement(Button3, { size: "small", disabled: 0 === i, onClick: () => move(i, -1), label: __3("Su") }, "\u2191"), /* @__PURE__ */ wp.element.createElement(Button3, { size: "small", disabled: i === list.length - 1, onClick: () => move(i, 1), label: __3("Gi\xF9") }, "\u2193"), /* @__PURE__ */ wp.element.createElement(Button3, { size: "small", isDestructive: true, label: __3("Elimina"), onClick: () => {
      onChange(list.filter((_, n) => n !== i));
      setOpen(Math.max(0, i - 1));
    } }, "\u2715")), i === open && /* @__PURE__ */ wp.element.createElement("div", { style: { padding: "14px 14px 10px" } }, /* @__PURE__ */ wp.element.createElement(FieldGrid, { fields: sub, values: row, onChange: (r) => onChange(list.map((x, n) => n === i ? r : x)) })))), !(parseInt(field.max, 10) && list.length >= parseInt(field.max, 10)) && /* @__PURE__ */ wp.element.createElement(Button3, { variant: "secondary", onClick: () => {
      onChange([...list, emptyRow()]);
      setOpen(list.length);
    } }, "+ ", field.button_label || __3("Aggiungi")));
  }
  function splitTabs(fields) {
    const tabs = [];
    let current = null;
    fields.forEach((f) => {
      if ("tab" === f.type) {
        current = { label: f.label || __3("Contenuto"), fields: [], columns: f.columns };
        tabs.push(current);
        return;
      }
      if (!current) {
        current = { label: __3("Contenuto"), fields: [] };
        tabs.push(current);
      }
      current.fields.push(f);
    });
    return tabs.filter((t) => t.fields.length);
  }
  function InlineFields({ fields, initial, onChange }) {
    const [values, setValues] = useState3(initial);
    const tabs = splitTabs(fields);
    const [tab, setTab] = useState3(0);
    const current = tabs[Math.min(tab, tabs.length - 1)];
    const change = (next) => {
      setValues(next);
      onChange(next);
    };
    return /* @__PURE__ */ wp.element.createElement("div", null, tabs.length > 1 && /* @__PURE__ */ wp.element.createElement("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", borderBottom: "1px solid #e0e0e0", marginBottom: 16, paddingBottom: 8 } }, tabs.map((t, i) => /* @__PURE__ */ wp.element.createElement(Button3, { key: i, variant: current === t ? "primary" : "tertiary", onClick: () => setTab(i) }, t.label))), current && /* @__PURE__ */ wp.element.createElement(FieldGrid, { fields: current.fields, scope: fields, values, onChange: change }));
  }

  // src/meta.jsx
  var { render } = wp.element;
  var root = document.getElementById("starter-meta-root");
  var def = window.starterMeta;
  if (root && def) {
    const input = document.getElementById("starter-meta-json");
    let flat = {};
    try {
      flat = JSON.parse(input.value || "{}") || {};
    } catch (e) {
      flat = {};
    }
    render(
      /* @__PURE__ */ wp.element.createElement(
        InlineFields,
        {
          fields: def.fields,
          initial: readFields(def.fields, flat),
          onChange: (values) => {
            input.value = JSON.stringify(mergeData(def.fields, flat, values));
          }
        }
      ),
      root
    );
  }
})();
