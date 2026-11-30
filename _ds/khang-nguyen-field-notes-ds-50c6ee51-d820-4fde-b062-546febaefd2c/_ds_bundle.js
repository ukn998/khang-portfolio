/* @ds-bundle: {"format":4,"namespace":"KhangNguyenFieldNotesDS_50c6ee","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tabs","sourcePath":"components/core/Tabs.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"BarChart","sourcePath":"components/dataviz/BarChart.jsx"},{"name":"DonutChart","sourcePath":"components/dataviz/DonutChart.jsx"},{"name":"LineChart","sourcePath":"components/dataviz/LineChart.jsx"},{"name":"Meter","sourcePath":"components/dataviz/Meter.jsx"},{"name":"StatCard","sourcePath":"components/dataviz/StatCard.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Marquee","sourcePath":"components/navigation/Marquee.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"NoteList","sourcePath":"components/paper/NoteList.jsx"},{"name":"PaperCard","sourcePath":"components/paper/PaperCard.jsx"},{"name":"Photo","sourcePath":"components/paper/Photo.jsx"},{"name":"StickyNote","sourcePath":"components/paper/StickyNote.jsx"},{"name":"Tape","sourcePath":"components/paper/Tape.jsx"},{"name":"Ticket","sourcePath":"components/paper/Ticket.jsx"},{"name":"ScoreBadge","sourcePath":"components/stickers/ScoreBadge.jsx"},{"name":"Sticker","sourcePath":"components/stickers/Sticker.jsx"}],"sourceHashes":{"components/core/Button.jsx":"73049ef140b6","components/core/Icon.jsx":"54859cca9cd6","components/core/IconButton.jsx":"45982ec92a17","components/core/Tabs.jsx":"1ff449c0110f","components/core/Tag.jsx":"6d55129aaea3","components/dataviz/BarChart.jsx":"65835ad0a9a6","components/dataviz/DonutChart.jsx":"598c7174fc2a","components/dataviz/LineChart.jsx":"c81cba935fe9","components/dataviz/Meter.jsx":"6a4e9ca7a890","components/dataviz/StatCard.jsx":"7036dbce8445","components/feedback/Dialog.jsx":"ddc9ebb36b3d","components/feedback/Toast.jsx":"3af24d2f2051","components/feedback/Tooltip.jsx":"af69f95c3821","components/forms/Checkbox.jsx":"c1e24566c3fc","components/forms/Input.jsx":"97d031aca616","components/forms/Select.jsx":"cbba42859c49","components/forms/Switch.jsx":"483fd782fdd5","components/navigation/Marquee.jsx":"44592af6f004","components/navigation/NavBar.jsx":"f6b2eeb169e1","components/paper/NoteList.jsx":"f26d3bae72a4","components/paper/PaperCard.jsx":"74bc5a5c5561","components/paper/Photo.jsx":"969b06208faa","components/paper/StickyNote.jsx":"961a0920fb32","components/paper/Tape.jsx":"3c6ca79270f2","components/paper/Ticket.jsx":"0206e36a80fd","components/stickers/ScoreBadge.jsx":"8b0c31957b0f","components/stickers/Sticker.jsx":"d1bdf0809d28","ui_kits/portfolio/About.jsx":"d3a312a4fad1","ui_kits/portfolio/CaseStudy.jsx":"866a81b7473e","ui_kits/portfolio/Contact.jsx":"77cfc2dbf845","ui_kits/portfolio/Footer.jsx":"0b58c075acdf","ui_kits/portfolio/Home.jsx":"307864e870db","ui_kits/portfolio/data.js":"87b25adbe503"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.KhangNguyenFieldNotesDS_50c6ee = window.KhangNguyenFieldNotesDS_50c6ee || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Icon({
  name,
  weight = 'regular',
  size = 20,
  color = 'currentColor',
  style,
  ...rest
}) {
  const cls = weight === 'regular' ? 'ph ph-' + name : 'ph-' + weight + ' ph-' + name;
  return /*#__PURE__*/React.createElement("i", _extends({
    className: cls,
    "aria-hidden": "true",
    style: {
      fontSize: size,
      color,
      lineHeight: 1,
      display: 'inline-block',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    p: '7px 12px',
    fs: 11
  },
  md: {
    p: '11px 18px',
    fs: 12
  },
  lg: {
    p: '15px 26px',
    fs: 14
  }
};
const STICKER = {
  tomato: ['--tomato-500', '--tomato-700'],
  cobalt: ['--cobalt-500', '--cobalt-700'],
  mustard: ['--mustard-500', '--mustard-700'],
  pink: ['--pink-400', '--pink-600'],
  sage: ['--sage-500', '--sage-700']
};
function Button({
  variant = 'primary',
  size = 'md',
  color = 'tomato',
  icon,
  iconRight,
  disabled,
  children,
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const [p, setP] = React.useState(false);
  const s = SIZES[size] || SIZES.md;
  const base = {
    fontFamily: 'var(--font-mono)',
    fontWeight: 700,
    fontSize: s.fs,
    letterSpacing: '.08em',
    textTransform: 'uppercase',
    padding: s.p,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: '1.5px solid var(--ink-900)',
    borderRadius: 'var(--radius-xs)',
    transition: 'transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out), background var(--dur-fast)',
    opacity: disabled ? 0.45 : 1,
    lineHeight: 1
  };
  let v;
  if (variant === 'primary') v = {
    background: h && !disabled ? 'var(--ink-700)' : 'var(--ink-900)',
    color: 'var(--paper-50)',
    boxShadow: h && !disabled ? '3px 3px 0 var(--tomato-500)' : 'none'
  };else if (variant === 'secondary') v = {
    background: h && !disabled ? 'var(--paper-200)' : 'transparent',
    color: 'var(--ink-900)',
    boxShadow: h && !disabled ? 'var(--shadow-hard)' : 'none'
  };else if (variant === 'sticker') {
    const c = STICKER[color] || STICKER.tomato;
    v = {
      background: 'var(' + c[0] + ')',
      color: 'var(--ink-900)',
      borderColor: 'var(' + c[1] + ')',
      borderWidth: 2,
      borderRadius: 'var(--radius-sm)',
      boxShadow: h && !disabled ? '3px 3px 0 var(' + c[1] + ')' : 'var(--shadow-sticker)'
    };
  } else v = {
    background: 'transparent',
    border: 0,
    padding: '4px 0',
    color: 'var(--ink-900)',
    textDecoration: 'underline',
    textDecorationThickness: 1.5,
    textUnderlineOffset: 4,
    boxShadow: 'none'
  };
  const lift = h && !disabled && variant !== 'link' ? 'translate(-1px,-1px)' : 'none';
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => {
      setH(false);
      setP(false);
    },
    onMouseDown: () => setP(true),
    onMouseUp: () => setP(false),
    style: {
      ...base,
      ...v,
      transform: p && !disabled ? 'translate(1px,1px)' : lift,
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    weight: "bold",
    size: s.fs + 3
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    weight: "bold",
    size: s.fs + 3,
    style: {
      transform: h && !disabled ? 'translateX(3px)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-paper)'
    }
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  icon,
  label,
  size = 36,
  variant = 'ghost',
  style,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const ink = variant === 'ink';
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      width: size,
      height: size,
      display: 'inline-grid',
      placeItems: 'center',
      cursor: 'pointer',
      borderRadius: '50%',
      border: variant === 'ghost' ? '1.5px solid transparent' : '1.5px solid var(--ink-900)',
      background: ink ? 'var(--ink-900)' : h ? 'var(--paper-200)' : 'transparent',
      color: ink ? 'var(--paper-50)' : 'var(--ink-900)',
      transform: h ? 'rotate(-8deg)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-paper), background var(--dur-fast)',
      padding: 0,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: Math.round(size * 0.5)
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tabs.jsx
try { (() => {
const C = ['var(--mustard-400)', 'var(--sky-400)', 'var(--pink-400)', 'var(--sage-400)', 'var(--peach-400)', 'var(--tomato-400)'];
function Tabs({
  tabs = [],
  value,
  onChange,
  style
}) {
  const [inner, setInner] = React.useState(tabs[0] && (tabs[0].id ?? tabs[0]));
  const cur = value ?? inner;
  const pick = id => {
    setInner(id);
    onChange && onChange(id);
  };
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: 4,
      alignItems: 'flex-end',
      borderBottom: '1.5px solid var(--ink-900)',
      ...style
    }
  }, tabs.map((t, i) => {
    const id = t.id ?? t;
    const label = t.label ?? t;
    const on = id === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: id,
      role: "tab",
      "aria-selected": on,
      onClick: () => pick(id),
      style: {
        fontFamily: 'var(--font-mono)',
        fontWeight: 700,
        fontSize: 12,
        letterSpacing: '.08em',
        textTransform: 'uppercase',
        padding: on ? '10px 16px 9px' : '7px 14px 6px',
        background: on ? t.color || C[i % C.length] : 'var(--paper-200)',
        color: 'var(--ink-900)',
        border: '1.5px solid var(--ink-900)',
        borderBottom: on ? '1.5px solid ' + (t.color || C[i % C.length]) : '1.5px solid var(--ink-900)',
        marginBottom: -1.5,
        borderRadius: '6px 6px 0 0',
        cursor: 'pointer',
        transition: 'padding var(--dur-fast) var(--ease-out)'
      }
    }, label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const T = {
  ink: ['var(--ink-900)', 'var(--paper-50)', 'var(--ink-900)'],
  paper: ['var(--paper-50)', 'var(--ink-900)', 'var(--ink-900)'],
  tomato: ['var(--tomato-200)', 'var(--tomato-700)', 'var(--tomato-500)'],
  cobalt: ['var(--cobalt-200)', 'var(--cobalt-700)', 'var(--cobalt-500)'],
  mustard: ['var(--mustard-200)', 'var(--mustard-700)', 'var(--mustard-500)'],
  pink: ['var(--pink-200)', 'var(--pink-600)', 'var(--pink-400)'],
  sage: ['var(--sage-200)', 'var(--sage-700)', 'var(--sage-500)']
};
function Tag({
  color = 'paper',
  tilt = 0,
  children,
  style,
  ...rest
}) {
  const [bg, fg, bd] = T[color] || T.paper;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 10.5,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      padding: '4px 7px 3px',
      background: bg,
      color: fg,
      border: '1.5px solid ' + bd,
      borderRadius: 'var(--radius-xs)',
      transform: tilt ? 'rotate(' + tilt + 'deg)' : undefined,
      whiteSpace: 'nowrap',
      lineHeight: 1.1,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/dataviz/BarChart.jsx
try { (() => {
function useRough() {
  const id = 'kn-rough-' + React.useId().replace(/[^a-z0-9]/gi, '');
  const def = /*#__PURE__*/React.createElement("filter", {
    id: id
  }, /*#__PURE__*/React.createElement("feTurbulence", {
    type: "fractalNoise",
    baseFrequency: "0.035",
    numOctaves: "2",
    seed: "3"
  }), /*#__PURE__*/React.createElement("feDisplacementMap", {
    in: "SourceGraphic",
    scale: "2.6"
  }));
  return [id, def];
}
const P = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)', 'var(--chart-6)'];
function BarChart({
  data = [],
  width = 520,
  height = 260,
  max,
  unit = '',
  highlight,
  note,
  hatch = false,
  style
}) {
  const [rid, rdef] = useRough();
  const pid = rid + 'h';
  const m = max ?? Math.max(...data.map(d => d.value)) * 1.15;
  const padL = 8,
    padB = 34,
    padT = 26,
    iw = width - padL * 2,
    ih = height - padB - padT;
  const bw = iw / data.length;
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: '0 0 ' + width + ' ' + height,
    width: "100%",
    style: {
      maxWidth: width,
      display: 'block',
      overflow: 'visible',
      ...style
    }
  }, /*#__PURE__*/React.createElement("defs", null, rdef, /*#__PURE__*/React.createElement("pattern", {
    id: pid,
    width: "6",
    height: "6",
    patternUnits: "userSpaceOnUse",
    patternTransform: "rotate(45)"
  }, /*#__PURE__*/React.createElement("rect", {
    width: "2.2",
    height: "6",
    fill: "var(--ink-900)",
    opacity: ".35"
  }))), /*#__PURE__*/React.createElement("line", {
    x1: 0,
    x2: width,
    y1: padT + ih,
    y2: padT + ih,
    stroke: "var(--ink-900)",
    strokeWidth: "2",
    filter: 'url(#' + rid + ')'
  }), data.map((d, i) => {
    const h = d.value / m * ih;
    const x = padL + i * bw + bw * 0.16;
    const w = bw * 0.68;
    const y = padT + ih - h;
    const hi = highlight === undefined || highlight === i;
    const fill = d.color || P[i % P.length];
    return /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("rect", {
      x: x,
      y: y,
      width: w,
      height: h,
      fill: hi ? fill : 'var(--paper-300)',
      stroke: "var(--ink-900)",
      strokeWidth: "1.8",
      filter: 'url(#' + rid + ')'
    }), hatch && /*#__PURE__*/React.createElement("rect", {
      x: x,
      y: y,
      width: w,
      height: h,
      fill: 'url(#' + pid + ')'
    }), /*#__PURE__*/React.createElement("text", {
      x: x + w / 2,
      y: y - 8,
      textAnchor: "middle",
      style: {
        fontFamily: 'var(--font-hand)',
        fontSize: 18,
        fill: 'var(--ink-900)'
      }
    }, d.value, unit), /*#__PURE__*/React.createElement("text", {
      x: x + w / 2,
      y: padT + ih + 20,
      textAnchor: "middle",
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: '.06em',
        textTransform: 'uppercase',
        fill: 'var(--ink-700)'
      }
    }, d.label));
  }), note && highlight !== undefined && data[highlight] && (() => {
    const x = padL + highlight * bw + bw * 0.84 + 6;
    const y = padT + ih - data[highlight].value / m * ih + 10;
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: 'M' + (x + 46) + ' ' + (y - 4) + ' q -24 -8 -40 6',
      fill: "none",
      stroke: "var(--tomato-700)",
      strokeWidth: "2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M' + (x + 6) + ' ' + (y + 2) + ' l 8 -1 M' + (x + 6) + ' ' + (y + 2) + ' l 3 -8',
      stroke: "var(--tomato-700)",
      strokeWidth: "2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("text", {
      x: x + 50,
      y: y,
      style: {
        fontFamily: 'var(--font-hand)',
        fontSize: 20,
        fill: 'var(--tomato-700)'
      }
    }, note));
  })());
}
Object.assign(__ds_scope, { BarChart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dataviz/BarChart.jsx", error: String((e && e.message) || e) }); }

// components/dataviz/DonutChart.jsx
try { (() => {
function useRough() {
  const id = 'kn-rough-' + React.useId().replace(/[^a-z0-9]/gi, '');
  const def = /*#__PURE__*/React.createElement("filter", {
    id: id
  }, /*#__PURE__*/React.createElement("feTurbulence", {
    type: "fractalNoise",
    baseFrequency: "0.035",
    numOctaves: "2",
    seed: "3"
  }), /*#__PURE__*/React.createElement("feDisplacementMap", {
    in: "SourceGraphic",
    scale: "2.6"
  }));
  return [id, def];
}
const P = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)', 'var(--chart-6)'];
function DonutChart({
  data = [],
  size = 200,
  thickness = 38,
  center,
  centerLabel,
  legend = true,
  style
}) {
  const [rid, rdef] = useRough();
  const total = data.reduce((a, d) => a + d.value, 0) || 1;
  const r = size / 2 - 6,
    ri = r - thickness,
    cx = size / 2,
    cy = size / 2;
  let a0 = -Math.PI / 2;
  const arc = (a1, a2) => {
    const lg = a2 - a1 > Math.PI ? 1 : 0;
    const p = (rr, a) => (cx + rr * Math.cos(a)).toFixed(2) + ' ' + (cy + rr * Math.sin(a)).toFixed(2);
    return 'M' + p(r, a1) + ' A' + r + ' ' + r + ' 0 ' + lg + ' 1 ' + p(r, a2) + ' L' + p(ri, a2) + ' A' + ri + ' ' + ri + ' 0 ' + lg + ' 0 ' + p(ri, a1) + ' Z';
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      flexWrap: 'wrap',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: size,
      height: size,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: '0 0 ' + size + ' ' + size,
    width: size,
    height: size
  }, /*#__PURE__*/React.createElement("defs", null, rdef), data.map((d, i) => {
    const a1 = a0,
      a2 = a0 + d.value / total * Math.PI * 2;
    a0 = a2;
    return /*#__PURE__*/React.createElement("path", {
      key: i,
      d: arc(a1, a2 - 0.0001),
      fill: d.color || P[i % P.length],
      stroke: "var(--ink-900)",
      strokeWidth: "1.8",
      strokeLinejoin: "round",
      filter: 'url(#' + rid + ')'
    });
  })), center !== undefined && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'grid',
      placeItems: 'center',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: size * 0.22,
      lineHeight: 0.9
    }
  }, center), centerLabel && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '.1em',
      textTransform: 'uppercase'
    }
  }, centerLabel)))), legend && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, data.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-mono)',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 14,
      background: d.color || P[i % P.length],
      border: '1.5px solid var(--ink-900)',
      borderRadius: '50%',
      transform: 'rotate(' + i * 17 + 'deg)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 110
    }
  }, d.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-hand)',
      fontSize: 19
    }
  }, Math.round(d.value / total * 100), "%")))));
}
Object.assign(__ds_scope, { DonutChart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dataviz/DonutChart.jsx", error: String((e && e.message) || e) }); }

// components/dataviz/LineChart.jsx
try { (() => {
function useRough() {
  const id = 'kn-rough-' + React.useId().replace(/[^a-z0-9]/gi, '');
  const def = /*#__PURE__*/React.createElement("filter", {
    id: id
  }, /*#__PURE__*/React.createElement("feTurbulence", {
    type: "fractalNoise",
    baseFrequency: "0.035",
    numOctaves: "2",
    seed: "3"
  }), /*#__PURE__*/React.createElement("feDisplacementMap", {
    in: "SourceGraphic",
    scale: "2.6"
  }));
  return [id, def];
}
const P = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'];
function LineChart({
  labels = [],
  series = [],
  width = 560,
  height = 260,
  min = 0,
  max,
  unit = '',
  area = true,
  style
}) {
  const [rid, rdef] = useRough();
  const all = series.flatMap(s => s.values);
  const M = max ?? Math.max(...all) * 1.15;
  const pl = 34,
    pr = 16,
    pt = 16,
    pb = 30,
    iw = width - pl - pr,
    ih = height - pt - pb;
  const X = i => pl + (labels.length < 2 ? 0 : i / (labels.length - 1) * iw);
  const Y = v => pt + ih - (v - min) / (M - min) * ih;
  const ticks = [0, 0.5, 1].map(t => min + (M - min) * t);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: '0 0 ' + width + ' ' + height,
    width: "100%",
    style: {
      maxWidth: width,
      display: 'block',
      overflow: 'visible'
    }
  }, /*#__PURE__*/React.createElement("defs", null, rdef, series.map((s, k) => /*#__PURE__*/React.createElement("pattern", {
    key: k,
    id: rid + 'p' + k,
    width: "7",
    height: "7",
    patternUnits: "userSpaceOnUse",
    patternTransform: "rotate(-45)"
  }, /*#__PURE__*/React.createElement("rect", {
    width: "2",
    height: "7",
    fill: s.color || P[k % P.length],
    opacity: ".55"
  })))), ticks.map((t, i) => /*#__PURE__*/React.createElement("g", {
    key: i
  }, /*#__PURE__*/React.createElement("line", {
    x1: pl,
    x2: width - pr,
    y1: Y(t),
    y2: Y(t),
    stroke: "var(--ink-900)",
    strokeOpacity: i === 0 ? 1 : 0.18,
    strokeWidth: i === 0 ? 2 : 1,
    strokeDasharray: i === 0 ? '' : '3 4',
    filter: i === 0 ? 'url(#' + rid + ')' : undefined
  }), /*#__PURE__*/React.createElement("text", {
    x: pl - 8,
    y: Y(t) + 4,
    textAnchor: "end",
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      fill: 'var(--ink-500)'
    }
  }, Math.round(t), unit))), series.map((s, k) => {
    const c = s.color || P[k % P.length];
    const d = s.values.map((v, i) => (i ? 'L' : 'M') + X(i) + ' ' + Y(v)).join(' ');
    return /*#__PURE__*/React.createElement("g", {
      key: k
    }, area && k === 0 && /*#__PURE__*/React.createElement("path", {
      d: d + ' L' + X(s.values.length - 1) + ' ' + Y(min) + ' L' + X(0) + ' ' + Y(min) + ' Z',
      fill: 'url(#' + rid + 'p' + k + ')'
    }), /*#__PURE__*/React.createElement("path", {
      d: d,
      fill: "none",
      stroke: c,
      strokeWidth: "3.2",
      strokeLinejoin: "round",
      strokeLinecap: "round",
      filter: 'url(#' + rid + ')'
    }), s.values.map((v, i) => /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: X(i),
      cy: Y(v),
      r: "4.5",
      fill: "var(--paper-50)",
      stroke: "var(--ink-900)",
      strokeWidth: "1.8"
    })));
  }), labels.map((l, i) => /*#__PURE__*/React.createElement("text", {
    key: i,
    x: X(i),
    y: height - 8,
    textAnchor: "middle",
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      fontWeight: 700,
      textTransform: 'uppercase',
      fill: 'var(--ink-700)'
    }
  }, l))), series.length > 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      flexWrap: 'wrap',
      marginTop: 8
    }
  }, series.map((s, k) => /*#__PURE__*/React.createElement("span", {
    key: k,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-hand)',
      fontSize: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 4,
      background: s.color || P[k % P.length],
      borderRadius: 2
    }
  }), s.name))));
}
Object.assign(__ds_scope, { LineChart });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dataviz/LineChart.jsx", error: String((e && e.message) || e) }); }

// components/dataviz/Meter.jsx
try { (() => {
function Meter({
  label,
  value = 0,
  max = 100,
  color = 'var(--tomato-500)',
  segments = 10,
  showValue = true,
  style
}) {
  const pct = Math.max(0, Math.min(1, value / max));
  const filled = Math.round(pct * segments);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, (label || showValue) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: '.06em',
      textTransform: 'uppercase'
    }
  }, label), showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-hand)',
      fontSize: 19
    }
  }, value, "/", max)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 3,
      padding: 3,
      border: '1.5px solid var(--ink-900)',
      borderRadius: 3,
      background: 'var(--paper-50)'
    }
  }, Array.from({
    length: segments
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      flex: 1,
      height: 12,
      background: i < filled ? color : 'transparent',
      borderRadius: 1,
      transform: 'skewX(-12deg)'
    }
  }))));
}
Object.assign(__ds_scope, { Meter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dataviz/Meter.jsx", error: String((e && e.message) || e) }); }

// components/dataviz/StatCard.jsx
try { (() => {
const C = {
  paper: 'var(--paper-50)',
  mustard: 'var(--mustard-400)',
  pink: 'var(--pink-200)',
  sky: 'var(--sky-200)',
  sage: 'var(--sage-200)',
  tomato: 'var(--tomato-200)',
  cobalt: 'var(--cobalt-200)'
};
function StatCard({
  value,
  label,
  delta,
  note,
  color = 'paper',
  tilt = 0,
  style
}) {
  const up = typeof delta === 'string' ? !delta.trim().startsWith('-') : delta >= 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--tex-noise), ' + (C[color] || color),
      border: '1.5px solid var(--ink-900)',
      padding: '14px 16px 16px',
      transform: tilt ? 'rotate(' + tilt + 'deg)' : undefined,
      boxShadow: 'var(--shadow-hard)',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      minWidth: 150,
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      borderBottom: '1.5px dashed rgba(26,24,20,.4)',
      paddingBottom: 6
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 56,
      lineHeight: 0.9,
      color: 'var(--ink-900)'
    }
  }, value), (delta !== undefined || note) && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-hand)',
      fontSize: 19,
      color: up ? 'var(--sage-700)' : 'var(--tomato-700)'
    }
  }, delta !== undefined && /*#__PURE__*/React.createElement("i", {
    className: 'ph-bold ph-trend-' + (up ? 'up' : 'down')
  }), delta, note && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-700)'
    }
  }, note)));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/dataviz/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const C = {
  mustard: 'var(--mustard-400)',
  sage: 'var(--sage-400)',
  pink: 'var(--pink-400)',
  sky: 'var(--sky-400)',
  tomato: 'var(--tomato-400)'
};
function Toast({
  children,
  color = 'mustard',
  icon = 'push-pin',
  onClose,
  tilt = -1.5,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 14px',
      background: 'var(--tex-noise), ' + (C[color] || color),
      border: '1.5px solid var(--ink-900)',
      boxShadow: 'var(--shadow-hard)',
      transform: 'rotate(' + tilt + 'deg)',
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      color: 'var(--ink-900)',
      maxWidth: 360,
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement("i", {
    className: 'ph-fill ph-' + icon,
    style: {
      fontSize: 18
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, children), onClose && /*#__PURE__*/React.createElement("button", {
    "aria-label": "Dismiss",
    onClick: onClose,
    style: {
      background: 'none',
      border: 0,
      cursor: 'pointer',
      padding: 0,
      fontSize: 16
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph-bold ph-x"
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  content,
  children,
  placement = 'top'
}) {
  const [o, setO] = React.useState(false);
  const pos = placement === 'top' ? {
    bottom: 'calc(100% + 8px)'
  } : {
    top: 'calc(100% + 8px)'
  };
  return /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setO(true),
    onMouseLeave: () => setO(false),
    onFocus: () => setO(true),
    onBlur: () => setO(false),
    style: {
      position: 'relative',
      display: 'inline-flex'
    }
  }, children, o && /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%) rotate(-1.5deg)',
      ...pos,
      background: 'var(--ink-900)',
      color: 'var(--paper-50)',
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      padding: '6px 9px',
      whiteSpace: 'nowrap',
      zIndex: 50,
      boxShadow: '2px 2px 0 var(--mustard-500)'
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  checked,
  defaultChecked,
  onChange,
  label,
  hand = false,
  style
}) {
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = checked ?? inner;
  const toggle = () => {
    setInner(!on);
    onChange && onChange(!on);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: 'pointer',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    role: "checkbox",
    "aria-checked": on,
    tabIndex: 0,
    onClick: toggle,
    onKeyDown: e => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggle();
      }
    },
    style: {
      width: 18,
      height: 18,
      border: '1.8px solid var(--ink-900)',
      borderRadius: '3px 2px 4px 2px',
      background: 'var(--paper-50)',
      display: 'inline-grid',
      placeItems: 'center',
      transform: 'rotate(-2deg)',
      flex: 'none',
      position: 'relative'
    }
  }, on && /*#__PURE__*/React.createElement("i", {
    className: "ph-bold ph-check",
    style: {
      fontSize: 20,
      position: 'absolute',
      left: 1,
      top: -6,
      color: 'var(--ink-900)',
      transform: 'rotate(-6deg)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    onClick: toggle,
    style: {
      fontFamily: hand ? 'var(--font-hand)' : 'var(--font-mono)',
      fontSize: hand ? 22 : 14,
      color: 'var(--ink-900)',
      textDecoration: on && hand ? 'line-through' : 'none',
      textDecorationThickness: 2
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  style,
  inputStyle,
  ...rest
}) {
  const [f, setF] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      color: 'var(--ink-900)'
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      padding: '10px 12px',
      background: 'var(--paper-50)',
      color: 'var(--ink-900)',
      border: '1.5px solid ' + (error ? 'var(--tomato-700)' : 'var(--ink-900)'),
      borderRadius: 'var(--radius-xs)',
      outline: 'none',
      boxShadow: f ? '3px 3px 0 ' + (error ? 'var(--tomato-500)' : 'var(--cobalt-500)') : 'none',
      transition: 'box-shadow var(--dur-fast)',
      ...inputStyle
    }
  }, rest)), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-hand)',
      fontSize: 17,
      color: error ? 'var(--tomato-700)' : 'var(--ink-500)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  label,
  options = [],
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: '.12em',
      textTransform: 'uppercase'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    style: {
      appearance: 'none',
      width: '100%',
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      padding: '10px 36px 10px 12px',
      background: 'var(--paper-50)',
      color: 'var(--ink-900)',
      border: '1.5px solid var(--ink-900)',
      borderRadius: 'var(--radius-xs)',
      cursor: 'pointer'
    }
  }, rest), options.map(o => {
    const v = o.value ?? o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, o.label ?? o);
  })), /*#__PURE__*/React.createElement("i", {
    className: "ph-bold ph-caret-down",
    style: {
      position: 'absolute',
      right: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none'
    }
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked,
  defaultChecked,
  onChange,
  label,
  style
}) {
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = checked ?? inner;
  const toggle = () => {
    setInner(!on);
    onChange && onChange(!on);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: 'pointer',
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    role: "switch",
    "aria-checked": on,
    tabIndex: 0,
    onClick: toggle,
    onKeyDown: e => {
      if (e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    },
    style: {
      width: 42,
      height: 24,
      borderRadius: 999,
      border: '1.5px solid var(--ink-900)',
      background: on ? 'var(--sage-500)' : 'var(--paper-200)',
      position: 'relative',
      transition: 'background var(--dur-base)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: on ? 20 : 2,
      width: 17,
      height: 17,
      borderRadius: '50%',
      background: 'var(--ink-900)',
      transition: 'left var(--dur-base) var(--ease-paper)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    onClick: toggle
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Marquee.jsx
try { (() => {
function Marquee({
  items = [],
  color = 'var(--sky-400)',
  speed = 30,
  separator = '✳',
  style
}) {
  const row = items.map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      display: 'inline-flex',
      gap: 18,
      alignItems: 'center'
    }
  }, t, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, separator)));
  const id = 'kn-mq-' + React.useId().replace(/[^a-z0-9]/gi, '');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden',
      background: 'var(--tex-noise), ' + color,
      borderTop: '1.5px solid var(--ink-900)',
      borderBottom: '1.5px solid var(--ink-900)',
      padding: '9px 0',
      ...style
    }
  }, /*#__PURE__*/React.createElement("style", null, '@keyframes ' + id + '{to{transform:translateX(-50%)}}'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      gap: 18,
      whiteSpace: 'nowrap',
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      color: 'var(--ink-900)',
      animation: id + ' ' + speed + 's linear infinite'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 18
    }
  }, row, row), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 18
    }
  }, row, row)));
}
Object.assign(__ds_scope, { Marquee });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Marquee.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function NavBar({
  links = [],
  active,
  onNavigate,
  right,
  name = ['Khang', 'Nguyen'],
  style
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 24,
      padding: '14px 0 12px',
      borderBottom: '1.5px solid var(--ink-900)',
      flexWrap: 'wrap',
      ...style
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate('home');
    },
    style: {
      fontFamily: 'var(--font-hand)',
      fontSize: 26,
      lineHeight: 0.85,
      textDecoration: 'none',
      color: 'var(--ink-900)'
    }
  }, name[0], /*#__PURE__*/React.createElement("br", null), name[1]), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 28,
      flexWrap: 'wrap'
    }
  }, links.map(l => {
    const id = l.id ?? l;
    const on = id === active;
    return /*#__PURE__*/React.createElement("a", {
      key: id,
      href: "#",
      onClick: e => {
        e.preventDefault();
        onNavigate && onNavigate(id);
      },
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 13,
        color: 'var(--ink-900)',
        textDecoration: on ? 'underline' : 'none',
        textDecorationThickness: 2,
        textDecorationColor: 'var(--tomato-500)',
        textUnderlineOffset: 5,
        fontWeight: on ? 700 : 400
      }
    }, l.label ?? l);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, right));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/paper/NoteList.jsx
try { (() => {
function NoteList({
  title,
  items = [],
  tilt = 3,
  width = 220,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      transform: 'rotate(' + tilt + 'deg)',
      background: 'var(--tex-lined), var(--paper-50)',
      backgroundPosition: '0 6px',
      padding: '16px 18px 20px 30px',
      boxSizing: 'border-box',
      boxShadow: 'var(--shadow-paper)',
      position: 'relative',
      clipPath: 'var(--torn-bottom)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 20,
      top: 0,
      bottom: 0,
      borderLeft: '1.5px solid rgba(216,98,143,.6)'
    }
  }), title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-hand)',
      fontSize: 24,
      textDecoration: 'underline',
      textUnderlineOffset: 4,
      marginBottom: 6
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, items.map((it, i) => {
    const o = typeof it === 'string' ? {
      label: it
    } : it;
    return /*#__PURE__*/React.createElement(__ds_scope.Checkbox, {
      key: i,
      hand: true,
      label: o.label,
      defaultChecked: o.done
    });
  })));
}
Object.assign(__ds_scope, { NoteList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/paper/NoteList.jsx", error: String((e && e.message) || e) }); }

// components/paper/StickyNote.jsx
try { (() => {
const C = {
  mustard: 'var(--mustard-400)',
  pink: 'var(--pink-400)',
  sky: 'var(--sky-400)',
  sage: 'var(--sage-400)',
  peach: 'var(--peach-400)'
};
function StickyNote({
  color = 'mustard',
  tilt = -2,
  width = 200,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      minHeight: width * 0.9,
      boxSizing: 'border-box',
      padding: '22px 18px 18px',
      background: 'var(--tex-noise), ' + (C[color] || color),
      transform: 'rotate(' + tilt + 'deg)',
      boxShadow: '0 2px 2px rgba(0,0,0,.06), 4px 14px 16px -10px rgba(60,40,20,.5)',
      fontFamily: 'var(--font-hand)',
      fontSize: 22,
      lineHeight: 1.15,
      color: 'var(--ink-900)',
      clipPath: 'polygon(0 0,100% 0,100% 92%,94% 100%,0 100%)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { StickyNote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/paper/StickyNote.jsx", error: String((e && e.message) || e) }); }

// components/paper/Tape.jsx
try { (() => {
const C = {
  cream: 'var(--tape)',
  pink: 'var(--tape-pink)',
  blue: 'var(--tape-blue)'
};
function Tape({
  color = 'cream',
  width = 110,
  height = 28,
  rotate = -3,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      width,
      height,
      background: C[color] || color,
      transform: 'rotate(' + rotate + 'deg)',
      clipPath: 'polygon(2% 6%,20% 0,45% 5%,70% 0,98% 4%,100% 50%,97% 96%,72% 100%,50% 95%,25% 100%,3% 96%,0 50%)',
      boxShadow: '0 1px 2px rgba(0,0,0,.08)',
      zIndex: 2,
      pointerEvents: 'none',
      ...style
    }
  });
}
Object.assign(__ds_scope, { Tape });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/paper/Tape.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open,
  onClose,
  title,
  children,
  actions,
  width = 440
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(26,24,20,.45)',
      display: 'grid',
      placeItems: 'center',
      zIndex: 100,
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      position: 'relative',
      width,
      maxWidth: '100%',
      transform: 'rotate(-1deg)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Tape, {
    style: {
      top: -12,
      left: 24
    },
    rotate: -8
  }), /*#__PURE__*/React.createElement(__ds_scope.Tape, {
    color: "pink",
    style: {
      top: -12,
      right: 24
    },
    rotate: 6
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--tex-noise), var(--paper-50)',
      padding: '30px 28px 24px',
      boxShadow: 'var(--shadow-lift)',
      color: 'var(--ink-900)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    "aria-label": "Close",
    onClick: onClose,
    style: {
      position: 'absolute',
      top: 12,
      right: 12,
      background: 'none',
      border: 0,
      cursor: 'pointer',
      fontSize: 20
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph-bold ph-x"
  })), title && /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 26,
      lineHeight: 1.1,
      margin: '0 0 10px'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      lineHeight: 1.6,
      color: 'var(--ink-700)'
    }
  }, children), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end',
      marginTop: 20
    }
  }, actions))));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/paper/PaperCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const BG = {
  paper: 'var(--tex-noise), var(--paper-50)',
  kraft: 'var(--tex-noise), var(--kraft-400)',
  peach: 'var(--tex-noise), var(--peach-400)',
  sky: 'var(--tex-noise), var(--sky-400)',
  lined: 'var(--tex-lined), var(--paper-50)',
  grid: 'var(--tex-grid), var(--paper-50)',
  pink: 'var(--tex-noise), var(--pink-200)',
  mustard: 'var(--tex-noise), var(--mustard-400)'
};
function PaperCard({
  tone = 'paper',
  torn = false,
  tilt = 0,
  tape = false,
  padding = 28,
  children,
  style,
  ...rest
}) {
  const clip = torn === true ? 'var(--torn-all)' : torn ? 'var(--torn-' + torn + ')' : undefined;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      transform: tilt ? 'rotate(' + tilt + 'deg)' : undefined,
      filter: clip ? 'drop-shadow(0 6px 8px rgba(60,40,20,.28))' : undefined,
      ...style
    }
  }, rest), tape && /*#__PURE__*/React.createElement(__ds_scope.Tape, {
    color: typeof tape === 'string' ? tape : 'cream',
    style: {
      top: -12,
      left: 'calc(50% - 55px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: BG[tone] || BG.paper,
      padding,
      clipPath: clip,
      boxShadow: clip ? undefined : 'var(--shadow-paper)',
      color: 'var(--ink-900)',
      height: '100%',
      boxSizing: 'border-box'
    }
  }, children));
}
Object.assign(__ds_scope, { PaperCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/paper/PaperCard.jsx", error: String((e && e.message) || e) }); }

// components/paper/Photo.jsx
try { (() => {
function Photo({
  src,
  alt = '',
  frame = 'polaroid',
  ratio = '4/3',
  tilt = 0,
  tape = true,
  caption,
  placeholder = 'photo',
  width,
  style
}) {
  const vintage = frame === 'vintage';
  const pad = frame === 'none' ? 0 : vintage ? 10 : 10;
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      position: 'relative',
      margin: 0,
      width,
      transform: tilt ? 'rotate(' + tilt + 'deg)' : undefined,
      ...style
    }
  }, tape && /*#__PURE__*/React.createElement(__ds_scope.Tape, {
    color: typeof tape === 'string' ? tape : 'cream',
    width: 90,
    height: 24,
    rotate: -4,
    style: {
      top: -10,
      left: 'calc(50% - 45px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: vintage ? 'var(--ink-800)' : 'var(--paper-50)',
      padding: pad,
      paddingBottom: frame === 'polaroid' && caption ? 8 : pad,
      boxShadow: 'var(--shadow-lift)',
      borderRadius: vintage ? 3 : 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: ratio,
      position: 'relative',
      overflow: 'hidden',
      background: src ? 'var(--ink-700)' : 'repeating-linear-gradient(-45deg, var(--kraft-300) 0 10px, var(--paper-300) 10px 20px)',
      display: 'grid',
      placeItems: 'center'
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
      filter: 'saturate(.9) contrast(1.02) sepia(.08)'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      background: 'var(--paper-50)',
      padding: '3px 6px'
    }
  }, placeholder), vintage && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      boxShadow: 'var(--shadow-photo-inset)',
      pointerEvents: 'none'
    }
  })), caption && frame === 'polaroid' && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontFamily: 'var(--font-hand)',
      fontSize: 20,
      lineHeight: 1.1,
      padding: '8px 4px 2px',
      color: 'var(--ink-900)'
    }
  }, caption)));
}
Object.assign(__ds_scope, { Photo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/paper/Photo.jsx", error: String((e && e.message) || e) }); }

// components/paper/Ticket.jsx
try { (() => {
const C = {
  pink: 'var(--pink-400)',
  mustard: 'var(--mustard-400)',
  sky: 'var(--sky-400)',
  tomato: 'var(--tomato-400)',
  sage: 'var(--sage-400)',
  paper: 'var(--paper-200)'
};
function Ticket({
  color = 'pink',
  lines = [],
  stub,
  icon = 'airplane-tilt',
  tilt = -8,
  style
}) {
  const notch = 'radial-gradient(circle at 0 50%, transparent 9px, #000 9.5px) left/51% 100% no-repeat, radial-gradient(circle at 100% 50%, transparent 9px, #000 9.5px) right/51% 100% no-repeat';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      transform: 'rotate(' + tilt + 'deg)',
      filter: 'drop-shadow(1px 3px 2px rgba(60,40,20,.3))',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      background: 'var(--tex-noise), ' + (C[color] || color),
      WebkitMask: notch,
      mask: notch,
      color: 'var(--ink-900)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 14px 12px 20px',
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 14,
      lineHeight: 1.2,
      textTransform: 'uppercase',
      letterSpacing: '.03em',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }
  }, lines.map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, l, i === 1 && icon && /*#__PURE__*/React.createElement("i", {
    className: 'ph-fill ph-' + icon
  })))), stub && /*#__PURE__*/React.createElement("div", {
    style: {
      borderLeft: '2px dashed rgba(26,24,20,.5)',
      padding: '10px 14px 10px 10px',
      writingMode: 'vertical-rl',
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 16,
      letterSpacing: '.08em',
      display: 'grid',
      placeItems: 'center'
    }
  }, stub)));
}
Object.assign(__ds_scope, { Ticket });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/paper/Ticket.jsx", error: String((e && e.message) || e) }); }

// components/stickers/ScoreBadge.jsx
try { (() => {
function ScoreBadge({
  value,
  label,
  size = 96,
  color,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 10,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 12
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      border: '1.5px solid var(--ink-900)',
      background: color ? 'var(--' + color + ')' : 'transparent',
      display: 'grid',
      placeItems: 'center',
      fontFamily: 'var(--font-serif)',
      fontSize: size * 0.46,
      lineHeight: 1,
      color: 'var(--ink-900)'
    }
  }, value));
}
Object.assign(__ds_scope, { ScoreBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/stickers/ScoreBadge.jsx", error: String((e && e.message) || e) }); }

// components/stickers/Sticker.jsx
try { (() => {
const C = {
  pink: ['--pink-400', '--pink-600'],
  tomato: ['--tomato-400', '--tomato-700'],
  mustard: ['--mustard-400', '--mustard-700'],
  cobalt: ['--cobalt-500', '--cobalt-700'],
  sage: ['--sage-400', '--sage-700'],
  sky: ['--sky-400', '--sky-700'],
  paper: ['--paper-200', '--ink-700']
};
function pts(shape) {
  if (shape === 'star') {
    const a = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 22 : 49,
        t = -Math.PI / 2 + i * Math.PI / 5;
      a.push((50 + r * Math.cos(t)).toFixed(1) + ',' + (52 + r * Math.sin(t)).toFixed(1));
    }
    return a.join(' ');
  }
  if (shape === 'burst') {
    const a = [];
    for (let i = 0; i < 28; i++) {
      const r = i % 2 ? 40 : 49,
        t = i * Math.PI / 14;
      a.push((50 + r * Math.cos(t)).toFixed(1) + ',' + (50 + r * Math.sin(t)).toFixed(1));
    }
    return a.join(' ');
  }
  return '50,4 97,92 3,92';
}
function Sticker({
  shape = 'oval',
  color = 'pink',
  tilt = -6,
  size = 150,
  children,
  style
}) {
  const [fill, ink] = C[color] || C.pink;
  const poly = shape === 'star' || shape === 'triangle' || shape === 'burst';
  const w = poly ? size : shape === 'circle' ? size : size * 1.25;
  const h = poly || shape === 'circle' ? size : size * 0.66;
  const textC = color === 'cobalt' ? 'var(--paper-50)' : 'var(--ink-900)';
  const label = /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      fontFamily: 'var(--font-display)',
      fontSize: size * (poly ? 0.16 : 0.2),
      lineHeight: 0.92,
      textAlign: 'center',
      textTransform: 'uppercase',
      color: textC,
      padding: poly ? '0 18%' : '0 10%',
      marginTop: shape === 'triangle' ? size * 0.22 : 0,
      textShadow: color === 'cobalt' ? 'none' : '0 1px 0 rgba(255,255,255,.35)'
    }
  }, children);
  const wrap = {
    position: 'relative',
    width: w,
    height: h,
    display: 'inline-grid',
    placeItems: 'center',
    transform: 'rotate(' + tilt + 'deg)',
    filter: 'drop-shadow(1px 2px 1px rgba(26,24,20,.3))',
    ...style
  };
  if (poly) return /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 100",
    width: w,
    height: h,
    style: {
      position: 'absolute',
      inset: 0
    }
  }, /*#__PURE__*/React.createElement("polygon", {
    points: pts(shape),
    fill: 'var(' + fill + ')',
    stroke: "var(--paper-50)",
    strokeWidth: "5",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("polygon", {
    points: pts(shape),
    fill: "none",
    stroke: 'var(' + ink + ')',
    strokeWidth: "1.6",
    strokeLinejoin: "round",
    transform: "translate(50 50) scale(.86) translate(-50 -50)"
  })), label);
  const radius = shape === 'oval' || shape === 'circle' ? '50%' : shape === 'ticket' ? '6px' : '14px';
  return /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: radius,
      background: 'var(--tex-noise), var(' + fill + ')',
      border: '4px solid var(--paper-50)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 8,
      borderRadius: radius,
      border: (shape === 'ticket' ? '1.6px dashed ' : '1.6px solid ') + 'var(' + ink + ')'
    }
  }), label);
}
Object.assign(__ds_scope, { Sticker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/stickers/Sticker.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/About.jsx
try { (() => {
(() => {
  const {
    PaperCard,
    Photo,
    Meter,
    DonutChart,
    Sticker,
    Ticket,
    Tag,
    Button
  } = window.KhangNguyenFieldNotesDS_50c6ee;
  function AboutScreen({
    go
  }) {
    const timeline = [['2023', 'Started at Purdue', 'Business Analytics + UX minor', 'pink'], ['2024', 'Research assistant', 'Krannert behavioral lab', 'mustard'], ['2025', 'UX intern', 'Campus IT — booking tools', 'sky'], ['2026', 'Data viz lead', 'Purdue Design Club', 'sage']];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: 40
      }
    }, /*#__PURE__*/React.createElement("section", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.3fr)',
        gap: 48,
        alignItems: 'start'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement(Photo, {
      frame: "vintage",
      ratio: "3/4",
      tilt: -3,
      placeholder: "Khang portrait",
      tape: "pink"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        right: -20,
        top: 40
      }
    }, /*#__PURE__*/React.createElement(Sticker, {
      shape: "oval",
      color: "pink",
      size: 90,
      tilt: 10
    }, "Hi there!"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "kn-label"
    }, "About \xB7 the researcher"), /*#__PURE__*/React.createElement("h1", {
      className: "kn-h1",
      style: {
        marginTop: 10
      }
    }, "Half spreadsheet, half sketchbook."), /*#__PURE__*/React.createElement("p", {
      className: "kn-prose"
    }, "I'm Khang \u2014 a business analytics student at Purdue who fell into UX after realizing the most interesting rows in a dataset are people. I like messy questions, clean SQL, and prototypes made with real users in the room."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
        margin: '16px 0 22px'
      }
    }, ['Figma', 'SQL', 'Python', 'Tableau', 'User interviews', 'Usability testing'].map((t, i) => /*#__PURE__*/React.createElement(Tag, {
      key: t,
      color: ['cobalt', 'tomato', 'mustard', 'sage', 'pink', 'paper'][i]
    }, t))), /*#__PURE__*/React.createElement(Button, {
      icon: "file-text"
    }, "Download r\xE9sum\xE9"))), /*#__PURE__*/React.createElement("section", {
      style: {
        marginTop: 64
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "kn-label",
      style: {
        borderBottom: '1.5px solid var(--ink-900)',
        paddingBottom: 10
      }
    }, "Timeline"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
        gap: 20,
        marginTop: 28
      }
    }, timeline.map(([y, t, d, c], i) => /*#__PURE__*/React.createElement("div", {
      key: y,
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement(Ticket, {
      lines: [y],
      color: c,
      icon: null,
      tilt: i % 2 ? 3 : -3
    }), /*#__PURE__*/React.createElement("div", {
      className: "kn-h3",
      style: {
        fontSize: 22
      }
    }, t), /*#__PURE__*/React.createElement("div", {
      className: "kn-body",
      style: {
        fontSize: 12.5
      }
    }, d))))), /*#__PURE__*/React.createElement("section", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
        gap: 40,
        marginTop: 64
      }
    }, /*#__PURE__*/React.createElement(PaperCard, {
      tone: "grid",
      tilt: -.6,
      padding: 28
    }, /*#__PURE__*/React.createElement("div", {
      className: "kn-label",
      style: {
        marginBottom: 18
      }
    }, "Toolbox"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Meter, {
      label: "Figma",
      value: 9,
      max: 10,
      color: "var(--cobalt-500)"
    }), /*#__PURE__*/React.createElement(Meter, {
      label: "SQL",
      value: 8,
      max: 10,
      color: "var(--tomato-500)"
    }), /*#__PURE__*/React.createElement(Meter, {
      label: "Python / pandas",
      value: 7,
      max: 10,
      color: "var(--mustard-500)"
    }), /*#__PURE__*/React.createElement(Meter, {
      label: "Tableau",
      value: 8,
      max: 10,
      color: "var(--sage-500)"
    }))), /*#__PURE__*/React.createElement(PaperCard, {
      tone: "paper",
      tape: "blue",
      tilt: .8,
      padding: 28
    }, /*#__PURE__*/React.createElement("div", {
      className: "kn-label",
      style: {
        marginBottom: 18
      }
    }, "A typical week"), /*#__PURE__*/React.createElement(DonutChart, {
      size: 170,
      thickness: 34,
      data: [{
        label: 'Class',
        value: 15
      }, {
        label: 'Design club',
        value: 6
      }, {
        label: 'Side projects',
        value: 8
      }, {
        label: 'Coffee chats',
        value: 3
      }, {
        label: 'Boba runs',
        value: 2
      }],
      center: "34h",
      centerLabel: "awake & busy"
    }))));
  }
  window.AboutScreen = AboutScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/About.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/CaseStudy.jsx
try { (() => {
(() => {
  const {
    Button,
    PaperCard,
    Photo,
    NoteList,
    Sticker,
    Tag,
    StatCard,
    BarChart,
    LineChart,
    StickyNote,
    Tabs
  } = window.KhangNguyenFieldNotesDS_50c6ee;
  function CaseStudyScreen({
    id,
    go
  }) {
    const p = window.KN_DATA.projects.find(x => x.id === id) || window.KN_DATA.projects[1];
    const [tab, setTab] = React.useState('outcome');
    return /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: 36
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "link",
      icon: "arrow-left",
      onClick: () => go('work')
    }, "Back to the index"), /*#__PURE__*/React.createElement("section", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr)',
        gap: 40,
        marginTop: 24,
        alignItems: 'start'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "kn-label"
    }, "Case study ", p.n, " \xB7 ", p.place), /*#__PURE__*/React.createElement("h1", {
      className: "kn-hero",
      style: {
        fontSize: 96,
        marginTop: 10
      }
    }, p.title), /*#__PURE__*/React.createElement("p", {
      className: "kn-prose",
      style: {
        maxWidth: 480
      }
    }, p.blurb), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
        marginTop: 14
      }
    }, /*#__PURE__*/React.createElement(Tag, {
      color: "ink"
    }, "Spring 2026"), /*#__PURE__*/React.createElement(Tag, null, "8 weeks"), /*#__PURE__*/React.createElement(Tag, {
      color: "cobalt"
    }, "Role: researcher + designer"))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement(Photo, {
      ratio: "4/3",
      tilt: 2,
      caption: "testing day, HSSE library",
      placeholder: "project photo"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        right: -14,
        bottom: -30
      }
    }, /*#__PURE__*/React.createElement(Sticker, {
      shape: "star",
      color: "mustard",
      size: 110,
      tilt: 10
    }, p.score, " ", p.scoreLabel)))), /*#__PURE__*/React.createElement("section", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
        gap: 20,
        marginTop: 64
      }
    }, /*#__PURE__*/React.createElement(StatCard, {
      label: "Task success",
      value: "88%",
      delta: "+36%",
      color: "sage",
      tilt: -1
    }), /*#__PURE__*/React.createElement(StatCard, {
      label: "Taps to book",
      value: "3",
      delta: "-6",
      note: "taps",
      color: "pink",
      tilt: 1
    }), /*#__PURE__*/React.createElement(StatCard, {
      label: "SUS score",
      value: "86",
      delta: "+25",
      color: "sky",
      tilt: -.5
    }), /*#__PURE__*/React.createElement(StatCard, {
      label: "Users tested",
      value: "8",
      color: "mustard",
      tilt: 1.2
    })), /*#__PURE__*/React.createElement("section", {
      style: {
        marginTop: 56
      }
    }, /*#__PURE__*/React.createElement(Tabs, {
      tabs: [{
        id: 'outcome',
        label: 'Outcome'
      }, {
        id: 'where',
        label: 'Where people quit'
      }, {
        id: 'process',
        label: 'Process'
      }],
      value: tab,
      onChange: setTab
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--tex-grid), var(--paper-50)',
        border: '1.5px solid var(--ink-900)',
        borderTop: 0,
        padding: 32,
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr)',
        gap: 32,
        alignItems: 'center'
      }
    }, tab === 'outcome' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(LineChart, {
      labels: ['Round 1', 'Round 2', 'Round 3', 'Round 4'],
      series: [{
        name: 'Task success',
        values: [52, 64, 79, 88]
      }, {
        name: 'Error rate',
        values: [31, 24, 15, 7],
        color: 'var(--cobalt-500)'
      }],
      unit: "%"
    }), /*#__PURE__*/React.createElement(StickyNote, {
      color: "mustard",
      tilt: 3,
      width: 220
    }, "Round 3 = when I killed the calendar picker. Huge jump!")), tab === 'where' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(BarChart, {
      data: [{
        label: 'Search',
        value: 12
      }, {
        label: 'Pick room',
        value: 18
      }, {
        label: 'Pick time',
        value: 64
      }, {
        label: 'Confirm',
        value: 6
      }],
      unit: "%",
      highlight: 2,
      note: "the culprit"
    }), /*#__PURE__*/React.createElement(StickyNote, {
      color: "pink",
      tilt: -3,
      width: 220
    }, "64% of drop-offs happened on the time picker.")), tab === 'process' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 24,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(Photo, {
      ratio: "1/1",
      width: 160,
      tilt: -3,
      placeholder: "sketches",
      caption: "crazy 8s"
    }), /*#__PURE__*/React.createElement(Photo, {
      ratio: "1/1",
      width: 160,
      tilt: 2,
      placeholder: "affinity map",
      caption: "sticky chaos",
      tape: "blue"
    })), /*#__PURE__*/React.createElement(NoteList, {
      title: "Steps:",
      items: [{
        label: 'Interview 8 students',
        done: true
      }, {
        label: 'Map the funnel',
        done: true
      }, {
        label: 'Prototype x3',
        done: true
      }, 'Hand off to IT']
    })))), /*#__PURE__*/React.createElement("section", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
        gap: 40,
        marginTop: 56
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
      className: "kn-h2"
    }, "What I learned"), /*#__PURE__*/React.createElement("p", {
      className: "kn-prose"
    }, "The data told me ", /*#__PURE__*/React.createElement("i", null, "where"), " people quit. The interviews told me ", /*#__PURE__*/React.createElement("i", null, "why"), ". Neither alone would have found the calendar picker problem.")), /*#__PURE__*/React.createElement(PaperCard, {
      tone: "kraft",
      torn: true,
      tilt: 1
    }, /*#__PURE__*/React.createElement("div", {
      className: "kn-hand",
      style: {
        fontSize: 30
      }
    }, "\"I didn't even notice I booked it.\""), /*#__PURE__*/React.createElement("div", {
      className: "kn-body",
      style: {
        color: 'var(--ink-900)',
        fontSize: 12,
        marginTop: 8
      }
    }, "\u2014 Participant 6, the best compliment a booking flow can get"))));
  }
  window.CaseStudyScreen = CaseStudyScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/CaseStudy.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Contact.jsx
try { (() => {
(() => {
  const {
    PaperCard,
    Input,
    Select,
    Checkbox,
    Button,
    Toast,
    Dialog,
    StickyNote,
    Photo,
    Icon
  } = window.KhangNguyenFieldNotesDS_50c6ee;
  function ContactScreen({
    go
  }) {
    const [sent, setSent] = React.useState(false);
    const [toast, setToast] = React.useState(false);
    const [email, setEmail] = React.useState('');
    const submit = e => {
      e.preventDefault();
      setSent(true);
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: 40,
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.1fr)',
        gap: 48,
        alignItems: 'start'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("h1", {
      className: "kn-hero",
      style: {
        fontSize: 104
      }
    }, "Let's", /*#__PURE__*/React.createElement("br", null), "talk."), /*#__PURE__*/React.createElement("p", {
      className: "kn-prose",
      style: {
        maxWidth: 380
      }
    }, "Internships, research collabs, or just comparing notes on a good dataset. I reply within two days."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        marginTop: 20,
        fontFamily: 'var(--font-mono)',
        fontSize: 14
      }
    }, [['envelope-simple', 'khang@purdue.edu'], ['linkedin-logo', 'in/khangnguyen'], ['map-pin', 'West Lafayette, IN']].map(([i, t]) => /*#__PURE__*/React.createElement("span", {
      key: t,
      style: {
        display: 'flex',
        gap: 10,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: i
    }), t))), /*#__PURE__*/React.createElement(StickyNote, {
      color: "sky",
      tilt: -4,
      width: 190,
      style: {
        marginTop: 32
      }
    }, "P.S. I will absolutely talk about bar charts for an hour.")), /*#__PURE__*/React.createElement(PaperCard, {
      tone: "lined",
      tape: true,
      tilt: .6,
      padding: 32
    }, /*#__PURE__*/React.createElement("form", {
      onSubmit: submit,
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 18
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Input, {
      label: "Name",
      placeholder: "Your name",
      required: true
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Email",
      type: "email",
      placeholder: "you@company.com",
      value: email,
      onChange: e => setEmail(e.target.value),
      required: true
    })), /*#__PURE__*/React.createElement(Select, {
      label: "What's this about?",
      options: ['Internship', 'Research collab', 'Coffee chat', 'Something else']
    }), /*#__PURE__*/React.createElement("label", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "kn-label"
    }, "Message"), /*#__PURE__*/React.createElement("textarea", {
      rows: 5,
      placeholder: "Tell me a little\u2026",
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 14,
        padding: 12,
        border: '1.5px solid var(--ink-900)',
        background: 'var(--paper-50)',
        borderRadius: 2,
        resize: 'vertical'
      }
    })), /*#__PURE__*/React.createElement(Checkbox, {
      label: "Send me the occasional field note",
      defaultChecked: true
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'flex-end'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      iconRight: "paper-plane-tilt"
    }, "Send note")))), /*#__PURE__*/React.createElement(Dialog, {
      open: sent,
      onClose: () => {
        setSent(false);
        setToast(true);
        setTimeout(() => setToast(false), 4000);
      },
      title: "Note received!",
      actions: /*#__PURE__*/React.createElement(Button, {
        size: "sm",
        onClick: () => {
          setSent(false);
          setToast(true);
          setTimeout(() => setToast(false), 4000);
        }
      }, "Sounds good")
    }, "Thanks", email ? ' — I\'ll reply to ' + email : '', ". Expect a reply within two days (probably sooner)."), toast && /*#__PURE__*/React.createElement(Toast, {
      color: "sage",
      icon: "check-circle",
      onClose: () => setToast(false),
      style: {
        position: 'fixed',
        right: 24,
        bottom: 24,
        zIndex: 90
      }
    }, "Message sent \u2014 talk soon!"));
  }
  window.ContactScreen = ContactScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Footer.jsx
try { (() => {
(() => {
  function SiteFooter({
    go
  }) {
    const cols = [['Work', ['Dining Hall Index', 'BoilerBook', 'Thrift Dash']], ['About', ['Résumé', 'Timeline', 'Skills']], ['Elsewhere', ['LinkedIn', 'GitHub', 'Email']]];
    return /*#__PURE__*/React.createElement("footer", {
      style: {
        borderTop: '1.5px solid var(--ink-900)',
        marginTop: 64,
        padding: '28px 0 40px',
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1.4fr) repeat(3,minmax(0,1fr))',
        gap: 24
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-hand)',
        fontSize: 30,
        lineHeight: .85
      }
    }, "Khang", /*#__PURE__*/React.createElement("br", null), "Nguyen"), /*#__PURE__*/React.createElement("p", {
      className: "kn-body",
      style: {
        fontSize: 12,
        marginTop: 12
      }
    }, "\xA9 2026 Khang Nguyen", /*#__PURE__*/React.createElement("br", null), "Made with paper, tape & SQL.")), cols.map(([h, ls]) => /*#__PURE__*/React.createElement("div", {
      key: h
    }, /*#__PURE__*/React.createElement("div", {
      className: "kn-label",
      style: {
        marginBottom: 10
      }
    }, h), ls.map(l => /*#__PURE__*/React.createElement("div", {
      key: l
    }, /*#__PURE__*/React.createElement("a", {
      href: "#",
      onClick: e => {
        e.preventDefault();
        go(h === 'Work' ? 'work' : h === 'About' ? 'about' : 'contact');
      },
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 13,
        textDecoration: 'none',
        lineHeight: 1.9
      }
    }, l))))));
  }
  window.SiteFooter = SiteFooter;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Home.jsx
try { (() => {
(() => {
  const {
    Button,
    PaperCard,
    Photo,
    NoteList,
    Ticket,
    Sticker,
    Marquee,
    ScoreBadge,
    Tag,
    Icon,
    StickyNote,
    Input
  } = window.KhangNguyenFieldNotesDS_50c6ee;
  function Hero({
    go
  }) {
    return /*#__PURE__*/React.createElement("section", {
      style: {
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1.15fr) minmax(0,1fr)',
        gap: 40,
        padding: '48px 0 64px',
        alignItems: 'start'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "kn-label",
      style: {
        display: 'flex',
        gap: 18
      }
    }, /*#__PURE__*/React.createElement("span", null, "Issue 004"), /*#__PURE__*/React.createElement("span", null, "Fall 2026"), /*#__PURE__*/React.createElement("span", null, "Case studies: 3")), /*#__PURE__*/React.createElement("h1", {
      className: "kn-hero",
      style: {
        marginTop: 18
      }
    }, "Khang's", /*#__PURE__*/React.createElement("br", null), "field", /*#__PURE__*/React.createElement("br", null), "notes\u2122"), /*#__PURE__*/React.createElement("p", {
      className: "kn-prose",
      style: {
        maxWidth: 440,
        marginTop: 18
      }
    }, "A UX + business analytics student at Purdue, collecting evidence on how people actually use things \u2014 then designing what comes next."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 14,
        marginTop: 22,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      iconRight: "arrow-right",
      onClick: () => go('work')
    }, "See the index"), /*#__PURE__*/React.createElement(Button, {
      variant: "link",
      onClick: () => go('about')
    }, "About me")), /*#__PURE__*/React.createElement(Ticket, {
      lines: ['West Lafayette', 'Indiana', 'Class of 2027'],
      stub: "0326",
      style: {
        position: 'absolute',
        right: 20,
        top: 70
      },
      tilt: -10
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        right: 40,
        top: 200
      }
    }, /*#__PURE__*/React.createElement(Sticker, {
      shape: "burst",
      color: "tomato",
      size: 86,
      tilt: 12
    }, "Open to intern"))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        minHeight: 460
      }
    }, /*#__PURE__*/React.createElement(Photo, {
      frame: "vintage",
      ratio: "4/5",
      tilt: 3,
      width: "78%",
      placeholder: "portrait of Khang",
      style: {
        marginLeft: '14%'
      }
    }), /*#__PURE__*/React.createElement(NoteList, {
      title: "Currently:",
      items: [{
        label: 'UX intern hunt',
        done: true
      }, 'Learning dbt', 'Sketching daily', 'Too much boba'],
      width: 190,
      tilt: -6,
      style: {
        position: 'absolute',
        left: -10,
        bottom: -10
      }
    })));
  }
  function SkillKey() {
    const {
      skills
    } = window.KN_DATA;
    return /*#__PURE__*/React.createElement("section", {
      style: {
        padding: '24px 0 40px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "kn-label"
    }, "Field guide key"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 16,
        marginTop: 20
      }
    }, skills.map(([c, s, t], i) => /*#__PURE__*/React.createElement(Sticker, {
      key: t,
      color: c,
      shape: s,
      size: s === 'star' || s === 'triangle' ? 120 : 96,
      tilt: [-6, 4, -3, 8, -4][i]
    }, t))));
  }
  function IndexRow({
    p,
    go
  }) {
    return /*#__PURE__*/React.createElement("article", {
      onClick: () => go('case', p.id),
      style: {
        display: 'grid',
        gridTemplateColumns: '200px minmax(0,1.3fr) minmax(0,1fr) 120px',
        gap: 32,
        padding: '30px 0',
        borderBottom: '1.5px solid var(--ink-900)',
        cursor: 'pointer',
        alignItems: 'start'
      }
    }, /*#__PURE__*/React.createElement(Photo, {
      ratio: "4/3",
      tilt: p.n === '02' ? 2 : -2,
      placeholder: p.title
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 13
      }
    }, p.n), /*#__PURE__*/React.createElement("h3", {
      className: "kn-hero",
      style: {
        fontSize: 34,
        marginTop: 4
      }
    }, p.title), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 14,
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        fontWeight: 700,
        margin: '8px 0 12px',
        textTransform: 'uppercase'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        gap: 4,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "map-pin",
      weight: "fill",
      size: 14
    }), /*#__PURE__*/React.createElement("u", null, p.place)), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        gap: 4,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "pencil-simple",
      size: 14
    }), /*#__PURE__*/React.createElement("u", null, p.handle))), /*#__PURE__*/React.createElement("p", {
      className: "kn-body",
      style: {
        margin: 0
      }
    }, p.blurb), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        marginTop: 14
      }
    }, p.stickers.map(([c, t]) => /*#__PURE__*/React.createElement(Tag, {
      key: t,
      color: c
    }, t)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontWeight: 700,
        fontSize: 13,
        marginBottom: 10
      }
    }, "Field notes:"), /*#__PURE__*/React.createElement("ul", {
      style: {
        margin: 0,
        paddingLeft: 16,
        fontFamily: 'var(--font-mono)',
        fontSize: 12.5,
        lineHeight: 1.8
      }
    }, p.notes.map(n => /*#__PURE__*/React.createElement("li", {
      key: n
    }, n)))), /*#__PURE__*/React.createElement(ScoreBadge, {
      label: p.scoreLabel,
      value: p.score,
      size: 96
    }));
  }
  function TheIndex({
    go
  }) {
    return /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        borderTop: '1.5px solid var(--ink-900)',
        borderBottom: '1.5px solid var(--ink-900)',
        padding: '12px 0',
        fontFamily: 'var(--font-mono)',
        fontSize: 12
      }
    }, /*#__PURE__*/React.createElement("b", {
      style: {
        letterSpacing: '.08em'
      }
    }, "THE INDEX"), /*#__PURE__*/React.createElement("span", null, "\u2733Ranked by a highly qualified team of one ", /*#__PURE__*/React.createElement("u", null, "(me)"))), window.KN_DATA.projects.map(p => /*#__PURE__*/React.createElement(IndexRow, {
      key: p.id,
      p: p,
      go: go
    })));
  }
  function CoffeeCTA({
    go
  }) {
    return /*#__PURE__*/React.createElement("section", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1.3fr) minmax(0,1fr)',
        gap: 40,
        marginTop: 56,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(PaperCard, {
      tone: "peach",
      torn: true,
      tilt: -1
    }, /*#__PURE__*/React.createElement("h2", {
      className: "kn-h2"
    }, "Good data is meant to be shared."), /*#__PURE__*/React.createElement("p", {
      className: "kn-body",
      style: {
        color: 'var(--ink-900)',
        maxWidth: 420
      }
    }, "Notes on research methods, SQL tricks, and little UX things I notice on campus."), /*#__PURE__*/React.createElement(Button, {
      variant: "link",
      iconRight: "arrow-right",
      onClick: () => go('notes')
    }, "Read notes")), /*#__PURE__*/React.createElement(PaperCard, {
      tone: "mustard",
      tape: true,
      tilt: 2
    }, /*#__PURE__*/React.createElement("div", {
      className: "kn-h2",
      style: {
        fontSize: 30
      }
    }, "Grab a coffee?"), /*#__PURE__*/React.createElement("p", {
      className: "kn-body",
      style: {
        fontSize: 12,
        color: 'var(--ink-900)'
      }
    }, "Recruiters, classmates, curious humans \u2014 say hi."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        alignItems: 'flex-end'
      }
    }, /*#__PURE__*/React.createElement(Input, {
      placeholder: "your email",
      style: {
        flex: 1
      }
    }), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      onClick: () => go('contact')
    }, "Say hi"))));
  }
  function HomeScreen({
    go
  }) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Hero, {
      go: go
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        margin: '0 calc(-1 * var(--gutter))'
      }
    }, /*#__PURE__*/React.createElement(Marquee, {
      items: ['Research it', 'Sketch it', 'Measure it', 'Ship it', 'Repeat']
    })), /*#__PURE__*/React.createElement(SkillKey, null), /*#__PURE__*/React.createElement(TheIndex, {
      go: go
    }), /*#__PURE__*/React.createElement(CoffeeCTA, {
      go: go
    }));
  }
  window.HomeScreen = HomeScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/data.js
try { (() => {
window.KN_DATA = {
  projects: [{
    id: 'dining',
    n: '01',
    title: 'Dining Hall Index',
    place: 'Purdue Dining',
    handle: 'UX research + SQL',
    blurb: 'Why do 1,204 students line up at the same hall at 12:05? A survey + swipe-data study that reshaped the lunch rush.',
    notes: ['Swipe data from 3 halls', '14 student interviews', 'Heatmap of peak hours', 'New "quiet hours" signage'],
    score: 92,
    scoreLabel: 'Impact',
    stickers: [['cobalt', 'Data study'], ['tomato', 'Shipped']],
    color: 'kraft'
  }, {
    id: 'boilerbook',
    n: '02',
    title: 'BoilerBook Redesign',
    place: 'Course project',
    handle: 'UX design',
    blurb: 'A room-booking flow that took 9 taps and three tabs. I got it down to 3 taps and one very happy library.',
    notes: ['Usability tests with 8 users', 'Task success 52% → 88%', 'Figma prototype', 'SUS 61 → 86'],
    score: 86,
    scoreLabel: 'SUS score',
    stickers: [['pink', 'Fan favorite'], ['mustard', 'Figma']],
    color: 'peach'
  }, {
    id: 'thrift',
    n: '03',
    title: 'Thrift Pricing Dash',
    place: 'Local nonprofit',
    handle: 'Tableau + Python',
    blurb: 'A volunteer-friendly dashboard that tells a thrift store what to mark down — and when.',
    notes: ['2 years of sales cleaned', 'Weekly markdown model', 'Dashboard in Tableau', '+18% sell-through'],
    score: 78,
    scoreLabel: 'Sell-through',
    stickers: [['sage', 'Low ex risk'], ['cobalt', 'Analytics']],
    color: 'sky'
  }],
  skills: [['pink', 'oval', 'User interviews'], ['tomato', 'ticket', 'Prototyping'], ['mustard', 'badge', 'SQL nerd'], ['cobalt', 'star', 'Data viz'], ['sage', 'triangle', 'Clean data']]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.BarChart = __ds_scope.BarChart;

__ds_ns.DonutChart = __ds_scope.DonutChart;

__ds_ns.LineChart = __ds_scope.LineChart;

__ds_ns.Meter = __ds_scope.Meter;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Marquee = __ds_scope.Marquee;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.NoteList = __ds_scope.NoteList;

__ds_ns.PaperCard = __ds_scope.PaperCard;

__ds_ns.Photo = __ds_scope.Photo;

__ds_ns.StickyNote = __ds_scope.StickyNote;

__ds_ns.Tape = __ds_scope.Tape;

__ds_ns.Ticket = __ds_scope.Ticket;

__ds_ns.ScoreBadge = __ds_scope.ScoreBadge;

__ds_ns.Sticker = __ds_scope.Sticker;

})();
