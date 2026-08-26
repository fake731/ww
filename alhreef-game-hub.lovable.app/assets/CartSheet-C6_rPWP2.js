import {
    C as e,
    S as t,
    _ as n,
    b as r,
    f as i,
    h as a,
    i as o,
    m as s,
    r as c,
    s as l,
    t as u,
    u as d,
    v as f,
    w as p,
    x as m,
    y as h,
} from "./index-B149KO5W.js";
function g(e) {
    let t = r({ warn: e?.router === void 0 }),
        n = e?.router || t;
    return h(n.stores.__store, f(e, n));
}
var _ = p(e(), 1),
    v = m(),
    y = (0, _.createContext)(null),
    b = `alhreef-cart`;
function x({ children: e }) {
    let [t, n] = (0, _.useState)([]),
        [r, i] = (0, _.useState)(!1);
    (0, _.useEffect)(() => {
        try {
            let e = window.localStorage.getItem(b);
            e && n(JSON.parse(e));
        } catch {}
        i(!0);
    }, []),
        (0, _.useEffect)(() => {
            r && window.localStorage.setItem(b, JSON.stringify(t));
        }, [t, r]);
    let a = (0, _.useMemo)(() => {
        let e = t
            .map((e) => {
                let t = d.find((t) => t.id === e.id);
                return t ? { product: t, qty: e.qty } : null;
            })
            .filter((e) => e !== null);
        return {
            lines: t,
            items: e,
            count: e.reduce((e, t) => e + t.qty, 0),
            total: e.reduce((e, t) => e + t.qty * t.product.price, 0),
            add: (e) =>
                n((t) =>
                    t.some((t) => t.id === e)
                        ? t.map((t) => (t.id === e ? { ...t, qty: t.qty + 1 } : t))
                        : [...t, { id: e, qty: 1 }]
                ),
            remove: (e) => n((t) => t.filter((t) => t.id !== e)),
            setQty: (e, t) =>
                n((n) => (t <= 0 ? n.filter((t) => t.id !== e) : n.map((n) => (n.id === e ? { ...n, qty: t } : n)))),
            clear: () => n([]),
        };
    }, [t]);
    return (0, v.jsx)(y.Provider, { value: a, children: e });
}
function S() {
    let e = (0, _.useContext)(y);
    if (!e) throw Error(`useCart must be used inside CartProvider`);
    return e;
}
var C = (0, _.createContext)({ openCart: () => {} });
function w() {
    return (0, _.useContext)(C);
}
var T = (...e) =>
        e
            .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
            .join(` `)
            .trim(),
    ee = (e) => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(),
    te = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => (n ? n.toUpperCase() : t.toLowerCase())),
    E = (e) => {
        let t = te(e);
        return t.charAt(0).toUpperCase() + t.slice(1);
    },
    ne = {
        xmlns: `http://www.w3.org/2000/svg`,
        width: 24,
        height: 24,
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: 2,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
    },
    re = (e) => {
        for (let t in e) if (t.startsWith(`aria-`) || t === `role` || t === `title`) return !0;
        return !1;
    },
    ie = (0, _.forwardRef)(
        (
            {
                color: e = `currentColor`,
                size: t = 24,
                strokeWidth: n = 2,
                absoluteStrokeWidth: r,
                className: i = ``,
                children: a,
                iconNode: o,
                ...s
            },
            c
        ) =>
            (0, _.createElement)(
                `svg`,
                {
                    ref: c,
                    ...ne,
                    width: t,
                    height: t,
                    stroke: e,
                    strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
                    className: T(`lucide`, i),
                    ...(!a && !re(s) && { "aria-hidden": `true` }),
                    ...s,
                },
                [...o.map(([e, t]) => (0, _.createElement)(e, t)), ...(Array.isArray(a) ? a : [a])]
            )
    ),
    D = (e, t) => {
        let n = (0, _.forwardRef)(({ className: n, ...r }, i) =>
            (0, _.createElement)(ie, {
                ref: i,
                iconNode: t,
                className: T(`lucide-${ee(E(e))}`, `lucide-${e}`, n),
                ...r,
            })
        );
        return (n.displayName = E(e)), n;
    },
    O = D(`menu`, [
        [`path`, { d: `M4 5h16`, key: `1tepv9` }],
        [`path`, { d: `M4 12h16`, key: `1lakjw` }],
        [`path`, { d: `M4 19h16`, key: `1djgab` }],
    ]),
    ae = D(`minus`, [[`path`, { d: `M5 12h14`, key: `1ays0h` }]]),
    oe = D(`plus`, [
        [`path`, { d: `M5 12h14`, key: `1ays0h` }],
        [`path`, { d: `M12 5v14`, key: `s699le` }],
    ]),
    k = D(`shopping-cart`, [
        [`circle`, { cx: `8`, cy: `21`, r: `1`, key: `jimo8o` }],
        [`circle`, { cx: `19`, cy: `21`, r: `1`, key: `13723u` }],
        [
            `path`,
            { d: `M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12`, key: `9zh506` },
        ],
    ]),
    se = D(`trash-2`, [
        [`path`, { d: `M10 11v6`, key: `nco0om` }],
        [`path`, { d: `M14 11v6`, key: `outv1u` }],
        [`path`, { d: `M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`, key: `miytrc` }],
        [`path`, { d: `M3 6h18`, key: `d0wm0j` }],
        [`path`, { d: `M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`, key: `e791ji` }],
    ]),
    ce = D(`x`, [
        [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
        [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
    ]),
    le = Object.defineProperty,
    ue = (e, t) => le(e, `name`, { value: t, configurable: !0 });
function A(e, t) {
    if (typeof e == `function`) return e(t);
    e != null && (e.current = t);
}
ue(A, `setRef`);
function j(...e) {
    return (t) => {
        let n = !1,
            r = e.map((e) => {
                let r = A(e, t);
                return !n && typeof r == `function` && (n = !0), r;
            });
        if (n)
            return () => {
                for (let t = 0; t < r.length; t++) {
                    let n = r[t];
                    typeof n == `function` ? n() : A(e[t], null);
                }
            };
    };
}
ue(j, `composeRefs`);
function M(...e) {
    return _.useCallback(j(...e), e);
}
ue(M, `useComposedRefs`);
var de = Object.defineProperty,
    N = (e, t) => de(e, `name`, { value: t, configurable: !0 });
function fe(e) {
    let t = _.forwardRef((t, n) => {
        let { children: r, ...i } = t,
            a = null,
            o = !1,
            s = [];
        xe(r) && typeof Te == `function` && (r = Te(r._payload)),
            _.Children.forEach(r, (e) => {
                if (ye(e)) {
                    o = !0;
                    let t = e,
                        n = `child` in t.props ? t.props.child : t.props.children;
                    xe(n) && typeof Te == `function` && (n = Te(n._payload)),
                        (a = ge(t, n)),
                        s.push(a?.props?.children);
                } else s.push(e);
            }),
            a ? (a = _.cloneElement(a, void 0, s)) : !o && _.Children.count(r) === 1 && _.isValidElement(r) && (a = r);
        let c = a ? ve(a) : void 0,
            l = M(n, c);
        if (!a) {
            if (r || r === 0) throw Error(o ? we(e) : Ce(e));
            return r;
        }
        let u = _e(i, a.props ?? {});
        return a.type !== _.Fragment && (u.ref = n ? l : c), _.cloneElement(a, u);
    });
    return (t.displayName = `${e}.Slot`), t;
}
N(fe, `createSlot`);
var pe = fe(`Slot`),
    me = Symbol.for(`radix.slottable`);
function he(e) {
    let t = N((e) => (`child` in e ? e.children(e.child) : e.children), `Slottable`);
    return (t.displayName = `${e}.Slottable`), (t.__radixId = me), t;
}
N(he, `createSlottable`);
var ge = N((e, t) => {
    if (`child` in e.props) {
        let t = e.props.child;
        return _.isValidElement(t) ? _.cloneElement(t, void 0, e.props.children(t.props.children)) : null;
    }
    return _.isValidElement(t) ? t : null;
}, `getSlottableElementFromSlottable`);
function _e(e, t) {
    let n = { ...t };
    for (let r in t) {
        let i = e[r],
            a = t[r];
        /^on[A-Z]/.test(r)
            ? i && a
                ? (n[r] = (...e) => {
                      let t = a(...e);
                      return i(...e), t;
                  })
                : i && (n[r] = i)
            : r === `style`
              ? (n[r] = { ...i, ...a })
              : r === `className` && (n[r] = [i, a].filter(Boolean).join(` `));
    }
    return { ...e, ...n };
}
N(_e, `mergeProps`);
function ve(e) {
    let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
        n = t && `isReactWarning` in t && t.isReactWarning;
    return n
        ? e.ref
        : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
          (n = t && `isReactWarning` in t && t.isReactWarning),
          n ? e.props.ref : e.props.ref || e.ref);
}
N(ve, `getElementRef`);
function ye(e) {
    return _.isValidElement(e) && typeof e.type == `function` && `__radixId` in e.type && e.type.__radixId === me;
}
N(ye, `isSlottable`);
var be = Symbol.for(`react.lazy`);
function xe(e) {
    return typeof e == `object` && !!e && `$$typeof` in e && e.$$typeof === be && `_payload` in e && Se(e._payload);
}
N(xe, `isLazyComponent`);
function Se(e) {
    return typeof e == `object` && !!e && `then` in e;
}
N(Se, `isPromiseLike`);
var Ce = N(
        (e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
        `createSlotError`
    ),
    we = N(
        (e) =>
            `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
        `createSlottableError`
    ),
    Te = _.use;
function Ee(e) {
    var t,
        n,
        r = ``;
    if (typeof e == `string` || typeof e == `number`) r += e;
    else if (typeof e == `object`)
        if (Array.isArray(e)) {
            var i = e.length;
            for (t = 0; t < i; t++) e[t] && (n = Ee(e[t])) && (r && (r += ` `), (r += n));
        } else for (n in e) e[n] && (r && (r += ` `), (r += n));
    return r;
}
function De() {
    for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
        (e = arguments[n]) && (t = Ee(e)) && (r && (r += ` `), (r += t));
    return r;
}
var Oe = (e) => (typeof e == `boolean` ? `${e}` : e === 0 ? `0` : e),
    ke = De,
    Ae = (e, t) => (n) => {
        if (t?.variants == null) return ke(e, n?.class, n?.className);
        let { variants: r, defaultVariants: i } = t,
            a = Object.keys(r).map((e) => {
                let t = n?.[e],
                    a = i?.[e];
                if (t === null) return null;
                let o = Oe(t) || Oe(a);
                return r[e][o];
            }),
            o =
                n &&
                Object.entries(n).reduce((e, t) => {
                    let [n, r] = t;
                    return r === void 0 || (e[n] = r), e;
                }, {});
        return ke(
            e,
            a,
            t?.compoundVariants?.reduce((e, t) => {
                let { class: n, className: r, ...a } = t;
                return Object.entries(a).every((e) => {
                    let [t, n] = e;
                    return Array.isArray(n) ? n.includes({ ...i, ...o }[t]) : { ...i, ...o }[t] === n;
                })
                    ? [...e, n, r]
                    : e;
            }, []),
            n?.class,
            n?.className
        );
    },
    je = (e, t) => {
        let n = Array(e.length + t.length);
        for (let t = 0; t < e.length; t++) n[t] = e[t];
        for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
        return n;
    },
    Me = (e, t) => ({ classGroupId: e, validator: t }),
    Ne = (e = new Map(), t = null, n) => ({ nextPart: e, validators: t, classGroupId: n }),
    Pe = `-`,
    Fe = [],
    Ie = `arbitrary..`,
    Le = (e) => {
        let t = Be(e),
            { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
        return {
            getClassGroupId: (e) => {
                if (e.startsWith(`[`) && e.endsWith(`]`)) return ze(e);
                let n = e.split(Pe);
                return Re(n, +(n[0] === `` && n.length > 1), t);
            },
            getConflictingClassGroupIds: (e, t) => {
                if (t) {
                    let t = r[e],
                        i = n[e];
                    return t ? (i ? je(i, t) : t) : i || Fe;
                }
                return n[e] || Fe;
            },
        };
    },
    Re = (e, t, n) => {
        if (e.length - t === 0) return n.classGroupId;
        let r = e[t],
            i = n.nextPart.get(r);
        if (i) {
            let n = Re(e, t + 1, i);
            if (n) return n;
        }
        let a = n.validators;
        if (a === null) return;
        let o = t === 0 ? e.join(Pe) : e.slice(t).join(Pe),
            s = a.length;
        for (let e = 0; e < s; e++) {
            let t = a[e];
            if (t.validator(o)) return t.classGroupId;
        }
    },
    ze = (e) =>
        e.slice(1, -1).indexOf(`:`) === -1
            ? void 0
            : (() => {
                  let t = e.slice(1, -1),
                      n = t.indexOf(`:`),
                      r = t.slice(0, n);
                  return r ? Ie + r : void 0;
              })(),
    Be = (e) => {
        let { theme: t, classGroups: n } = e;
        return Ve(n, t);
    },
    Ve = (e, t) => {
        let n = Ne();
        for (let r in e) {
            let i = e[r];
            He(i, n, r, t);
        }
        return n;
    },
    He = (e, t, n, r) => {
        let i = e.length;
        for (let a = 0; a < i; a++) {
            let i = e[a];
            Ue(i, t, n, r);
        }
    },
    Ue = (e, t, n, r) => {
        if (typeof e == `string`) {
            We(e, t, n);
            return;
        }
        if (typeof e == `function`) {
            Ge(e, t, n, r);
            return;
        }
        Ke(e, t, n, r);
    },
    We = (e, t, n) => {
        let r = e === `` ? t : qe(t, e);
        r.classGroupId = n;
    },
    Ge = (e, t, n, r) => {
        if (Je(e)) {
            He(e(r), t, n, r);
            return;
        }
        t.validators === null && (t.validators = []), t.validators.push(Me(n, e));
    },
    Ke = (e, t, n, r) => {
        let i = Object.entries(e),
            a = i.length;
        for (let e = 0; e < a; e++) {
            let [a, o] = i[e];
            He(o, qe(t, a), n, r);
        }
    },
    qe = (e, t) => {
        let n = e,
            r = t.split(Pe),
            i = r.length;
        for (let e = 0; e < i; e++) {
            let t = r[e],
                i = n.nextPart.get(t);
            i || ((i = Ne()), n.nextPart.set(t, i)), (n = i);
        }
        return n;
    },
    Je = (e) => `isThemeGetter` in e && e.isThemeGetter === !0,
    Ye = (e) => {
        if (e < 1) return { get: () => void 0, set: () => {} };
        let t = 0,
            n = Object.create(null),
            r = Object.create(null),
            i = (i, a) => {
                (n[i] = a), t++, t > e && ((t = 0), (r = n), (n = Object.create(null)));
            };
        return {
            get(e) {
                let t = n[e];
                if (t !== void 0) return t;
                if ((t = r[e]) !== void 0) return i(e, t), t;
            },
            set(e, t) {
                e in n ? (n[e] = t) : i(e, t);
            },
        };
    },
    Xe = `!`,
    Ze = `:`,
    Qe = [],
    $e = (e, t, n, r, i) => ({
        modifiers: e,
        hasImportantModifier: t,
        baseClassName: n,
        maybePostfixModifierPosition: r,
        isExternal: i,
    }),
    et = (e) => {
        let { prefix: t, experimentalParseClassName: n } = e,
            r = (e) => {
                let t = [],
                    n = 0,
                    r = 0,
                    i = 0,
                    a,
                    o = e.length;
                for (let s = 0; s < o; s++) {
                    let o = e[s];
                    if (n === 0 && r === 0) {
                        if (o === Ze) {
                            t.push(e.slice(i, s)), (i = s + 1);
                            continue;
                        }
                        if (o === `/`) {
                            a = s;
                            continue;
                        }
                    }
                    o === `[` ? n++ : o === `]` ? n-- : o === `(` ? r++ : o === `)` && r--;
                }
                let s = t.length === 0 ? e : e.slice(i),
                    c = s,
                    l = !1;
                s.endsWith(Xe) ? ((c = s.slice(0, -1)), (l = !0)) : s.startsWith(Xe) && ((c = s.slice(1)), (l = !0));
                let u = a && a > i ? a - i : void 0;
                return $e(t, l, c, u);
            };
        if (t) {
            let e = t + Ze,
                n = r;
            r = (t) => (t.startsWith(e) ? n(t.slice(e.length)) : $e(Qe, !1, t, void 0, !0));
        }
        if (n) {
            let e = r;
            r = (t) => n({ className: t, parseClassName: e });
        }
        return r;
    },
    tt = (e) => {
        let t = new Map();
        return (
            e.orderSensitiveModifiers.forEach((e, n) => {
                t.set(e, 1e6 + n);
            }),
            (e) => {
                let n = [],
                    r = [];
                for (let i = 0; i < e.length; i++) {
                    let a = e[i],
                        o = a[0] === `[`,
                        s = t.has(a);
                    o || s ? (r.length > 0 && (r.sort(), n.push(...r), (r = [])), n.push(a)) : r.push(a);
                }
                return r.length > 0 && (r.sort(), n.push(...r)), n;
            }
        );
    },
    nt = (e) => ({
        cache: Ye(e.cacheSize),
        parseClassName: et(e),
        sortModifiers: tt(e),
        postfixLookupClassGroupIds: rt(e),
        ...Le(e),
    }),
    rt = (e) => {
        let t = Object.create(null),
            n = e.postfixLookupClassGroups;
        if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
        return t;
    },
    it = /\s+/,
    at = (e, t) => {
        let {
                parseClassName: n,
                getClassGroupId: r,
                getConflictingClassGroupIds: i,
                sortModifiers: a,
                postfixLookupClassGroupIds: o,
            } = t,
            s = [],
            c = e.trim().split(it),
            l = ``;
        for (let e = c.length - 1; e >= 0; --e) {
            let t = c[e],
                {
                    isExternal: u,
                    modifiers: d,
                    hasImportantModifier: f,
                    baseClassName: p,
                    maybePostfixModifierPosition: m,
                } = n(t);
            if (u) {
                l = t + (l.length > 0 ? ` ` + l : l);
                continue;
            }
            let h = !!m,
                g;
            if (h) {
                g = r(p.substring(0, m));
                let e = g && o[g] ? r(p) : void 0;
                e && e !== g && ((g = e), (h = !1));
            } else g = r(p);
            if (!g) {
                if (!h) {
                    l = t + (l.length > 0 ? ` ` + l : l);
                    continue;
                }
                if (((g = r(p)), !g)) {
                    l = t + (l.length > 0 ? ` ` + l : l);
                    continue;
                }
                h = !1;
            }
            let _ = d.length === 0 ? `` : d.length === 1 ? d[0] : a(d).join(`:`),
                v = f ? _ + Xe : _,
                y = v + g;
            if (s.indexOf(y) > -1) continue;
            s.push(y);
            let b = i(g, h);
            for (let e = 0; e < b.length; ++e) {
                let t = b[e];
                s.push(v + t);
            }
            l = t + (l.length > 0 ? ` ` + l : l);
        }
        return l;
    },
    ot = (...e) => {
        let t = 0,
            n,
            r,
            i = ``;
        for (; t < e.length; ) (n = e[t++]) && (r = st(n)) && (i && (i += ` `), (i += r));
        return i;
    },
    st = (e) => {
        if (typeof e == `string`) return e;
        let t,
            n = ``;
        for (let r = 0; r < e.length; r++) e[r] && (t = st(e[r])) && (n && (n += ` `), (n += t));
        return n;
    },
    ct = (e, ...t) => {
        let n,
            r,
            i,
            a,
            o = (o) => ((n = nt(t.reduce((e, t) => t(e), e()))), (r = n.cache.get), (i = n.cache.set), (a = s), s(o)),
            s = (e) => {
                let t = r(e);
                if (t) return t;
                let a = at(e, n);
                return i(e, a), a;
            };
        return (a = o), (...e) => a(ot(...e));
    },
    lt = [],
    P = (e) => {
        let t = (t) => t[e] || lt;
        return (t.isThemeGetter = !0), t;
    },
    ut = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
    dt = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
    ft = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
    pt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    mt =
        /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
    ht = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
    gt = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    _t = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    F = (e) => ft.test(e),
    I = (e) => !!e && !Number.isNaN(Number(e)),
    L = (e) => !!e && Number.isInteger(Number(e)),
    vt = (e) => e.endsWith(`%`) && I(e.slice(0, -1)),
    R = (e) => pt.test(e),
    yt = () => !0,
    bt = (e) => mt.test(e) && !ht.test(e),
    xt = () => !1,
    St = (e) => gt.test(e),
    Ct = (e) => _t.test(e),
    wt = (e) => !z(e) && !V(e),
    Tt = (e) =>
        e.startsWith(`@container`) &&
        ((e[10] === `/` && e[11] !== void 0) ||
            (e[11] === `s` && e[16] !== void 0 && e.startsWith(`-size/`, 10)) ||
            (e[11] === `n` && e[18] !== void 0 && e.startsWith(`-normal/`, 10))),
    Et = (e) => H(e, Ht, xt),
    z = (e) => ut.test(e),
    B = (e) => H(e, Ut, bt),
    Dt = (e) => H(e, Wt, I),
    Ot = (e) => H(e, Kt, yt),
    kt = (e) => H(e, Gt, xt),
    At = (e) => H(e, Bt, xt),
    jt = (e) => H(e, Vt, Ct),
    Mt = (e) => H(e, qt, St),
    V = (e) => dt.test(e),
    Nt = (e) => U(e, Ut),
    Pt = (e) => U(e, Gt),
    Ft = (e) => U(e, Bt),
    It = (e) => U(e, Ht),
    Lt = (e) => U(e, Vt),
    Rt = (e) => U(e, qt, !0),
    zt = (e) => U(e, Kt, !0),
    H = (e, t, n) => {
        let r = ut.exec(e);
        return r ? (r[1] ? t(r[1]) : n(r[2])) : !1;
    },
    U = (e, t, n = !1) => {
        let r = dt.exec(e);
        return r ? (r[1] ? t(r[1]) : n) : !1;
    },
    Bt = (e) => e === `position` || e === `percentage`,
    Vt = (e) => e === `image` || e === `url`,
    Ht = (e) => e === `length` || e === `size` || e === `bg-size`,
    Ut = (e) => e === `length`,
    Wt = (e) => e === `number`,
    Gt = (e) => e === `family-name`,
    Kt = (e) => e === `number` || e === `weight`,
    qt = (e) => e === `shadow`,
    Jt = ct(() => {
        let e = P(`color`),
            t = P(`font`),
            n = P(`text`),
            r = P(`font-weight`),
            i = P(`tracking`),
            a = P(`leading`),
            o = P(`breakpoint`),
            s = P(`container`),
            c = P(`spacing`),
            l = P(`radius`),
            u = P(`shadow`),
            d = P(`inset-shadow`),
            f = P(`text-shadow`),
            p = P(`drop-shadow`),
            m = P(`blur`),
            h = P(`perspective`),
            g = P(`aspect`),
            _ = P(`ease`),
            v = P(`animate`),
            y = () => [`auto`, `avoid`, `all`, `avoid-page`, `page`, `left`, `right`, `column`],
            b = () => [
                `center`,
                `top`,
                `bottom`,
                `left`,
                `right`,
                `top-left`,
                `left-top`,
                `top-right`,
                `right-top`,
                `bottom-right`,
                `right-bottom`,
                `bottom-left`,
                `left-bottom`,
            ],
            x = () => [...b(), V, z],
            S = () => [`auto`, `hidden`, `clip`, `visible`, `scroll`],
            C = () => [`auto`, `contain`, `none`],
            w = () => [V, z, c],
            T = () => [F, `full`, `auto`, ...w()],
            ee = () => [L, `none`, `subgrid`, V, z],
            te = () => [`auto`, { span: [`full`, L, V, z] }, L, V, z],
            E = () => [L, `auto`, V, z],
            ne = () => [`auto`, `min`, `max`, `fr`, V, z],
            re = () => [
                `start`,
                `end`,
                `center`,
                `between`,
                `around`,
                `evenly`,
                `stretch`,
                `baseline`,
                `center-safe`,
                `end-safe`,
            ],
            ie = () => [`start`, `end`, `center`, `stretch`, `center-safe`, `end-safe`],
            D = () => [`auto`, ...w()],
            O = () => [F, `auto`, `full`, `dvw`, `dvh`, `lvw`, `lvh`, `svw`, `svh`, `min`, `max`, `fit`, ...w()],
            ae = () => [F, `screen`, `full`, `dvw`, `lvw`, `svw`, `min`, `max`, `fit`, ...w()],
            oe = () => [F, `screen`, `full`, `lh`, `dvh`, `lvh`, `svh`, `min`, `max`, `fit`, ...w()],
            k = () => [e, V, z],
            se = () => [...b(), Ft, At, { position: [V, z] }],
            ce = () => [`no-repeat`, { repeat: [``, `x`, `y`, `space`, `round`] }],
            le = () => [`auto`, `cover`, `contain`, It, Et, { size: [V, z] }],
            ue = () => [vt, Nt, B],
            A = () => [``, `none`, `full`, l, V, z],
            j = () => [``, I, Nt, B],
            M = () => [`solid`, `dashed`, `dotted`, `double`],
            de = () => [
                `normal`,
                `multiply`,
                `screen`,
                `overlay`,
                `darken`,
                `lighten`,
                `color-dodge`,
                `color-burn`,
                `hard-light`,
                `soft-light`,
                `difference`,
                `exclusion`,
                `hue`,
                `saturation`,
                `color`,
                `luminosity`,
            ],
            N = () => [I, vt, Ft, At],
            fe = () => [``, `none`, m, V, z],
            pe = () => [`none`, I, V, z],
            me = () => [`none`, I, V, z],
            he = () => [I, V, z],
            ge = () => [F, `full`, ...w()];
        return {
            cacheSize: 500,
            theme: {
                animate: [`spin`, `ping`, `pulse`, `bounce`],
                aspect: [`video`],
                blur: [R],
                breakpoint: [R],
                color: [yt],
                container: [R],
                "drop-shadow": [R],
                ease: [`in`, `out`, `in-out`],
                font: [wt],
                "font-weight": [
                    `thin`,
                    `extralight`,
                    `light`,
                    `normal`,
                    `medium`,
                    `semibold`,
                    `bold`,
                    `extrabold`,
                    `black`,
                ],
                "inset-shadow": [R],
                leading: [`none`, `tight`, `snug`, `normal`, `relaxed`, `loose`],
                perspective: [`dramatic`, `near`, `normal`, `midrange`, `distant`, `none`],
                radius: [R],
                shadow: [R],
                spacing: [`px`, I],
                text: [R],
                "text-shadow": [R],
                tracking: [`tighter`, `tight`, `normal`, `wide`, `wider`, `widest`],
            },
            classGroups: {
                aspect: [{ aspect: [`auto`, `square`, F, z, V, g] }],
                container: [`container`],
                "container-type": [{ "@container": [``, `normal`, `size`, V, z] }],
                "container-named": [Tt],
                columns: [{ columns: [I, z, V, s] }],
                "break-after": [{ "break-after": y() }],
                "break-before": [{ "break-before": y() }],
                "break-inside": [{ "break-inside": [`auto`, `avoid`, `avoid-page`, `avoid-column`] }],
                "box-decoration": [{ "box-decoration": [`slice`, `clone`] }],
                box: [{ box: [`border`, `content`] }],
                display: [
                    `block`,
                    `inline-block`,
                    `inline`,
                    `flex`,
                    `inline-flex`,
                    `table`,
                    `inline-table`,
                    `table-caption`,
                    `table-cell`,
                    `table-column`,
                    `table-column-group`,
                    `table-footer-group`,
                    `table-header-group`,
                    `table-row-group`,
                    `table-row`,
                    `flow-root`,
                    `grid`,
                    `inline-grid`,
                    `contents`,
                    `list-item`,
                    `hidden`,
                ],
                sr: [`sr-only`, `not-sr-only`],
                float: [{ float: [`right`, `left`, `none`, `start`, `end`] }],
                clear: [{ clear: [`left`, `right`, `both`, `none`, `start`, `end`] }],
                isolation: [`isolate`, `isolation-auto`],
                "object-fit": [{ object: [`contain`, `cover`, `fill`, `none`, `scale-down`] }],
                "object-position": [{ object: x() }],
                overflow: [{ overflow: S() }],
                "overflow-x": [{ "overflow-x": S() }],
                "overflow-y": [{ "overflow-y": S() }],
                overscroll: [{ overscroll: C() }],
                "overscroll-x": [{ "overscroll-x": C() }],
                "overscroll-y": [{ "overscroll-y": C() }],
                position: [`static`, `fixed`, `absolute`, `relative`, `sticky`],
                inset: [{ inset: T() }],
                "inset-x": [{ "inset-x": T() }],
                "inset-y": [{ "inset-y": T() }],
                start: [{ "inset-s": T(), start: T() }],
                end: [{ "inset-e": T(), end: T() }],
                "inset-bs": [{ "inset-bs": T() }],
                "inset-be": [{ "inset-be": T() }],
                top: [{ top: T() }],
                right: [{ right: T() }],
                bottom: [{ bottom: T() }],
                left: [{ left: T() }],
                visibility: [`visible`, `invisible`, `collapse`],
                z: [{ z: [L, `auto`, V, z] }],
                basis: [{ basis: [F, `full`, `auto`, s, ...w()] }],
                "flex-direction": [{ flex: [`row`, `row-reverse`, `col`, `col-reverse`] }],
                "flex-wrap": [{ flex: [`nowrap`, `wrap`, `wrap-reverse`] }],
                flex: [{ flex: [I, F, `auto`, `initial`, `none`, z] }],
                grow: [{ grow: [``, I, V, z] }],
                shrink: [{ shrink: [``, I, V, z] }],
                order: [{ order: [L, `first`, `last`, `none`, V, z] }],
                "grid-cols": [{ "grid-cols": ee() }],
                "col-start-end": [{ col: te() }],
                "col-start": [{ "col-start": E() }],
                "col-end": [{ "col-end": E() }],
                "grid-rows": [{ "grid-rows": ee() }],
                "row-start-end": [{ row: te() }],
                "row-start": [{ "row-start": E() }],
                "row-end": [{ "row-end": E() }],
                "grid-flow": [{ "grid-flow": [`row`, `col`, `dense`, `row-dense`, `col-dense`] }],
                "auto-cols": [{ "auto-cols": ne() }],
                "auto-rows": [{ "auto-rows": ne() }],
                gap: [{ gap: w() }],
                "gap-x": [{ "gap-x": w() }],
                "gap-y": [{ "gap-y": w() }],
                "justify-content": [{ justify: [...re(), `normal`] }],
                "justify-items": [{ "justify-items": [...ie(), `normal`] }],
                "justify-self": [{ "justify-self": [`auto`, ...ie()] }],
                "align-content": [{ content: [`normal`, ...re()] }],
                "align-items": [{ items: [...ie(), { baseline: [``, `last`] }] }],
                "align-self": [{ self: [`auto`, ...ie(), { baseline: [``, `last`] }] }],
                "place-content": [{ "place-content": re() }],
                "place-items": [{ "place-items": [...ie(), `baseline`] }],
                "place-self": [{ "place-self": [`auto`, ...ie()] }],
                p: [{ p: w() }],
                px: [{ px: w() }],
                py: [{ py: w() }],
                ps: [{ ps: w() }],
                pe: [{ pe: w() }],
                pbs: [{ pbs: w() }],
                pbe: [{ pbe: w() }],
                pt: [{ pt: w() }],
                pr: [{ pr: w() }],
                pb: [{ pb: w() }],
                pl: [{ pl: w() }],
                m: [{ m: D() }],
                mx: [{ mx: D() }],
                my: [{ my: D() }],
                ms: [{ ms: D() }],
                me: [{ me: D() }],
                mbs: [{ mbs: D() }],
                mbe: [{ mbe: D() }],
                mt: [{ mt: D() }],
                mr: [{ mr: D() }],
                mb: [{ mb: D() }],
                ml: [{ ml: D() }],
                "space-x": [{ "space-x": w() }],
                "space-x-reverse": [`space-x-reverse`],
                "space-y": [{ "space-y": w() }],
                "space-y-reverse": [`space-y-reverse`],
                size: [{ size: O() }],
                "inline-size": [{ inline: [`auto`, ...ae()] }],
                "min-inline-size": [{ "min-inline": [`auto`, ...ae()] }],
                "max-inline-size": [{ "max-inline": [`none`, ...ae()] }],
                "block-size": [{ block: [`auto`, ...oe()] }],
                "min-block-size": [{ "min-block": [`auto`, ...oe()] }],
                "max-block-size": [{ "max-block": [`none`, ...oe()] }],
                w: [{ w: [s, `screen`, ...O()] }],
                "min-w": [{ "min-w": [s, `screen`, `none`, ...O()] }],
                "max-w": [{ "max-w": [s, `screen`, `none`, `prose`, { screen: [o] }, ...O()] }],
                h: [{ h: [`screen`, `lh`, ...O()] }],
                "min-h": [{ "min-h": [`screen`, `lh`, `none`, ...O()] }],
                "max-h": [{ "max-h": [`screen`, `lh`, ...O()] }],
                "font-size": [{ text: [`base`, n, Nt, B] }],
                "font-smoothing": [`antialiased`, `subpixel-antialiased`],
                "font-style": [`italic`, `not-italic`],
                "font-weight": [{ font: [r, zt, Ot] }],
                "font-stretch": [
                    {
                        "font-stretch": [
                            `ultra-condensed`,
                            `extra-condensed`,
                            `condensed`,
                            `semi-condensed`,
                            `normal`,
                            `semi-expanded`,
                            `expanded`,
                            `extra-expanded`,
                            `ultra-expanded`,
                            vt,
                            z,
                        ],
                    },
                ],
                "font-family": [{ font: [Pt, kt, t] }],
                "font-features": [{ "font-features": [z] }],
                "fvn-normal": [`normal-nums`],
                "fvn-ordinal": [`ordinal`],
                "fvn-slashed-zero": [`slashed-zero`],
                "fvn-figure": [`lining-nums`, `oldstyle-nums`],
                "fvn-spacing": [`proportional-nums`, `tabular-nums`],
                "fvn-fraction": [`diagonal-fractions`, `stacked-fractions`],
                tracking: [{ tracking: [i, V, z] }],
                "line-clamp": [{ "line-clamp": [I, `none`, V, Dt] }],
                leading: [{ leading: [a, ...w()] }],
                "list-image": [{ "list-image": [`none`, V, z] }],
                "list-style-position": [{ list: [`inside`, `outside`] }],
                "list-style-type": [{ list: [`disc`, `decimal`, `none`, V, z] }],
                "text-alignment": [{ text: [`left`, `center`, `right`, `justify`, `start`, `end`] }],
                "placeholder-color": [{ placeholder: k() }],
                "text-color": [{ text: k() }],
                "text-decoration": [`underline`, `overline`, `line-through`, `no-underline`],
                "text-decoration-style": [{ decoration: [...M(), `wavy`] }],
                "text-decoration-thickness": [{ decoration: [I, `from-font`, `auto`, V, B] }],
                "text-decoration-color": [{ decoration: k() }],
                "underline-offset": [{ "underline-offset": [I, `auto`, V, z] }],
                "text-transform": [`uppercase`, `lowercase`, `capitalize`, `normal-case`],
                "text-overflow": [`truncate`, `text-ellipsis`, `text-clip`],
                "text-wrap": [{ text: [`wrap`, `nowrap`, `balance`, `pretty`] }],
                indent: [{ indent: w() }],
                "tab-size": [{ tab: [L, V, z] }],
                "vertical-align": [
                    { align: [`baseline`, `top`, `middle`, `bottom`, `text-top`, `text-bottom`, `sub`, `super`, V, z] },
                ],
                whitespace: [{ whitespace: [`normal`, `nowrap`, `pre`, `pre-line`, `pre-wrap`, `break-spaces`] }],
                break: [{ break: [`normal`, `words`, `all`, `keep`] }],
                wrap: [{ wrap: [`break-word`, `anywhere`, `normal`] }],
                hyphens: [{ hyphens: [`none`, `manual`, `auto`] }],
                content: [{ content: [`none`, V, z] }],
                "bg-attachment": [{ bg: [`fixed`, `local`, `scroll`] }],
                "bg-clip": [{ "bg-clip": [`border`, `padding`, `content`, `text`] }],
                "bg-origin": [{ "bg-origin": [`border`, `padding`, `content`] }],
                "bg-position": [{ bg: se() }],
                "bg-repeat": [{ bg: ce() }],
                "bg-size": [{ bg: le() }],
                "bg-image": [
                    {
                        bg: [
                            `none`,
                            {
                                linear: [{ to: [`t`, `tr`, `r`, `br`, `b`, `bl`, `l`, `tl`] }, L, V, z],
                                radial: [``, V, z],
                                conic: [L, V, z],
                            },
                            Lt,
                            jt,
                        ],
                    },
                ],
                "bg-color": [{ bg: k() }],
                "gradient-from-pos": [{ from: ue() }],
                "gradient-via-pos": [{ via: ue() }],
                "gradient-to-pos": [{ to: ue() }],
                "gradient-from": [{ from: k() }],
                "gradient-via": [{ via: k() }],
                "gradient-to": [{ to: k() }],
                rounded: [{ rounded: A() }],
                "rounded-s": [{ "rounded-s": A() }],
                "rounded-e": [{ "rounded-e": A() }],
                "rounded-t": [{ "rounded-t": A() }],
                "rounded-r": [{ "rounded-r": A() }],
                "rounded-b": [{ "rounded-b": A() }],
                "rounded-l": [{ "rounded-l": A() }],
                "rounded-ss": [{ "rounded-ss": A() }],
                "rounded-se": [{ "rounded-se": A() }],
                "rounded-ee": [{ "rounded-ee": A() }],
                "rounded-es": [{ "rounded-es": A() }],
                "rounded-tl": [{ "rounded-tl": A() }],
                "rounded-tr": [{ "rounded-tr": A() }],
                "rounded-br": [{ "rounded-br": A() }],
                "rounded-bl": [{ "rounded-bl": A() }],
                "border-w": [{ border: j() }],
                "border-w-x": [{ "border-x": j() }],
                "border-w-y": [{ "border-y": j() }],
                "border-w-s": [{ "border-s": j() }],
                "border-w-e": [{ "border-e": j() }],
                "border-w-bs": [{ "border-bs": j() }],
                "border-w-be": [{ "border-be": j() }],
                "border-w-t": [{ "border-t": j() }],
                "border-w-r": [{ "border-r": j() }],
                "border-w-b": [{ "border-b": j() }],
                "border-w-l": [{ "border-l": j() }],
                "divide-x": [{ "divide-x": j() }],
                "divide-x-reverse": [`divide-x-reverse`],
                "divide-y": [{ "divide-y": j() }],
                "divide-y-reverse": [`divide-y-reverse`],
                "border-style": [{ border: [...M(), `hidden`, `none`] }],
                "divide-style": [{ divide: [...M(), `hidden`, `none`] }],
                "border-color": [{ border: k() }],
                "border-color-x": [{ "border-x": k() }],
                "border-color-y": [{ "border-y": k() }],
                "border-color-s": [{ "border-s": k() }],
                "border-color-e": [{ "border-e": k() }],
                "border-color-bs": [{ "border-bs": k() }],
                "border-color-be": [{ "border-be": k() }],
                "border-color-t": [{ "border-t": k() }],
                "border-color-r": [{ "border-r": k() }],
                "border-color-b": [{ "border-b": k() }],
                "border-color-l": [{ "border-l": k() }],
                "divide-color": [{ divide: k() }],
                "outline-style": [{ outline: [...M(), `none`, `hidden`] }],
                "outline-offset": [{ "outline-offset": [I, V, z] }],
                "outline-w": [{ outline: [``, I, Nt, B] }],
                "outline-color": [{ outline: k() }],
                shadow: [{ shadow: [``, `none`, u, Rt, Mt] }],
                "shadow-color": [{ shadow: k() }],
                "inset-shadow": [{ "inset-shadow": [`none`, d, Rt, Mt] }],
                "inset-shadow-color": [{ "inset-shadow": k() }],
                "ring-w": [{ ring: j() }],
                "ring-w-inset": [`ring-inset`],
                "ring-color": [{ ring: k() }],
                "ring-offset-w": [{ "ring-offset": [I, B] }],
                "ring-offset-color": [{ "ring-offset": k() }],
                "inset-ring-w": [{ "inset-ring": j() }],
                "inset-ring-color": [{ "inset-ring": k() }],
                "text-shadow": [{ "text-shadow": [`none`, f, Rt, Mt] }],
                "text-shadow-color": [{ "text-shadow": k() }],
                opacity: [{ opacity: [I, V, z] }],
                "mix-blend": [{ "mix-blend": [...de(), `plus-darker`, `plus-lighter`] }],
                "bg-blend": [{ "bg-blend": de() }],
                "mask-clip": [
                    { "mask-clip": [`border`, `padding`, `content`, `fill`, `stroke`, `view`] },
                    `mask-no-clip`,
                ],
                "mask-composite": [{ mask: [`add`, `subtract`, `intersect`, `exclude`] }],
                "mask-image-linear-pos": [{ "mask-linear": [I] }],
                "mask-image-linear-from-pos": [{ "mask-linear-from": N() }],
                "mask-image-linear-to-pos": [{ "mask-linear-to": N() }],
                "mask-image-linear-from-color": [{ "mask-linear-from": k() }],
                "mask-image-linear-to-color": [{ "mask-linear-to": k() }],
                "mask-image-t-from-pos": [{ "mask-t-from": N() }],
                "mask-image-t-to-pos": [{ "mask-t-to": N() }],
                "mask-image-t-from-color": [{ "mask-t-from": k() }],
                "mask-image-t-to-color": [{ "mask-t-to": k() }],
                "mask-image-r-from-pos": [{ "mask-r-from": N() }],
                "mask-image-r-to-pos": [{ "mask-r-to": N() }],
                "mask-image-r-from-color": [{ "mask-r-from": k() }],
                "mask-image-r-to-color": [{ "mask-r-to": k() }],
                "mask-image-b-from-pos": [{ "mask-b-from": N() }],
                "mask-image-b-to-pos": [{ "mask-b-to": N() }],
                "mask-image-b-from-color": [{ "mask-b-from": k() }],
                "mask-image-b-to-color": [{ "mask-b-to": k() }],
                "mask-image-l-from-pos": [{ "mask-l-from": N() }],
                "mask-image-l-to-pos": [{ "mask-l-to": N() }],
                "mask-image-l-from-color": [{ "mask-l-from": k() }],
                "mask-image-l-to-color": [{ "mask-l-to": k() }],
                "mask-image-x-from-pos": [{ "mask-x-from": N() }],
                "mask-image-x-to-pos": [{ "mask-x-to": N() }],
                "mask-image-x-from-color": [{ "mask-x-from": k() }],
                "mask-image-x-to-color": [{ "mask-x-to": k() }],
                "mask-image-y-from-pos": [{ "mask-y-from": N() }],
                "mask-image-y-to-pos": [{ "mask-y-to": N() }],
                "mask-image-y-from-color": [{ "mask-y-from": k() }],
                "mask-image-y-to-color": [{ "mask-y-to": k() }],
                "mask-image-radial": [{ "mask-radial": [V, z] }],
                "mask-image-radial-from-pos": [{ "mask-radial-from": N() }],
                "mask-image-radial-to-pos": [{ "mask-radial-to": N() }],
                "mask-image-radial-from-color": [{ "mask-radial-from": k() }],
                "mask-image-radial-to-color": [{ "mask-radial-to": k() }],
                "mask-image-radial-shape": [{ "mask-radial": [`circle`, `ellipse`] }],
                "mask-image-radial-size": [
                    { "mask-radial": [{ closest: [`side`, `corner`], farthest: [`side`, `corner`] }] },
                ],
                "mask-image-radial-pos": [{ "mask-radial-at": b() }],
                "mask-image-conic-pos": [{ "mask-conic": [I] }],
                "mask-image-conic-from-pos": [{ "mask-conic-from": N() }],
                "mask-image-conic-to-pos": [{ "mask-conic-to": N() }],
                "mask-image-conic-from-color": [{ "mask-conic-from": k() }],
                "mask-image-conic-to-color": [{ "mask-conic-to": k() }],
                "mask-mode": [{ mask: [`alpha`, `luminance`, `match`] }],
                "mask-origin": [{ "mask-origin": [`border`, `padding`, `content`, `fill`, `stroke`, `view`] }],
                "mask-position": [{ mask: se() }],
                "mask-repeat": [{ mask: ce() }],
                "mask-size": [{ mask: le() }],
                "mask-type": [{ "mask-type": [`alpha`, `luminance`] }],
                "mask-image": [{ mask: [`none`, V, z] }],
                filter: [{ filter: [``, `none`, V, z] }],
                blur: [{ blur: fe() }],
                brightness: [{ brightness: [I, V, z] }],
                contrast: [{ contrast: [I, V, z] }],
                "drop-shadow": [{ "drop-shadow": [``, `none`, p, Rt, Mt] }],
                "drop-shadow-color": [{ "drop-shadow": k() }],
                grayscale: [{ grayscale: [``, I, V, z] }],
                "hue-rotate": [{ "hue-rotate": [I, V, z] }],
                invert: [{ invert: [``, I, V, z] }],
                saturate: [{ saturate: [I, V, z] }],
                sepia: [{ sepia: [``, I, V, z] }],
                "backdrop-filter": [{ "backdrop-filter": [``, `none`, V, z] }],
                "backdrop-blur": [{ "backdrop-blur": fe() }],
                "backdrop-brightness": [{ "backdrop-brightness": [I, V, z] }],
                "backdrop-contrast": [{ "backdrop-contrast": [I, V, z] }],
                "backdrop-grayscale": [{ "backdrop-grayscale": [``, I, V, z] }],
                "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [I, V, z] }],
                "backdrop-invert": [{ "backdrop-invert": [``, I, V, z] }],
                "backdrop-opacity": [{ "backdrop-opacity": [I, V, z] }],
                "backdrop-saturate": [{ "backdrop-saturate": [I, V, z] }],
                "backdrop-sepia": [{ "backdrop-sepia": [``, I, V, z] }],
                "border-collapse": [{ border: [`collapse`, `separate`] }],
                "border-spacing": [{ "border-spacing": w() }],
                "border-spacing-x": [{ "border-spacing-x": w() }],
                "border-spacing-y": [{ "border-spacing-y": w() }],
                "table-layout": [{ table: [`auto`, `fixed`] }],
                caption: [{ caption: [`top`, `bottom`] }],
                transition: [{ transition: [``, `all`, `colors`, `opacity`, `shadow`, `transform`, `none`, V, z] }],
                "transition-behavior": [{ transition: [`normal`, `discrete`] }],
                duration: [{ duration: [I, `initial`, V, z] }],
                ease: [{ ease: [`linear`, `initial`, _, V, z] }],
                delay: [{ delay: [I, V, z] }],
                animate: [{ animate: [`none`, v, V, z] }],
                backface: [{ backface: [`hidden`, `visible`] }],
                perspective: [{ perspective: [h, V, z] }],
                "perspective-origin": [{ "perspective-origin": x() }],
                rotate: [{ rotate: pe() }],
                "rotate-x": [{ "rotate-x": pe() }],
                "rotate-y": [{ "rotate-y": pe() }],
                "rotate-z": [{ "rotate-z": pe() }],
                scale: [{ scale: me() }],
                "scale-x": [{ "scale-x": me() }],
                "scale-y": [{ "scale-y": me() }],
                "scale-z": [{ "scale-z": me() }],
                "scale-3d": [`scale-3d`],
                skew: [{ skew: he() }],
                "skew-x": [{ "skew-x": he() }],
                "skew-y": [{ "skew-y": he() }],
                transform: [{ transform: [V, z, ``, `none`, `gpu`, `cpu`] }],
                "transform-origin": [{ origin: x() }],
                "transform-style": [{ transform: [`3d`, `flat`] }],
                translate: [{ translate: ge() }],
                "translate-x": [{ "translate-x": ge() }],
                "translate-y": [{ "translate-y": ge() }],
                "translate-z": [{ "translate-z": ge() }],
                "translate-none": [`translate-none`],
                zoom: [{ zoom: [L, V, z] }],
                accent: [{ accent: k() }],
                appearance: [{ appearance: [`none`, `auto`] }],
                "caret-color": [{ caret: k() }],
                "color-scheme": [{ scheme: [`normal`, `dark`, `light`, `light-dark`, `only-dark`, `only-light`] }],
                cursor: [
                    {
                        cursor: [
                            `auto`,
                            `default`,
                            `pointer`,
                            `wait`,
                            `text`,
                            `move`,
                            `help`,
                            `not-allowed`,
                            `none`,
                            `context-menu`,
                            `progress`,
                            `cell`,
                            `crosshair`,
                            `vertical-text`,
                            `alias`,
                            `copy`,
                            `no-drop`,
                            `grab`,
                            `grabbing`,
                            `all-scroll`,
                            `col-resize`,
                            `row-resize`,
                            `n-resize`,
                            `e-resize`,
                            `s-resize`,
                            `w-resize`,
                            `ne-resize`,
                            `nw-resize`,
                            `se-resize`,
                            `sw-resize`,
                            `ew-resize`,
                            `ns-resize`,
                            `nesw-resize`,
                            `nwse-resize`,
                            `zoom-in`,
                            `zoom-out`,
                            V,
                            z,
                        ],
                    },
                ],
                "field-sizing": [{ "field-sizing": [`fixed`, `content`] }],
                "pointer-events": [{ "pointer-events": [`auto`, `none`] }],
                resize: [{ resize: [`none`, ``, `y`, `x`] }],
                "scroll-behavior": [{ scroll: [`auto`, `smooth`] }],
                "scrollbar-thumb-color": [{ "scrollbar-thumb": k() }],
                "scrollbar-track-color": [{ "scrollbar-track": k() }],
                "scrollbar-gutter": [{ "scrollbar-gutter": [`auto`, `stable`, `both`] }],
                "scrollbar-w": [{ scrollbar: [`auto`, `thin`, `none`] }],
                "scroll-m": [{ "scroll-m": w() }],
                "scroll-mx": [{ "scroll-mx": w() }],
                "scroll-my": [{ "scroll-my": w() }],
                "scroll-ms": [{ "scroll-ms": w() }],
                "scroll-me": [{ "scroll-me": w() }],
                "scroll-mbs": [{ "scroll-mbs": w() }],
                "scroll-mbe": [{ "scroll-mbe": w() }],
                "scroll-mt": [{ "scroll-mt": w() }],
                "scroll-mr": [{ "scroll-mr": w() }],
                "scroll-mb": [{ "scroll-mb": w() }],
                "scroll-ml": [{ "scroll-ml": w() }],
                "scroll-p": [{ "scroll-p": w() }],
                "scroll-px": [{ "scroll-px": w() }],
                "scroll-py": [{ "scroll-py": w() }],
                "scroll-ps": [{ "scroll-ps": w() }],
                "scroll-pe": [{ "scroll-pe": w() }],
                "scroll-pbs": [{ "scroll-pbs": w() }],
                "scroll-pbe": [{ "scroll-pbe": w() }],
                "scroll-pt": [{ "scroll-pt": w() }],
                "scroll-pr": [{ "scroll-pr": w() }],
                "scroll-pb": [{ "scroll-pb": w() }],
                "scroll-pl": [{ "scroll-pl": w() }],
                "snap-align": [{ snap: [`start`, `end`, `center`, `align-none`] }],
                "snap-stop": [{ snap: [`normal`, `always`] }],
                "snap-type": [{ snap: [`none`, `x`, `y`, `both`] }],
                "snap-strictness": [{ snap: [`mandatory`, `proximity`] }],
                touch: [{ touch: [`auto`, `none`, `manipulation`] }],
                "touch-x": [{ "touch-pan": [`x`, `left`, `right`] }],
                "touch-y": [{ "touch-pan": [`y`, `up`, `down`] }],
                "touch-pz": [`touch-pinch-zoom`],
                select: [{ select: [`none`, `text`, `all`, `auto`] }],
                "will-change": [{ "will-change": [`auto`, `scroll`, `contents`, `transform`, V, z] }],
                fill: [{ fill: [`none`, ...k()] }],
                "stroke-w": [{ stroke: [I, Nt, B, Dt] }],
                stroke: [{ stroke: [`none`, ...k()] }],
                "forced-color-adjust": [{ "forced-color-adjust": [`auto`, `none`] }],
            },
            conflictingClassGroups: {
                "container-named": [`container-type`],
                overflow: [`overflow-x`, `overflow-y`],
                overscroll: [`overscroll-x`, `overscroll-y`],
                inset: [`inset-x`, `inset-y`, `inset-bs`, `inset-be`, `start`, `end`, `top`, `right`, `bottom`, `left`],
                "inset-x": [`right`, `left`],
                "inset-y": [`top`, `bottom`],
                flex: [`basis`, `grow`, `shrink`],
                gap: [`gap-x`, `gap-y`],
                p: [`px`, `py`, `ps`, `pe`, `pbs`, `pbe`, `pt`, `pr`, `pb`, `pl`],
                px: [`pr`, `pl`],
                py: [`pt`, `pb`],
                m: [`mx`, `my`, `ms`, `me`, `mbs`, `mbe`, `mt`, `mr`, `mb`, `ml`],
                mx: [`mr`, `ml`],
                my: [`mt`, `mb`],
                size: [`w`, `h`],
                "font-size": [`leading`],
                "fvn-normal": [`fvn-ordinal`, `fvn-slashed-zero`, `fvn-figure`, `fvn-spacing`, `fvn-fraction`],
                "fvn-ordinal": [`fvn-normal`],
                "fvn-slashed-zero": [`fvn-normal`],
                "fvn-figure": [`fvn-normal`],
                "fvn-spacing": [`fvn-normal`],
                "fvn-fraction": [`fvn-normal`],
                "line-clamp": [`display`, `overflow`],
                rounded: [
                    `rounded-s`,
                    `rounded-e`,
                    `rounded-t`,
                    `rounded-r`,
                    `rounded-b`,
                    `rounded-l`,
                    `rounded-ss`,
                    `rounded-se`,
                    `rounded-ee`,
                    `rounded-es`,
                    `rounded-tl`,
                    `rounded-tr`,
                    `rounded-br`,
                    `rounded-bl`,
                ],
                "rounded-s": [`rounded-ss`, `rounded-es`],
                "rounded-e": [`rounded-se`, `rounded-ee`],
                "rounded-t": [`rounded-tl`, `rounded-tr`],
                "rounded-r": [`rounded-tr`, `rounded-br`],
                "rounded-b": [`rounded-br`, `rounded-bl`],
                "rounded-l": [`rounded-tl`, `rounded-bl`],
                "border-spacing": [`border-spacing-x`, `border-spacing-y`],
                "border-w": [
                    `border-w-x`,
                    `border-w-y`,
                    `border-w-s`,
                    `border-w-e`,
                    `border-w-bs`,
                    `border-w-be`,
                    `border-w-t`,
                    `border-w-r`,
                    `border-w-b`,
                    `border-w-l`,
                ],
                "border-w-x": [`border-w-r`, `border-w-l`],
                "border-w-y": [`border-w-t`, `border-w-b`],
                "border-color": [
                    `border-color-x`,
                    `border-color-y`,
                    `border-color-s`,
                    `border-color-e`,
                    `border-color-bs`,
                    `border-color-be`,
                    `border-color-t`,
                    `border-color-r`,
                    `border-color-b`,
                    `border-color-l`,
                ],
                "border-color-x": [`border-color-r`, `border-color-l`],
                "border-color-y": [`border-color-t`, `border-color-b`],
                translate: [`translate-x`, `translate-y`, `translate-none`],
                "translate-none": [`translate`, `translate-x`, `translate-y`, `translate-z`],
                "scroll-m": [
                    `scroll-mx`,
                    `scroll-my`,
                    `scroll-ms`,
                    `scroll-me`,
                    `scroll-mbs`,
                    `scroll-mbe`,
                    `scroll-mt`,
                    `scroll-mr`,
                    `scroll-mb`,
                    `scroll-ml`,
                ],
                "scroll-mx": [`scroll-mr`, `scroll-ml`],
                "scroll-my": [`scroll-mt`, `scroll-mb`],
                "scroll-p": [
                    `scroll-px`,
                    `scroll-py`,
                    `scroll-ps`,
                    `scroll-pe`,
                    `scroll-pbs`,
                    `scroll-pbe`,
                    `scroll-pt`,
                    `scroll-pr`,
                    `scroll-pb`,
                    `scroll-pl`,
                ],
                "scroll-px": [`scroll-pr`, `scroll-pl`],
                "scroll-py": [`scroll-pt`, `scroll-pb`],
                touch: [`touch-x`, `touch-y`, `touch-pz`],
                "touch-x": [`touch`],
                "touch-y": [`touch`],
                "touch-pz": [`touch`],
            },
            conflictingClassGroupModifiers: { "font-size": [`leading`] },
            postfixLookupClassGroups: [`container-type`],
            orderSensitiveModifiers: [
                `*`,
                `**`,
                `after`,
                `backdrop`,
                `before`,
                `details-content`,
                `file`,
                `first-letter`,
                `first-line`,
                `marker`,
                `placeholder`,
                `selection`,
            ],
        };
    });
function Yt(...e) {
    return Jt(De(e));
}
var Xt = Ae(
        `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0`,
        {
            variants: {
                variant: {
                    default: `bg-primary text-primary-foreground shadow hover:bg-primary/90`,
                    destructive: `bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90`,
                    outline: `border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground`,
                    secondary: `bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80`,
                    ghost: `hover:bg-accent hover:text-accent-foreground`,
                    link: `text-primary underline-offset-4 hover:underline`,
                    hero: `btn-shine bg-[image:var(--gradient-primary)] text-primary-foreground font-bold shadow-[var(--shadow-glow)] hover:brightness-110`,
                    gold: `bg-[image:var(--gradient-gold)] text-gold-foreground font-bold shadow-sm hover:brightness-105`,
                    whatsapp: `btn-shine bg-[image:var(--gradient-whatsapp)] text-[oklch(0.16_0.015_20)] font-bold shadow-[var(--shadow-whatsapp)] hover:brightness-110`,
                    subtle: `border border-border bg-surface-2 text-foreground font-semibold hover:border-primary hover:bg-surface`,
                },
                size: {
                    default: `h-9 px-4 py-2`,
                    sm: `h-8 rounded-md px-3 text-xs`,
                    lg: `h-11 rounded-xl px-7 text-base`,
                    xl: `h-13 rounded-xl px-8 text-base`,
                    icon: `h-9 w-9`,
                },
            },
            defaultVariants: { variant: `default`, size: `default` },
        }
    ),
    Zt = _.forwardRef(({ className: e, variant: t, size: n, asChild: r = !1, ...i }, a) =>
        (0, v.jsx)(r ? pe : `button`, { className: Yt(Xt({ variant: t, size: n, className: e })), ref: a, ...i })
    );
Zt.displayName = `Button`;
function Qt(e) {
    return (0, v.jsx)(`svg`, {
        viewBox: `0 0 24 24`,
        fill: `currentColor`,
        "aria-hidden": `true`,
        ...e,
        children: (0, v.jsx)(`path`, {
            d: `M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.48 1.34 5L2 22l5.2-1.36a9.93 9.93 0 0 0 4.84 1.24h.01c5.5 0 9.96-4.46 9.96-9.96 0-2.66-1.04-5.16-2.92-7.04A9.88 9.88 0 0 0 12.04 2Zm0 18.16h-.01a8.26 8.26 0 0 1-4.21-1.15l-.3-.18-3.09.81.82-3.01-.2-.31a8.24 8.24 0 0 1-1.26-4.39c0-4.56 3.71-8.27 8.28-8.27 2.21 0 4.29.86 5.85 2.43a8.22 8.22 0 0 1 2.42 5.85c0 4.57-3.71 8.22-8.3 8.22Zm4.54-6.16c-.25-.13-1.47-.72-1.7-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.02s.87 2.34.99 2.5c.12.17 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z`,
        }),
    });
}
function $t(e) {
    return (0, v.jsxs)(`svg`, {
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        "aria-hidden": `true`,
        ...e,
        children: [
            (0, v.jsx)(`rect`, { x: `3`, y: `3`, width: `18`, height: `18`, rx: `5.5` }),
            (0, v.jsx)(`circle`, { cx: `12`, cy: `12`, r: `4.2` }),
            (0, v.jsx)(`circle`, { cx: `17.2`, cy: `6.8`, r: `1.1`, fill: `currentColor`, stroke: `none` }),
        ],
    });
}
function en(e) {
    return (0, v.jsx)(`svg`, {
        viewBox: `0 0 24 24`,
        fill: `currentColor`,
        "aria-hidden": `true`,
        ...e,
        children: (0, v.jsx)(`path`, {
            d: `M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z`,
        }),
    });
}
function tn({ onOpenCart: e }) {
    let { count: t } = S(),
        [r, o] = (0, _.useState)(!1),
        [s, c] = (0, _.useState)(!1),
        u = g({ select: (e) => e.location.pathname });
    return (
        (0, _.useEffect)(() => {
            o(!1);
        }, [u]),
        (0, _.useEffect)(() => {
            let e = () => c(window.scrollY > 20);
            return (
                e(),
                window.addEventListener(`scroll`, e, { passive: !0 }),
                () => window.removeEventListener(`scroll`, e)
            );
        }, []),
        (0, v.jsxs)(`header`, {
            className: `fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${s || r ? `border-b border-border bg-background/95 backdrop-blur-xl` : `bg-background/60 backdrop-blur-md`}`,
            children: [
                (0, v.jsxs)(`nav`, {
                    "aria-label": `التنقل الرئيسي`,
                    className: `mx-auto flex h-[68px] max-w-7xl items-center gap-3 px-4 sm:h-20 sm:px-6`,
                    children: [
                        (0, v.jsxs)(n, {
                            to: `/`,
                            className: `flex min-w-0 shrink-0 items-center gap-3`,
                            children: [
                                (0, v.jsx)(`img`, {
                                    src: l,
                                    alt: `شعار الحريف ستور`,
                                    className: `h-11 w-11 rounded-xl object-cover ring-1 ring-border sm:h-12 sm:w-12`,
                                }),
                                (0, v.jsxs)(`span`, {
                                    className: `hidden text-lg font-extrabold sm:block`,
                                    children: [
                                        `الحريف `,
                                        (0, v.jsx)(`span`, { className: `text-gold-gradient`, children: `ستور` }),
                                    ],
                                }),
                            ],
                        }),
                        (0, v.jsxs)(`ul`, {
                            className: `mx-auto hidden items-center gap-1 lg:flex`,
                            children: [
                                (0, v.jsx)(`li`, {
                                    children: (0, v.jsx)(n, {
                                        to: `/`,
                                        activeOptions: { exact: !0 },
                                        activeProps: { className: `bg-secondary text-foreground` },
                                        className: `rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground`,
                                        children: `الرئيسية`,
                                    }),
                                }),
                                i.map((e) =>
                                    (0, v.jsx)(
                                        `li`,
                                        {
                                            children: (0, v.jsxs)(n, {
                                                to: e.to,
                                                activeProps: { className: `bg-secondary text-foreground` },
                                                className: `rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground`,
                                                children: [
                                                    (0, v.jsxs)(`span`, {
                                                        className: `me-1.5 text-accent`,
                                                        children: [e.no, `.`],
                                                    }),
                                                    e.label,
                                                ],
                                            }),
                                        },
                                        e.to
                                    )
                                ),
                            ],
                        }),
                        (0, v.jsxs)(`div`, {
                            className: `me-0 ms-auto flex shrink-0 items-center gap-2 lg:ms-0`,
                            children: [
                                (0, v.jsxs)(`button`, {
                                    type: `button`,
                                    onClick: e,
                                    "aria-label": `سلة المشتريات`,
                                    className: `relative grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface transition-colors hover:border-primary`,
                                    children: [
                                        (0, v.jsx)(k, { className: `h-5 w-5` }),
                                        t > 0 &&
                                            (0, v.jsx)(`span`, {
                                                className: `absolute -top-1.5 -start-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground`,
                                                children: t,
                                            }),
                                    ],
                                }),
                                (0, v.jsx)(Zt, {
                                    asChild: !0,
                                    variant: `whatsapp`,
                                    className: `hidden sm:inline-flex`,
                                    children: (0, v.jsxs)(`a`, {
                                        href: a(`مرحبا الحريف ستور، بدي استفسر  عن الأجهزة المتوفرة.`),
                                        target: `_blank`,
                                        rel: `noopener noreferrer`,
                                        children: [(0, v.jsx)(Qt, { className: `h-4 w-4` }), `واتساب`],
                                    }),
                                }),
                                (0, v.jsx)(`button`, {
                                    type: `button`,
                                    onClick: () => o((e) => !e),
                                    "aria-label": `القائمة`,
                                    "aria-expanded": r,
                                    className: `grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface lg:hidden`,
                                    children: r
                                        ? (0, v.jsx)(ce, { className: `h-5 w-5` })
                                        : (0, v.jsx)(O, { className: `h-5 w-5` }),
                                }),
                            ],
                        }),
                    ],
                }),
                r &&
                    (0, v.jsx)(`div`, {
                        className: `max-h-[calc(100vh-68px)] overflow-y-auto border-t border-border bg-background/98 backdrop-blur-xl lg:hidden`,
                        children: (0, v.jsxs)(`ul`, {
                            className: `mx-auto max-w-7xl space-y-1 px-4 py-3`,
                            children: [
                                (0, v.jsx)(`li`, {
                                    children: (0, v.jsxs)(n, {
                                        to: `/`,
                                        activeOptions: { exact: !0 },
                                        activeProps: { className: `border-primary text-foreground` },
                                        className: `flex items-center gap-3 rounded-xl border border-border bg-surface px-3 py-3.5 text-base font-semibold text-muted-foreground`,
                                        children: [
                                            (0, v.jsx)(`span`, {
                                                className: `grid h-7 w-7 place-items-center rounded-lg bg-surface-2 text-xs font-extrabold text-accent`,
                                                children: `0`,
                                            }),
                                            `الرئيسية`,
                                        ],
                                    }),
                                }),
                                i.map((e) =>
                                    (0, v.jsx)(
                                        `li`,
                                        {
                                            children: (0, v.jsxs)(n, {
                                                to: e.to,
                                                activeProps: { className: `border-primary text-foreground` },
                                                className: `flex items-center gap-3 rounded-xl border border-border bg-surface px-3 py-3.5 text-base font-semibold text-muted-foreground`,
                                                children: [
                                                    (0, v.jsx)(`span`, {
                                                        className: `grid h-7 w-7 place-items-center rounded-lg bg-surface-2 text-xs font-extrabold text-accent`,
                                                        children: e.no,
                                                    }),
                                                    e.label,
                                                ],
                                            }),
                                        },
                                        e.to
                                    )
                                ),
                                (0, v.jsx)(`li`, {
                                    children: (0, v.jsx)(Zt, {
                                        asChild: !0,
                                        variant: `whatsapp`,
                                        size: `lg`,
                                        className: `mt-2 w-full sm:hidden`,
                                        children: (0, v.jsxs)(`a`, {
                                            href: a(`مرحبا الحريف ستور `),
                                            target: `_blank`,
                                            rel: `noopener noreferrer`,
                                            children: [(0, v.jsx)(Qt, { className: `h-4 w-4` }), `تواصل عبر واتساب`],
                                        }),
                                    }),
                                }),
                            ],
                        }),
                    }),
            ],
        })
    );
}
var nn = [
    { to: `/1`, label: `الأجهزة` },
    { to: `/2`, label: `خدماتنا` },
    { to: `/3`, label: `موقعنا` },
    { to: `/4`, label: `المراجعات` },
    { to: `/5`, label: `التوصيل` },
    { to: `/6`, label: `تواصل معنا` },
];
function rn() {
    return (0, v.jsxs)(`footer`, {
        className: `border-t border-border bg-surface`,
        children: [
            (0, v.jsxs)(`div`, {
                className: `mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]`,
                children: [
                    (0, v.jsxs)(`div`, {
                        children: [
                            (0, v.jsxs)(`div`, {
                                className: `flex items-center gap-3`,
                                children: [
                                    (0, v.jsx)(`img`, {
                                        src: l,
                                        alt: `شعار الحريف ستور`,
                                        loading: `lazy`,
                                        className: `h-12 w-12 rounded-xl object-cover ring-1 ring-border`,
                                    }),
                                    (0, v.jsxs)(`span`, {
                                        className: `text-lg font-extrabold`,
                                        children: [
                                            `الحريف `,
                                            (0, v.jsx)(`span`, { className: `text-gold-gradient`, children: `ستور` }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, v.jsx)(`p`, {
                                className: `mt-4 max-w-sm text-sm leading-7 text-muted-foreground`,
                                children: ` — بيع وشراء وتبديل وصيانة أجهزة البلايستيشن وCD  مع كفالة وتوصيل لكل مناطق المملكة.`,
                            }),
                            (0, v.jsxs)(`div`, {
                                className: `mt-5 flex gap-2`,
                                children: [
                                    (0, v.jsx)(`a`, {
                                        href: o,
                                        target: `_blank`,
                                        rel: `noopener noreferrer`,
                                        "aria-label": `إنستغرام`,
                                        className: `grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface-2 transition-colors hover:border-primary`,
                                        children: (0, v.jsx)($t, { className: `h-4 w-4` }),
                                    }),
                                    (0, v.jsx)(`a`, {
                                        href: c,
                                        target: `_blank`,
                                        rel: `noopener noreferrer`,
                                        "aria-label": `فيسبوك`,
                                        className: `grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface-2 transition-colors hover:border-primary`,
                                        children: (0, v.jsx)(en, { className: `h-4 w-4` }),
                                    }),
                                    (0, v.jsx)(`a`, {
                                        href: a(`مرحبا الحريف ستور `),
                                        target: `_blank`,
                                        rel: `noopener noreferrer`,
                                        "aria-label": `واتساب`,
                                        className: `grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface-2 transition-colors hover:border-primary`,
                                        children: (0, v.jsx)(Qt, { className: `h-4 w-4` }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, v.jsxs)(`nav`, {
                        "aria-label": `روابط الموقع`,
                        children: [
                            (0, v.jsx)(`h2`, { className: `text-base`, children: `روابط سريعة` }),
                            (0, v.jsx)(`ul`, {
                                className: `mt-4 space-y-2`,
                                children: nn.map((e) =>
                                    (0, v.jsx)(
                                        `li`,
                                        {
                                            children: (0, v.jsx)(n, {
                                                to: e.to,
                                                className: `text-sm text-muted-foreground transition-colors hover:text-foreground`,
                                                children: e.label,
                                            }),
                                        },
                                        e.to
                                    )
                                ),
                            }),
                        ],
                    }),
                    (0, v.jsxs)(`div`, {
                        children: [
                            (0, v.jsx)(`h2`, { className: `text-base`, children: `معلومات التواصل` }),
                            (0, v.jsxs)(`ul`, {
                                className: `mt-4 space-y-2 text-sm text-muted-foreground`,
                                children: [
                                    (0, v.jsx)(`li`, { dir: `ltr`, className: `text-start`, children: s }),
                                    (0, v.jsx)(`li`, { children: u }),
                                    (0, v.jsx)(`li`, { children: `يوميًا من 12 مساءً حتى 1 صباحا` }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            (0, v.jsx)(`div`, {
                className: `border-t border-border`,
                children: (0, v.jsxs)(`p`, {
                    className: `mx-auto max-w-7xl px-4 py-5 text-center text-xs text-muted-foreground sm:px-6`,
                    children: [`© `, new Date().getFullYear(), ` الحريف ستور — عبدالله القدومي.`],
                }),
            }),
        ],
    });
}
var an = Object.defineProperty,
    on = (e, t) => an(e, `name`, { value: t, configurable: !0 }),
    sn = !!(typeof window < `u` && window.document && window.document.createElement);
function W(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
    return on(function (r) {
        if ((e?.(r), n === !1 || !r || !r.defaultPrevented)) return t?.(r);
    }, `handleEvent`);
}
on(W, `composeEventHandlers`);
function cn(e) {
    if (!sn) throw Error(`Cannot access window outside of the DOM`);
    return e?.ownerDocument?.defaultView ?? window;
}
on(cn, `getOwnerWindow`);
function ln(e) {
    if (!sn) throw Error(`Cannot access document outside of the DOM`);
    return e?.ownerDocument ?? document;
}
on(ln, `getOwnerDocument`);
function un(e, t = !1) {
    let { activeElement: n } = ln(e);
    if (!n?.nodeName) return null;
    if (dn(n) && n.contentDocument) return un(n.contentDocument.body, t);
    if (t) {
        let e = n.getAttribute(`aria-activedescendant`);
        if (e) {
            let t = ln(n).getElementById(e);
            if (t) return t;
        }
    }
    return n;
}
on(un, `getActiveElement`);
function dn(e) {
    return e.tagName === `IFRAME`;
}
on(dn, `isFrame`);
var fn = Object.defineProperty,
    G = (e, t) => fn(e, `name`, { value: t, configurable: !0 });
function pn(e, t) {
    let n = _.createContext(t);
    n.displayName = e + `Context`;
    let r = G((e) => {
        let { children: t, ...r } = e,
            i = _.useMemo(() => r, Object.values(r));
        return (0, v.jsx)(n.Provider, { value: i, children: t });
    }, `Provider`);
    r.displayName = e + `Provider`;
    function i(r, i = {}) {
        let { optional: a = !1 } = i,
            o = _.useContext(n);
        if (o) return o;
        if (t !== void 0) return t;
        if (!a) throw Error(`\`${r}\` must be used within \`${e}\``);
    }
    return G(i, `useContext`), [r, i];
}
G(pn, `createContext`);
function mn(e, t = []) {
    let n = [];
    function r(t, r) {
        let i = _.createContext(r);
        i.displayName = t + `Context`;
        let a = n.length;
        n = [...n, r];
        let o = G((t) => {
            let { scope: n, children: r, ...o } = t,
                s = n?.[e]?.[a] || i,
                c = _.useMemo(() => o, Object.values(o));
            return (0, v.jsx)(s.Provider, { value: c, children: r });
        }, `Provider`);
        o.displayName = t + `Provider`;
        function s(n, o, s = {}) {
            let { optional: c = !1 } = s,
                l = o?.[e]?.[a] || i,
                u = _.useContext(l);
            if (u) return u;
            if (r !== void 0) return r;
            if (!c) throw Error(`\`${n}\` must be used within \`${t}\``);
        }
        return G(s, `useContext`), [o, s];
    }
    G(r, `createContext`);
    let i = G(() => {
        let t = n.map((e) => _.createContext(e));
        return G(function (n) {
            let r = n?.[e] || t;
            return _.useMemo(() => ({ [`__scope${e}`]: { ...n, [e]: r } }), [n, r]);
        }, `useScope`);
    }, `createScope`);
    return (i.scopeName = e), [r, hn(i, ...t)];
}
G(mn, `createContextScope`);
function hn(...e) {
    let t = e[0];
    if (e.length === 1) return t;
    let n = G(() => {
        let n = e.map((e) => ({ useScope: e(), scopeName: e.scopeName }));
        return G(function (e) {
            let r = n.reduce((t, { useScope: n, scopeName: r }) => {
                let i = n(e)[`__scope${r}`];
                return { ...t, ...i };
            }, {});
            return _.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
        }, `useComposedScopes`);
    }, `createScope`);
    return (n.scopeName = t.scopeName), n;
}
G(hn, `composeContextScopes`);
var K = globalThis?.document ? _.useLayoutEffect : () => {},
    gn = Object.defineProperty,
    _n = (e, t) => gn(e, `name`, { value: t, configurable: !0 }),
    vn = _.useId || (() => void 0),
    yn = 0;
function bn(e) {
    let [t, n] = _.useState(vn());
    return (
        K(() => {
            e || n((e) => e ?? String(yn++));
        }, [e]),
        e || (t ? `radix-${t}` : ``)
    );
}
_n(bn, `useId`);
var xn = Object.defineProperty,
    Sn = (e, t) => xn(e, `name`, { value: t, configurable: !0 }),
    Cn = _.useEffectEvent,
    wn = _.useInsertionEffect;
function Tn(e) {
    if (typeof Cn == `function`) return Cn(e);
    let t = _.useRef(() => {
        throw Error(`Cannot call an event handler while rendering.`);
    });
    return (
        typeof wn == `function`
            ? wn(() => {
                  t.current = e;
              })
            : K(() => {
                  t.current = e;
              }),
        _.useMemo(
            () =>
                (...e) =>
                    t.current?.(...e),
            []
        )
    );
}
Sn(Tn, `useEffectEvent`);
var En = Object.defineProperty,
    Dn = (e, t) => En(e, `name`, { value: t, configurable: !0 }),
    On = _.useInsertionEffect || K;
function kn({ prop: e, defaultProp: t, onChange: n = Dn(() => {}, `onChange`), caller: r }) {
    let [i, a, o] = An({ defaultProp: t, onChange: n }),
        s = e !== void 0;
    return [
        s ? e : i,
        _.useCallback(
            (t) => {
                if (s) {
                    let n = jn(t) ? t(e) : t;
                    n !== e && o.current?.(n);
                } else a(t);
            },
            [s, e, a, o]
        ),
    ];
}
Dn(kn, `useControllableState`);
function An({ defaultProp: e, onChange: t }) {
    let [n, r] = _.useState(e),
        i = _.useRef(n),
        a = _.useRef(t);
    return (
        On(() => {
            a.current = t;
        }, [t]),
        _.useEffect(() => {
            i.current !== n && (a.current?.(n), (i.current = n));
        }, [n, i]),
        [n, r, a]
    );
}
Dn(An, `useUncontrolledState`);
function jn(e) {
    return typeof e == `function`;
}
Dn(jn, `isFunction`);
var Mn = Symbol(`RADIX:SYNC_STATE`);
function Nn(e, t, n, r) {
    let { prop: i, defaultProp: a, onChange: o, caller: s } = t,
        c = i !== void 0,
        l = Tn(o),
        u = [{ ...n, state: a }];
    r && u.push(r);
    let [d, f] = _.useReducer(
            (t, n) => {
                if (n.type === Mn) return { ...t, state: n.state };
                let r = e(t, n);
                return c && !Object.is(r.state, t.state) && l(r.state), r;
            },
            ...u
        ),
        p = d.state,
        m = _.useRef(p);
    _.useEffect(() => {
        m.current !== p && ((m.current = p), c || l(p));
    }, [p, m, c]);
    let h = _.useMemo(() => (i === void 0 ? d : { ...d, state: i }), [d, i]);
    return (
        _.useEffect(() => {
            c && !Object.is(i, d.state) && f({ type: Mn, state: i });
        }, [i, d.state, c]),
        [h, f]
    );
}
Dn(Nn, `useControllableStateReducer`);
var Pn = p(t(), 1),
    Fn = Object.defineProperty,
    In = (e, t) => Fn(e, `name`, { value: t, configurable: !0 }),
    Ln = [
        `a`,
        `button`,
        `div`,
        `form`,
        `h2`,
        `h3`,
        `img`,
        `input`,
        `label`,
        `li`,
        `nav`,
        `ol`,
        `p`,
        `select`,
        `span`,
        `svg`,
        `ul`,
    ].reduce((e, t) => {
        let n = fe(`Primitive.${t}`),
            r = _.forwardRef((e, r) => {
                let { asChild: i, ...a } = e,
                    o = i ? n : t;
                return typeof window < `u` && (window[Symbol.for(`radix-ui`)] = !0), (0, v.jsx)(o, { ...a, ref: r });
            });
        return (r.displayName = `Primitive.${t}`), { ...e, [t]: r };
    }, {});
function Rn(e, t) {
    e && Pn.flushSync(() => e.dispatchEvent(t));
}
In(Rn, `dispatchDiscreteCustomEvent`);
var zn = Object.defineProperty,
    Bn = (e, t) => zn(e, `name`, { value: t, configurable: !0 });
function Vn(e) {
    let t = _.useRef(e);
    return (
        _.useEffect(() => {
            t.current = e;
        }),
        _.useMemo(
            () =>
                (...e) =>
                    t.current?.(...e),
            []
        )
    );
}
Bn(Vn, `useCallbackRef`);
var Hn = Object.defineProperty,
    q = (e, t) => Hn(e, `name`, { value: t, configurable: !0 }),
    Un = `dismissableLayer.update`,
    Wn = `dismissableLayer.pointerDownOutside`,
    Gn = `dismissableLayer.focusOutside`,
    Kn,
    qn = _.createContext({
        layers: new Set(),
        layersWithOutsidePointerEventsDisabled: new Set(),
        branches: new Set(),
        dismissableSurfaces: new Set(),
    }),
    Jn = _.forwardRef(
        q(function (e, t) {
            let {
                    disableOutsidePointerEvents: n = !1,
                    deferPointerDownOutside: r = !1,
                    onEscapeKeyDown: i,
                    onPointerDownOutside: a,
                    onFocusOutside: o,
                    onInteractOutside: s,
                    onDismiss: c,
                    ...l
                } = e,
                u = _.useContext(qn),
                [d, f] = _.useState(null),
                p = d?.ownerDocument ?? globalThis?.document,
                [, m] = _.useState({}),
                h = M(t, f),
                g = Array.from(u.layers),
                [y] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1),
                b = y ? g.indexOf(y) : -1,
                x = d ? g.indexOf(d) : -1,
                S = u.layersWithOutsidePointerEventsDisabled.size > 0,
                C = x >= b,
                w = _.useRef(!1),
                T = Zn(
                    (e) => {
                        a?.(e), s?.(e), e.defaultPrevented || c?.();
                    },
                    {
                        ownerDocument: p,
                        deferPointerDownOutside: r,
                        isDeferredPointerDownOutsideRef: w,
                        dismissableSurfaces: u.dismissableSurfaces,
                        shouldHandlePointerDownOutside: _.useCallback(
                            (e) => {
                                if (!(e instanceof Node)) return !1;
                                let t = [...u.branches].some((t) => t.contains(e));
                                return C && !t;
                            },
                            [u.branches, C]
                        ),
                    }
                ),
                ee = Qn((e) => {
                    if (r && w.current) return;
                    let t = e.target;
                    [...u.branches].some((e) => e.contains(t)) || (o?.(e), s?.(e), e.defaultPrevented || c?.());
                }, p),
                te = d ? x === g.length - 1 : !1,
                E = Vn((e) => {
                    e.key === `Escape` && (i?.(e), !e.defaultPrevented && c && (e.preventDefault(), c()));
                });
            return (
                _.useEffect(() => {
                    if (te)
                        return (
                            p.addEventListener(`keydown`, E, { capture: !0 }),
                            () => p.removeEventListener(`keydown`, E, { capture: !0 })
                        );
                }, [p, te, E]),
                _.useEffect(() => {
                    if (d)
                        return (
                            n &&
                                (u.layersWithOutsidePointerEventsDisabled.size === 0 &&
                                    ((Kn = p.body.style.pointerEvents), (p.body.style.pointerEvents = `none`)),
                                u.layersWithOutsidePointerEventsDisabled.add(d)),
                            u.layers.add(d),
                            $n(),
                            () => {
                                n &&
                                    (u.layersWithOutsidePointerEventsDisabled.delete(d),
                                    u.layersWithOutsidePointerEventsDisabled.size === 0 &&
                                        (p.body.style.pointerEvents = Kn));
                            }
                        );
                }, [d, p, n, u]),
                _.useEffect(
                    () => () => {
                        d && (u.layers.delete(d), u.layersWithOutsidePointerEventsDisabled.delete(d), $n());
                    },
                    [d, u]
                ),
                _.useEffect(() => {
                    let e = q(() => m({}), `handleUpdate`);
                    return document.addEventListener(Un, e), () => document.removeEventListener(Un, e);
                }, []),
                (0, v.jsx)(Ln.div, {
                    ...l,
                    ref: h,
                    style: { pointerEvents: S ? (C ? `auto` : `none`) : void 0, ...e.style },
                    onFocusCapture: W(e.onFocusCapture, ee.onFocusCapture),
                    onBlurCapture: W(e.onBlurCapture, ee.onBlurCapture),
                    onPointerDownCapture: W(e.onPointerDownCapture, T.onPointerDownCapture),
                })
            );
        }, `DismissableLayer`)
    );
function Yn() {
    let e = _.useContext(qn),
        [t, n] = _.useState(null);
    return (
        _.useEffect(() => {
            if (t)
                return (
                    e.dismissableSurfaces.add(t),
                    () => {
                        e.dismissableSurfaces.delete(t);
                    }
                );
        }, [t, e.dismissableSurfaces]),
        n
    );
}
q(Yn, `useDismissableLayerSurface`);
var Xn = q(() => !0, `IS_TRUE`);
function Zn(e, t) {
    let {
            ownerDocument: n = globalThis?.document,
            deferPointerDownOutside: r = !1,
            isDeferredPointerDownOutsideRef: i,
            dismissableSurfaces: a,
            shouldHandlePointerDownOutside: o = Xn,
        } = t,
        s = Vn(e),
        c = _.useRef(!1),
        l = _.useRef(!1),
        u = _.useRef(new Map()),
        d = _.useRef(() => {});
    return (
        _.useEffect(() => {
            function e() {
                (l.current = !1), (i.current = !1), u.current.clear();
            }
            q(e, `resetOutsideInteraction`);
            function t() {
                return Array.from(u.current.values()).some(Boolean);
            }
            q(t, `isOutsideInteractionIntercepted`);
            function f(e) {
                if (!l.current) return;
                let t = e.target;
                (t instanceof Node && [...a].some((e) => e.contains(t))) || u.current.set(e.type, !0),
                    e.type === `click` &&
                        window.setTimeout(() => {
                            l.current && d.current();
                        }, 0);
            }
            q(f, `handleInteractionCapture`);
            function p(e) {
                l.current && u.current.set(e.type, !1);
            }
            q(p, `handleInteractionBubble`);
            let m = q((a) => {
                    if (a.target && !c.current) {
                        let f = function () {
                            n.removeEventListener(`click`, d.current);
                            let r = t();
                            e(), r || er(Wn, s, p, { discrete: !0 });
                        };
                        if ((q(f, `handleAndDispatchPointerDownOutsideEvent`), !o(a.target))) {
                            n.removeEventListener(`click`, d.current), e(), (c.current = !1);
                            return;
                        }
                        let p = { originalEvent: a };
                        (l.current = !0),
                            (i.current = r && a.button === 0),
                            u.current.clear(),
                            !r || a.button !== 0
                                ? f()
                                : (n.removeEventListener(`click`, d.current),
                                  (d.current = f),
                                  n.addEventListener(`click`, d.current, { once: !0 }));
                    } else n.removeEventListener(`click`, d.current), e();
                    c.current = !1;
                }, `handlePointerDown`),
                h = [`pointerup`, `mousedown`, `mouseup`, `touchstart`, `touchend`, `click`];
            for (let e of h) n.addEventListener(e, f, !0), n.addEventListener(e, p);
            let g = window.setTimeout(() => {
                n.addEventListener(`pointerdown`, m);
            }, 0);
            return () => {
                window.clearTimeout(g),
                    n.removeEventListener(`pointerdown`, m),
                    n.removeEventListener(`click`, d.current);
                for (let e of h) n.removeEventListener(e, f, !0), n.removeEventListener(e, p);
            };
        }, [n, s, r, i, a, o]),
        { onPointerDownCapture: q(() => (c.current = !0), `onPointerDownCapture`) }
    );
}
q(Zn, `usePointerDownOutside`);
function Qn(e, t = globalThis?.document) {
    let n = Vn(e),
        r = _.useRef(!1);
    return (
        _.useEffect(() => {
            let e = q((e) => {
                e.target && !r.current && er(Gn, n, { originalEvent: e }, { discrete: !1 });
            }, `handleFocus`);
            return t.addEventListener(`focusin`, e), () => t.removeEventListener(`focusin`, e);
        }, [t, n]),
        {
            onFocusCapture: q(() => (r.current = !0), `onFocusCapture`),
            onBlurCapture: q(() => (r.current = !1), `onBlurCapture`),
        }
    );
}
q(Qn, `useFocusOutside`);
function $n() {
    let e = new CustomEvent(Un);
    document.dispatchEvent(e);
}
q($n, `dispatchUpdate`);
function er(e, t, n, { discrete: r }) {
    let i = n.originalEvent.target,
        a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
    t && i.addEventListener(e, t, { once: !0 }), r ? Rn(i, a) : i.dispatchEvent(a);
}
q(er, `handleAndDispatchCustomEvent`);
var tr = Object.defineProperty,
    J = (e, t) => tr(e, `name`, { value: t, configurable: !0 }),
    nr = `focusScope.autoFocusOnMount`,
    rr = `focusScope.autoFocusOnUnmount`,
    ir = { bubbles: !1, cancelable: !0 },
    ar = _.forwardRef(
        J(function (e, t) {
            let { loop: n = !1, trapped: r = !1, onMountAutoFocus: i, onUnmountAutoFocus: a, ...o } = e,
                [s, c] = _.useState(null),
                l = Vn(i),
                u = Vn(a),
                d = _.useRef(null),
                f = M(t, c),
                p = _.useRef({
                    paused: !1,
                    pause() {
                        this.paused = !0;
                    },
                    resume() {
                        this.paused = !1;
                    },
                }).current;
            _.useEffect(() => {
                if (r) {
                    let e = function (e) {
                            if (p.paused || !s) return;
                            let t = e.target;
                            s.contains(t) ? (d.current = t) : Y(d.current, { select: !0 });
                        },
                        t = function (e) {
                            if (p.paused || !s) return;
                            let t = e.relatedTarget;
                            t !== null && (s.contains(t) || Y(d.current, { select: !0 }));
                        },
                        n = function (e) {
                            if (document.activeElement === document.body)
                                for (let t of e) t.removedNodes.length > 0 && Y(s);
                        };
                    J(e, `handleFocusIn`),
                        J(t, `handleFocusOut`),
                        J(n, `handleMutations`),
                        document.addEventListener(`focusin`, e),
                        document.addEventListener(`focusout`, t);
                    let r = new MutationObserver(n);
                    return (
                        s && r.observe(s, { childList: !0, subtree: !0 }),
                        () => {
                            document.removeEventListener(`focusin`, e),
                                document.removeEventListener(`focusout`, t),
                                r.disconnect();
                        }
                    );
                }
            }, [r, s, p.paused]),
                _.useEffect(() => {
                    if (s) {
                        fr.add(p);
                        let e = document.activeElement;
                        if (!s.contains(e)) {
                            let t = new CustomEvent(nr, ir);
                            s.addEventListener(nr, l),
                                s.dispatchEvent(t),
                                t.defaultPrevented ||
                                    (or(hr(cr(s)), { select: !0 }), document.activeElement === e && Y(s));
                        }
                        return () => {
                            s.removeEventListener(nr, l),
                                setTimeout(() => {
                                    let t = new CustomEvent(rr, ir);
                                    s.addEventListener(rr, u),
                                        s.dispatchEvent(t),
                                        t.defaultPrevented || Y(e ?? document.body, { select: !0 }),
                                        s.removeEventListener(rr, u),
                                        fr.remove(p);
                                }, 0);
                        };
                    }
                }, [s, l, u, p]);
            let m = _.useCallback(
                (e) => {
                    if ((!n && !r) || p.paused) return;
                    let t = e.key === `Tab` && !e.altKey && !e.ctrlKey && !e.metaKey,
                        i = document.activeElement;
                    if (t && i) {
                        let t = e.currentTarget,
                            [r, a] = sr(t);
                        r && a
                            ? !e.shiftKey && i === a
                                ? (e.preventDefault(), n && Y(r, { select: !0 }))
                                : e.shiftKey && i === r && (e.preventDefault(), n && Y(a, { select: !0 }))
                            : i === t && e.preventDefault();
                    }
                },
                [n, r, p.paused]
            );
            return (0, v.jsx)(Ln.div, { tabIndex: -1, ...o, ref: f, onKeyDown: m });
        }, `FocusScope`)
    );
function or(e, { select: t = !1 } = {}) {
    let n = document.activeElement;
    for (let r of e) if ((Y(r, { select: t }), document.activeElement !== n)) return;
}
J(or, `focusFirst`);
function sr(e) {
    let t = cr(e);
    return [lr(t, e), lr(t.reverse(), e)];
}
J(sr, `getTabbableEdges`);
function cr(e) {
    let t = [],
        n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: J((e) => {
                let t = e.tagName === `INPUT` && e.type === `hidden`;
                return e.disabled || e.hidden || t
                    ? NodeFilter.FILTER_SKIP
                    : e.tabIndex >= 0
                      ? NodeFilter.FILTER_ACCEPT
                      : NodeFilter.FILTER_SKIP;
            }, `acceptNode`),
        });
    for (; n.nextNode(); ) t.push(n.currentNode);
    return t;
}
J(cr, `getTabbableCandidates`);
function lr(e, t) {
    let n = typeof t.checkVisibility == `function` && t.checkVisibility({ checkVisibilityCSS: !0 });
    for (let r of e) if (!(n ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : ur(r, { upTo: t }))) return r;
}
J(lr, `findVisible`);
function ur(e, { upTo: t }) {
    if (getComputedStyle(e).visibility === `hidden`) return !0;
    for (; e; ) {
        if (t !== void 0 && e === t) return !1;
        if (getComputedStyle(e).display === `none`) return !0;
        e = e.parentElement;
    }
    return !1;
}
J(ur, `isHidden`);
function dr(e) {
    return e instanceof HTMLInputElement && `select` in e;
}
J(dr, `isSelectableInput`);
function Y(e, { select: t = !1 } = {}) {
    if (e && e.focus) {
        let n = document.activeElement;
        e.focus({ preventScroll: !0 }), e !== n && dr(e) && t && e.select();
    }
}
J(Y, `focus`);
var fr = pr();
function pr() {
    let e = [];
    return {
        add(t) {
            let n = e[0];
            t !== n && n?.pause(), (e = mr(e, t)), e.unshift(t);
        },
        remove(t) {
            (e = mr(e, t)), e[0]?.resume();
        },
    };
}
J(pr, `createFocusScopesStack`);
function mr(e, t) {
    let n = [...e],
        r = n.indexOf(t);
    return r !== -1 && n.splice(r, 1), n;
}
J(mr, `arrayRemove`);
function hr(e) {
    return e.filter((e) => e.tagName !== `A`);
}
J(hr, `removeLinks`);
var gr = Object.defineProperty,
    _r = _.forwardRef(
        ((e, t) => gr(e, `name`, { value: t, configurable: !0 }))(function (e, t) {
            let { container: n, ...r } = e,
                [i, a] = _.useState(!1);
            K(() => a(!0), []);
            let o = n || (i && globalThis?.document?.body);
            return o ? Pn.createPortal((0, v.jsx)(Ln.div, { ...r, ref: t }), o) : null;
        }, `Portal`)
    ),
    vr = Object.defineProperty,
    X = (e, t) => vr(e, `name`, { value: t, configurable: !0 });
function yr(e, t) {
    return _.useReducer((e, n) => t[e][n] ?? e, e);
}
X(yr, `useStateMachine`);
var br = X((e) => {
    let { present: t, children: n } = e,
        r = xr(t),
        i = typeof n == `function` ? n({ present: r.isPresent }) : _.Children.only(n),
        a = Cr(r.ref, Tr(i));
    return typeof n == `function` || r.isPresent ? _.cloneElement(i, { ref: a }) : null;
}, `Presence`);
function xr(e) {
    let [t, n] = _.useState(),
        r = _.useRef(null),
        i = _.useRef(e),
        a = _.useRef(`none`),
        o = _.useRef(void 0),
        [s, c] = yr(e ? `mounted` : `unmounted`, {
            mounted: { UNMOUNT: `unmounted`, ANIMATION_OUT: `unmountSuspended` },
            unmountSuspended: { MOUNT: `mounted`, ANIMATION_END: `unmounted` },
            unmounted: { MOUNT: `mounted` },
        });
    return (
        _.useEffect(() => {
            s === `mounted` ? ((a.current = o.current ?? wr(r.current)), (o.current = void 0)) : (a.current = `none`);
        }, [s]),
        K(() => {
            let t = r.current,
                n = i.current;
            if (n !== e) {
                let r = a.current,
                    s = wr(t);
                e
                    ? ((o.current = s), c(`MOUNT`))
                    : s === `none` || t?.display === `none`
                      ? c(`UNMOUNT`)
                      : c(n && r !== s ? `ANIMATION_OUT` : `UNMOUNT`),
                    (i.current = e);
            }
        }, [e, c]),
        K(() => {
            if (t) {
                let e,
                    n = t.ownerDocument.defaultView ?? window,
                    o = X((a) => {
                        let o = wr(r.current).includes(CSS.escape(a.animationName));
                        if (a.target === t && o && (c(`ANIMATION_END`), !i.current)) {
                            let r = t.style.animationFillMode;
                            (t.style.animationFillMode = `forwards`),
                                (e = n.setTimeout(() => {
                                    t.style.animationFillMode === `forwards` && (t.style.animationFillMode = r);
                                }));
                        }
                    }, `handleAnimationEnd`),
                    s = X((e) => {
                        e.target === t && (a.current = wr(r.current));
                    }, `handleAnimationStart`);
                return (
                    t.addEventListener(`animationstart`, s),
                    t.addEventListener(`animationcancel`, o),
                    t.addEventListener(`animationend`, o),
                    () => {
                        n.clearTimeout(e),
                            t.removeEventListener(`animationstart`, s),
                            t.removeEventListener(`animationcancel`, o),
                            t.removeEventListener(`animationend`, o);
                    }
                );
            }
            c(`ANIMATION_END`);
        }, [t, c]),
        {
            isPresent: [`mounted`, `unmountSuspended`].includes(s),
            ref: _.useCallback((e) => {
                if (e) {
                    let t = getComputedStyle(e);
                    (r.current = t), (o.current = wr(t));
                } else r.current = null;
                n(e);
            }, []),
        }
    );
}
X(xr, `usePresence`);
function Sr(e, t) {
    if (typeof e == `function`) return e(t);
    e != null && (e.current = t);
}
X(Sr, `setRef`);
function Cr(...e) {
    let t = _.useRef(e);
    return (
        (t.current = e),
        _.useCallback((e) => {
            let n = t.current,
                r = !1,
                i = n.map((t) => {
                    let n = Sr(t, e);
                    return !r && typeof n == `function` && (r = !0), n;
                });
            if (r)
                return () => {
                    for (let e = 0; e < i.length; e++) {
                        let t = i[e];
                        typeof t == `function` ? t() : Sr(n[e], null);
                    }
                };
        }, [])
    );
}
X(Cr, `useStableComposedRefs`);
function wr(e) {
    return e?.animationName || `none`;
}
X(wr, `getAnimationName`);
function Tr(e) {
    let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
        n = t && `isReactWarning` in t && t.isReactWarning;
    return n
        ? e.ref
        : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
          (n = t && `isReactWarning` in t && t.isReactWarning),
          n ? e.props.ref : e.props.ref || e.ref);
}
X(Tr, `getElementRef`);
var Er = Object.defineProperty,
    Dr = (e, t) => Er(e, `name`, { value: t, configurable: !0 }),
    Or = 0,
    kr = null;
function Ar(e) {
    return jr(), e.children;
}
Dr(Ar, `FocusGuards`);
function jr() {
    _.useEffect(() => {
        kr ||= { start: Mr(), end: Mr() };
        let { start: e, end: t } = kr;
        return (
            document.body.firstElementChild !== e && document.body.insertAdjacentElement(`afterbegin`, e),
            document.body.lastElementChild !== t && document.body.insertAdjacentElement(`beforeend`, t),
            Or++,
            () => {
                Or === 1 && (kr?.start.remove(), kr?.end.remove(), (kr = null)), (Or = Math.max(0, Or - 1));
            }
        );
    }, []);
}
Dr(jr, `useFocusGuards`);
function Mr() {
    let e = document.createElement(`span`);
    return (
        e.setAttribute(`data-radix-focus-guard`, ``),
        (e.tabIndex = 0),
        (e.style.outline = `none`),
        (e.style.opacity = `0`),
        (e.style.position = `fixed`),
        (e.style.pointerEvents = `none`),
        e
    );
}
Dr(Mr, `createFocusGuard`);
var Z = function () {
    return (
        (Z =
            Object.assign ||
            function (e) {
                for (var t, n = 1, r = arguments.length; n < r; n++)
                    for (var i in ((t = arguments[n]), t)) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
                return e;
            }),
        Z.apply(this, arguments)
    );
};
function Nr(e, t) {
    var n = {};
    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
    if (e != null && typeof Object.getOwnPropertySymbols == `function`)
        for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
            t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
    return n;
}
function Pr(e, t, n) {
    if (n || arguments.length === 2)
        for (var r = 0, i = t.length, a; r < i; r++)
            (a || !(r in t)) && ((a ||= Array.prototype.slice.call(t, 0, r)), (a[r] = t[r]));
    return e.concat(a || Array.prototype.slice.call(t));
}
var Fr = `right-scroll-bar-position`,
    Ir = `width-before-scroll-bar`,
    Lr = `with-scroll-bars-hidden`,
    Rr = `--removed-body-scroll-bar-size`;
function zr(e, t) {
    return typeof e == `function` ? e(t) : e && (e.current = t), e;
}
function Br(e, t) {
    var n = (0, _.useState)(function () {
        return {
            value: e,
            callback: t,
            facade: {
                get current() {
                    return n.value;
                },
                set current(e) {
                    var t = n.value;
                    t !== e && ((n.value = e), n.callback(e, t));
                },
            },
        };
    })[0];
    return (n.callback = t), n.facade;
}
var Vr = typeof window < `u` ? _.useLayoutEffect : _.useEffect,
    Hr = new WeakMap();
function Ur(e, t) {
    var n = Br(t || null, function (t) {
        return e.forEach(function (e) {
            return zr(e, t);
        });
    });
    return (
        Vr(
            function () {
                var t = Hr.get(n);
                if (t) {
                    var r = new Set(t),
                        i = new Set(e),
                        a = n.current;
                    r.forEach(function (e) {
                        i.has(e) || zr(e, null);
                    }),
                        i.forEach(function (e) {
                            r.has(e) || zr(e, a);
                        });
                }
                Hr.set(n, e);
            },
            [e]
        ),
        n
    );
}
function Wr(e) {
    return e;
}
function Gr(e, t) {
    t === void 0 && (t = Wr);
    var n = [],
        r = !1;
    return {
        read: function () {
            if (r)
                throw Error(
                    "Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`."
                );
            return n.length ? n[n.length - 1] : e;
        },
        useMedium: function (e) {
            var i = t(e, r);
            return (
                n.push(i),
                function () {
                    n = n.filter(function (e) {
                        return e !== i;
                    });
                }
            );
        },
        assignSyncMedium: function (e) {
            for (r = !0; n.length; ) {
                var t = n;
                (n = []), t.forEach(e);
            }
            n = {
                push: function (t) {
                    return e(t);
                },
                filter: function () {
                    return n;
                },
            };
        },
        assignMedium: function (e) {
            r = !0;
            var t = [];
            if (n.length) {
                var i = n;
                (n = []), i.forEach(e), (t = n);
            }
            var a = function () {
                    var n = t;
                    (t = []), n.forEach(e);
                },
                o = function () {
                    return Promise.resolve().then(a);
                };
            o(),
                (n = {
                    push: function (e) {
                        t.push(e), o();
                    },
                    filter: function (e) {
                        return (t = t.filter(e)), n;
                    },
                });
        },
    };
}
function Kr(e) {
    e === void 0 && (e = {});
    var t = Gr(null);
    return (t.options = Z({ async: !0, ssr: !1 }, e)), t;
}
var qr = function (e) {
    var t = e.sideCar,
        n = Nr(e, [`sideCar`]);
    if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
    var r = t.read();
    if (!r) throw Error(`Sidecar medium not found`);
    return _.createElement(r, Z({}, n));
};
qr.isSideCarExport = !0;
function Jr(e, t) {
    return e.useMedium(t), qr;
}
var Yr = Kr(),
    Xr = function () {},
    Zr = _.forwardRef(function (e, t) {
        var n = _.useRef(null),
            r = _.useState({ onScrollCapture: Xr, onWheelCapture: Xr, onTouchMoveCapture: Xr }),
            i = r[0],
            a = r[1],
            o = e.forwardProps,
            s = e.children,
            c = e.className,
            l = e.removeScrollBar,
            u = e.enabled,
            d = e.shards,
            f = e.sideCar,
            p = e.noRelative,
            m = e.noIsolation,
            h = e.inert,
            g = e.allowPinchZoom,
            v = e.as,
            y = v === void 0 ? `div` : v,
            b = e.gapMode,
            x = Nr(e, [
                `forwardProps`,
                `children`,
                `className`,
                `removeScrollBar`,
                `enabled`,
                `shards`,
                `sideCar`,
                `noRelative`,
                `noIsolation`,
                `inert`,
                `allowPinchZoom`,
                `as`,
                `gapMode`,
            ]),
            S = f,
            C = Ur([n, t]),
            w = Z(Z({}, x), i);
        return _.createElement(
            _.Fragment,
            null,
            u &&
                _.createElement(S, {
                    sideCar: Yr,
                    removeScrollBar: l,
                    shards: d,
                    noRelative: p,
                    noIsolation: m,
                    inert: h,
                    setCallbacks: a,
                    allowPinchZoom: !!g,
                    lockRef: n,
                    gapMode: b,
                }),
            o
                ? _.cloneElement(_.Children.only(s), Z(Z({}, w), { ref: C }))
                : _.createElement(y, Z({}, w, { className: c, ref: C }), s)
        );
    });
(Zr.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 }), (Zr.classNames = { fullWidth: Ir, zeroRight: Fr });
var Qr,
    $r = function () {
        if (Qr) return Qr;
        if (typeof __webpack_nonce__ < `u`) return __webpack_nonce__;
    };
function ei() {
    if (!document) return null;
    var e = document.createElement(`style`);
    e.type = `text/css`;
    var t = $r();
    return t && e.setAttribute(`nonce`, t), e;
}
function ti(e, t) {
    e.styleSheet ? (e.styleSheet.cssText = t) : e.appendChild(document.createTextNode(t));
}
function ni(e) {
    (document.head || document.getElementsByTagName(`head`)[0]).appendChild(e);
}
var ri = function () {
        var e = 0,
            t = null;
        return {
            add: function (n) {
                e == 0 && (t = ei()) && (ti(t, n), ni(t)), e++;
            },
            remove: function () {
                e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), (t = null));
            },
        };
    },
    ii = function () {
        var e = ri();
        return function (t, n) {
            _.useEffect(
                function () {
                    return (
                        e.add(t),
                        function () {
                            e.remove();
                        }
                    );
                },
                [t && n]
            );
        };
    },
    ai = function () {
        var e = ii();
        return function (t) {
            var n = t.styles,
                r = t.dynamic;
            return e(n, r), null;
        };
    },
    oi = { left: 0, top: 0, right: 0, gap: 0 },
    si = function (e) {
        return parseInt(e || ``, 10) || 0;
    },
    ci = function (e) {
        var t = window.getComputedStyle(document.body),
            n = t[e === `padding` ? `paddingLeft` : `marginLeft`],
            r = t[e === `padding` ? `paddingTop` : `marginTop`],
            i = t[e === `padding` ? `paddingRight` : `marginRight`];
        return [si(n), si(r), si(i)];
    },
    li = function (e) {
        if ((e === void 0 && (e = `margin`), typeof window > `u`)) return oi;
        var t = ci(e),
            n = document.documentElement.clientWidth,
            r = window.innerWidth;
        return { left: t[0], top: t[1], right: t[2], gap: Math.max(0, r - n + t[2] - t[0]) };
    },
    ui = ai(),
    di = `data-scroll-locked`,
    fi = function (e, t, n, r) {
        var i = e.left,
            a = e.top,
            o = e.right,
            s = e.gap;
        return (
            n === void 0 && (n = `margin`),
            `
  .${Lr} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${di}] {
    overflow: hidden ${r};
    overscroll-behavior: contain;
    ${[
        t && `position: relative ${r};`,
        n === `margin` &&
            `
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${o}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${r};
    `,
        n === `padding` && `padding-right: ${s}px ${r};`,
    ]
        .filter(Boolean)
        .join(``)}
  }
  
  .${Fr} {
    right: ${s}px ${r};
  }
  
  .${Ir} {
    margin-right: ${s}px ${r};
  }
  
  .${Fr} .${Fr} {
    right: 0 ${r};
  }
  
  .${Ir} .${Ir} {
    margin-right: 0 ${r};
  }
  
  body[${di}] {
    ${Rr}: ${s}px;
  }
`
        );
    },
    pi = function () {
        var e = parseInt(document.body.getAttribute(`data-scroll-locked`) || `0`, 10);
        return isFinite(e) ? e : 0;
    },
    mi = function () {
        _.useEffect(function () {
            return (
                document.body.setAttribute(di, (pi() + 1).toString()),
                function () {
                    var e = pi() - 1;
                    e <= 0 ? document.body.removeAttribute(di) : document.body.setAttribute(di, e.toString());
                }
            );
        }, []);
    },
    hi = function (e) {
        var t = e.noRelative,
            n = e.noImportant,
            r = e.gapMode,
            i = r === void 0 ? `margin` : r;
        mi();
        var a = _.useMemo(
            function () {
                return li(i);
            },
            [i]
        );
        return _.createElement(ui, { styles: fi(a, !t, i, n ? `` : `!important`) });
    },
    gi = !1;
if (typeof window < `u`)
    try {
        var _i = Object.defineProperty({}, "passive", {
            get: function () {
                return (gi = !0), !0;
            },
        });
        window.addEventListener(`test`, _i, _i), window.removeEventListener(`test`, _i, _i);
    } catch {
        gi = !1;
    }
var vi = gi ? { passive: !1 } : !1,
    yi = function (e) {
        return e.tagName === `TEXTAREA`;
    },
    bi = function (e, t) {
        if (!(e instanceof Element)) return !1;
        var n = window.getComputedStyle(e);
        return n[t] !== `hidden` && !(n.overflowY === n.overflowX && !yi(e) && n[t] === `visible`);
    },
    xi = function (e) {
        return bi(e, `overflowY`);
    },
    Si = function (e) {
        return bi(e, `overflowX`);
    },
    Ci = function (e, t) {
        var n = t.ownerDocument,
            r = t;
        do {
            if ((typeof ShadowRoot < `u` && r instanceof ShadowRoot && (r = r.host), Ei(e, r))) {
                var i = Di(e, r);
                if (i[1] > i[2]) return !0;
            }
            r = r.parentNode;
        } while (r && r !== n.body);
        return !1;
    },
    wi = function (e) {
        return [e.scrollTop, e.scrollHeight, e.clientHeight];
    },
    Ti = function (e) {
        return [e.scrollLeft, e.scrollWidth, e.clientWidth];
    },
    Ei = function (e, t) {
        return e === `v` ? xi(t) : Si(t);
    },
    Di = function (e, t) {
        return e === `v` ? wi(t) : Ti(t);
    },
    Oi = function (e, t) {
        return e === `h` && t === `rtl` ? -1 : 1;
    },
    ki = function (e, t, n, r, i) {
        var a = Oi(e, window.getComputedStyle(t).direction),
            o = a * r,
            s = n.target,
            c = t.contains(s),
            l = !1,
            u = o > 0,
            d = 0,
            f = 0;
        do {
            if (!s) break;
            var p = Di(e, s),
                m = p[0],
                h = p[1] - p[2] - a * m;
            (m || h) && Ei(e, s) && ((d += h), (f += m));
            var g = s.parentNode;
            s = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
        } while ((!c && s !== document.body) || (c && (t.contains(s) || t === s)));
        return (
            ((u && ((i && Math.abs(d) < 1) || (!i && o > d))) || (!u && ((i && Math.abs(f) < 1) || (!i && -o > f)))) &&
                (l = !0),
            l
        );
    },
    Ai = function (e) {
        return `changedTouches` in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
    },
    ji = function (e) {
        return [e.deltaX, e.deltaY];
    },
    Mi = function (e) {
        return e && `current` in e ? e.current : e;
    },
    Ni = function (e, t) {
        return e[0] === t[0] && e[1] === t[1];
    },
    Pi = function (e) {
        return `
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`;
    },
    Fi = 0,
    Ii = [];
function Li(e) {
    var t = _.useRef([]),
        n = _.useRef([0, 0]),
        r = _.useRef(),
        i = _.useState(Fi++)[0],
        a = _.useState(ai)[0],
        o = _.useRef(e);
    _.useEffect(
        function () {
            o.current = e;
        },
        [e]
    ),
        _.useEffect(
            function () {
                if (e.inert) {
                    document.body.classList.add(`block-interactivity-${i}`);
                    var t = Pr([e.lockRef.current], (e.shards || []).map(Mi), !0).filter(Boolean);
                    return (
                        t.forEach(function (e) {
                            return e.classList.add(`allow-interactivity-${i}`);
                        }),
                        function () {
                            document.body.classList.remove(`block-interactivity-${i}`),
                                t.forEach(function (e) {
                                    return e.classList.remove(`allow-interactivity-${i}`);
                                });
                        }
                    );
                }
            },
            [e.inert, e.lockRef.current, e.shards]
        );
    var s = _.useCallback(function (e, t) {
            if ((`touches` in e && e.touches.length === 2) || (e.type === `wheel` && e.ctrlKey))
                return !o.current.allowPinchZoom;
            var i = Ai(e),
                a = n.current,
                s = `deltaX` in e ? e.deltaX : a[0] - i[0],
                c = `deltaY` in e ? e.deltaY : a[1] - i[1],
                l,
                u = e.target,
                d = Math.abs(s) > Math.abs(c) ? `h` : `v`;
            if (`touches` in e && d === `h` && u.type === `range`) return !1;
            var f = window.getSelection(),
                p = f && f.anchorNode;
            if (p && (p === u || p.contains(u))) return !1;
            var m = Ci(d, u);
            if (!m) return !0;
            if ((m ? (l = d) : ((l = d === `v` ? `h` : `v`), (m = Ci(d, u))), !m)) return !1;
            if ((!r.current && `changedTouches` in e && (s || c) && (r.current = l), !l)) return !0;
            var h = r.current || l;
            return ki(h, t, e, h === `h` ? s : c, !0);
        }, []),
        c = _.useCallback(function (e) {
            var n = e;
            if (!(!Ii.length || Ii[Ii.length - 1] !== a)) {
                var r = `deltaY` in n ? ji(n) : Ai(n),
                    i = t.current.filter(function (e) {
                        return (
                            e.name === n.type &&
                            (e.target === n.target || n.target === e.shadowParent) &&
                            Ni(e.delta, r)
                        );
                    })[0];
                if (i && i.should) {
                    n.cancelable && n.preventDefault();
                    return;
                }
                if (!i) {
                    var c = (o.current.shards || [])
                        .map(Mi)
                        .filter(Boolean)
                        .filter(function (e) {
                            return e.contains(n.target);
                        });
                    (c.length > 0 ? s(n, c[0]) : !o.current.noIsolation) && n.cancelable && n.preventDefault();
                }
            }
        }, []),
        l = _.useCallback(function (e, n, r, i) {
            var a = { name: e, delta: n, target: r, should: i, shadowParent: Ri(r) };
            t.current.push(a),
                setTimeout(function () {
                    t.current = t.current.filter(function (e) {
                        return e !== a;
                    });
                }, 1);
        }, []),
        u = _.useCallback(function (e) {
            (n.current = Ai(e)), (r.current = void 0);
        }, []),
        d = _.useCallback(function (t) {
            l(t.type, ji(t), t.target, s(t, e.lockRef.current));
        }, []),
        f = _.useCallback(function (t) {
            l(t.type, Ai(t), t.target, s(t, e.lockRef.current));
        }, []);
    _.useEffect(function () {
        return (
            Ii.push(a),
            e.setCallbacks({ onScrollCapture: d, onWheelCapture: d, onTouchMoveCapture: f }),
            document.addEventListener(`wheel`, c, vi),
            document.addEventListener(`touchmove`, c, vi),
            document.addEventListener(`touchstart`, u, vi),
            function () {
                (Ii = Ii.filter(function (e) {
                    return e !== a;
                })),
                    document.removeEventListener(`wheel`, c, vi),
                    document.removeEventListener(`touchmove`, c, vi),
                    document.removeEventListener(`touchstart`, u, vi);
            }
        );
    }, []);
    var p = e.removeScrollBar,
        m = e.inert;
    return _.createElement(
        _.Fragment,
        null,
        m ? _.createElement(a, { styles: Pi(i) }) : null,
        p ? _.createElement(hi, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
    );
}
function Ri(e) {
    for (var t = null; e !== null; ) e instanceof ShadowRoot && ((t = e.host), (e = e.host)), (e = e.parentNode);
    return t;
}
var zi = Jr(Yr, Li),
    Bi = _.forwardRef(function (e, t) {
        return _.createElement(Zr, Z({}, e, { ref: t, sideCar: zi }));
    });
Bi.classNames = Zr.classNames;
var Vi = function (e) {
        return typeof document > `u` ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
    },
    Hi = new WeakMap(),
    Ui = new WeakMap(),
    Wi = {},
    Gi = 0,
    Ki = function (e) {
        return e && (e.host || Ki(e.parentNode));
    },
    qi = function (e, t) {
        return t
            .map(function (t) {
                if (e.contains(t)) return t;
                var n = Ki(t);
                return n && e.contains(n)
                    ? n
                    : (console.error(`aria-hidden`, t, `in not contained inside`, e, `. Doing nothing`), null);
            })
            .filter(function (e) {
                return !!e;
            });
    },
    Ji = function (e, t, n, r) {
        var i = qi(t, Array.isArray(e) ? e : [e]);
        Wi[n] || (Wi[n] = new WeakMap());
        var a = Wi[n],
            o = [],
            s = new Set(),
            c = new Set(i),
            l = function (e) {
                !e || s.has(e) || (s.add(e), l(e.parentNode));
            };
        i.forEach(l);
        var u = function (e) {
            !e ||
                c.has(e) ||
                Array.prototype.forEach.call(e.children, function (e) {
                    if (s.has(e)) u(e);
                    else
                        try {
                            var t = e.getAttribute(r),
                                i = t !== null && t !== `false`,
                                c = (Hi.get(e) || 0) + 1,
                                l = (a.get(e) || 0) + 1;
                            Hi.set(e, c),
                                a.set(e, l),
                                o.push(e),
                                c === 1 && i && Ui.set(e, !0),
                                l === 1 && e.setAttribute(n, `true`),
                                i || e.setAttribute(r, `true`);
                        } catch (t) {
                            console.error(`aria-hidden: cannot operate on `, e, t);
                        }
                });
        };
        return (
            u(t),
            s.clear(),
            Gi++,
            function () {
                o.forEach(function (e) {
                    var t = Hi.get(e) - 1,
                        i = a.get(e) - 1;
                    Hi.set(e, t),
                        a.set(e, i),
                        t || (Ui.has(e) || e.removeAttribute(r), Ui.delete(e)),
                        i || e.removeAttribute(n);
                }),
                    Gi--,
                    Gi || ((Hi = new WeakMap()), (Hi = new WeakMap()), (Ui = new WeakMap()), (Wi = {}));
            }
        );
    },
    Yi = function (e, t, n) {
        n === void 0 && (n = `data-aria-hidden`);
        var r = Array.from(Array.isArray(e) ? e : [e]),
            i = t || Vi(e);
        return i
            ? (r.push.apply(r, Array.from(i.querySelectorAll(`[aria-live], script`))), Ji(r, i, n, `aria-hidden`))
            : function () {
                  return null;
              };
    },
    Xi = Object.defineProperty,
    Q = (e, t) => Xi(e, `name`, { value: t, configurable: !0 }),
    Zi = `Dialog`,
    [Qi, $i] = mn(Zi),
    [ea, $] = Qi(Zi),
    ta = Q((e) => {
        let { __scopeDialog: t, children: n, open: r, defaultOpen: i, onOpenChange: a, modal: o = !0 } = e,
            s = _.useRef(null),
            c = _.useRef(null),
            [l, u] = kn({ prop: r, defaultProp: i ?? !1, onChange: a, caller: Zi }),
            [d, f] = _.useState(0),
            [p, m] = _.useState(0);
        return (0, v.jsx)(ea, {
            scope: t,
            triggerRef: s,
            contentRef: c,
            contentId: bn(),
            titleId: bn(),
            descriptionId: bn(),
            titlePresent: d > 0,
            descriptionPresent: p > 0,
            setTitleCount: f,
            setDescriptionCount: m,
            open: l,
            onOpenChange: u,
            onOpenToggle: _.useCallback(() => u((e) => !e), [u]),
            modal: o,
            children: n,
        });
    }, `Dialog`),
    na = `DialogPortal`,
    [ra, ia] = Qi(na, { forceMount: void 0 }),
    aa = Q((e) => {
        let { __scopeDialog: t, forceMount: n, children: r, container: i } = e,
            a = $(na, t);
        return (0, v.jsx)(ra, {
            scope: t,
            forceMount: n,
            children: _.Children.map(r, (e) =>
                (0, v.jsx)(br, {
                    present: n || a.open,
                    children: (0, v.jsx)(_r, { asChild: !0, container: i, children: e }),
                })
            ),
        });
    }, `DialogPortal`),
    oa = `DialogOverlay`,
    sa = _.forwardRef(
        Q(function (e, t) {
            let n = ia(oa, e.__scopeDialog),
                { forceMount: r = n.forceMount, ...i } = e,
                a = $(oa, e.__scopeDialog);
            return a.modal
                ? (0, v.jsx)(br, { present: r || a.open, children: (0, v.jsx)(la, { ...i, ref: t }) })
                : null;
        }, `DialogOverlay`)
    ),
    ca = fe(`DialogOverlay.RemoveScroll`),
    la = _.forwardRef(
        Q(function (e, t) {
            let { __scopeDialog: n, ...r } = e,
                i = $(oa, n),
                a = M(t, Yn());
            return (0, v.jsx)(Bi, {
                as: ca,
                allowPinchZoom: !0,
                shards: [i.contentRef],
                children: (0, v.jsx)(Ln.div, {
                    "data-state": xa(i.open),
                    ...r,
                    ref: a,
                    style: { pointerEvents: `auto`, ...r.style },
                }),
            });
        }, `DialogOverlayImpl`)
    ),
    ua = `DialogContent`,
    da = _.forwardRef(
        Q(function (e, t) {
            let n = ia(ua, e.__scopeDialog),
                { forceMount: r = n.forceMount, ...i } = e,
                a = $(ua, e.__scopeDialog);
            return (0, v.jsx)(br, {
                present: r || a.open,
                children: a.modal ? (0, v.jsx)(fa, { ...i, ref: t }) : (0, v.jsx)(pa, { ...i, ref: t }),
            });
        }, `DialogContent`)
    ),
    fa = _.forwardRef(
        Q(function (e, t) {
            let n = $(ua, e.__scopeDialog),
                r = _.useRef(null),
                i = M(t, n.contentRef, r);
            return (
                _.useEffect(() => {
                    let e = r.current;
                    if (e) return Yi(e);
                }, []),
                (0, v.jsx)(ma, {
                    ...e,
                    ref: i,
                    trapFocus: n.open,
                    disableOutsidePointerEvents: n.open,
                    onCloseAutoFocus: W(e.onCloseAutoFocus, (e) => {
                        e.preventDefault(), n.triggerRef.current?.focus();
                    }),
                    onPointerDownOutside: W(e.onPointerDownOutside, (e) => {
                        let t = e.detail.originalEvent,
                            n = t.button === 0 && t.ctrlKey === !0;
                        (t.button === 2 || n) && e.preventDefault();
                    }),
                    onFocusOutside: W(e.onFocusOutside, (e) => e.preventDefault()),
                })
            );
        }, `DialogContentModal`)
    ),
    pa = _.forwardRef(
        Q(function (e, t) {
            let n = $(ua, e.__scopeDialog),
                r = _.useRef(!1),
                i = _.useRef(!1);
            return (0, v.jsx)(ma, {
                ...e,
                ref: t,
                trapFocus: !1,
                disableOutsidePointerEvents: !1,
                onCloseAutoFocus: (t) => {
                    e.onCloseAutoFocus?.(t),
                        t.defaultPrevented || (r.current || n.triggerRef.current?.focus(), t.preventDefault()),
                        (r.current = !1),
                        (i.current = !1);
                },
                onInteractOutside: (t) => {
                    e.onInteractOutside?.(t),
                        t.defaultPrevented ||
                            ((r.current = !0), t.detail.originalEvent.type === `pointerdown` && (i.current = !0));
                    let a = t.target;
                    n.triggerRef.current?.contains(a) && t.preventDefault(),
                        t.detail.originalEvent.type === `focusin` && i.current && t.preventDefault();
                },
            });
        }, `DialogContentNonModal`)
    ),
    ma = _.forwardRef(
        Q(function (e, t) {
            let { __scopeDialog: n, trapFocus: r, onOpenAutoFocus: i, onCloseAutoFocus: a, ...o } = e,
                s = $(ua, n);
            return (
                jr(),
                (0, v.jsx)(v.Fragment, {
                    children: (0, v.jsx)(ar, {
                        asChild: !0,
                        loop: !0,
                        trapped: r,
                        onMountAutoFocus: i,
                        onUnmountAutoFocus: a,
                        children: (0, v.jsx)(Jn, {
                            role: `dialog`,
                            id: s.contentId,
                            "aria-describedby": s.descriptionPresent ? s.descriptionId : void 0,
                            "aria-labelledby": s.titlePresent ? s.titleId : void 0,
                            "data-state": xa(s.open),
                            ...o,
                            ref: t,
                            deferPointerDownOutside: !0,
                            onDismiss: () => s.onOpenChange(!1),
                        }),
                    }),
                })
            );
        }, `DialogContentImpl`)
    ),
    ha = `DialogTitle`,
    ga = _.forwardRef(
        Q(function (e, t) {
            let { __scopeDialog: n, ...r } = e,
                i = $(ha, n),
                { setTitleCount: a } = i;
            return (
                K(() => (a((e) => e + 1), () => a((e) => e - 1)), [a]),
                (0, v.jsx)(Ln.h2, { id: i.titleId, ...r, ref: t })
            );
        }, `DialogTitle`)
    ),
    _a = `DialogDescription`,
    va = _.forwardRef(
        Q(function (e, t) {
            let { __scopeDialog: n, ...r } = e,
                i = $(_a, n),
                { setDescriptionCount: a } = i;
            return (
                K(() => (a((e) => e + 1), () => a((e) => e - 1)), [a]),
                (0, v.jsx)(Ln.p, { id: i.descriptionId, ...r, ref: t })
            );
        }, `DialogDescription`)
    ),
    ya = `DialogClose`,
    ba = _.forwardRef(
        Q(function (e, t) {
            let { __scopeDialog: n, ...r } = e,
                i = $(ya, n);
            return (0, v.jsx)(Ln.button, {
                type: `button`,
                ...r,
                ref: t,
                onClick: W(e.onClick, () => i.onOpenChange(!1)),
            });
        }, `DialogClose`)
    );
function xa(e) {
    return e ? `open` : `closed`;
}
Q(xa, `getState`);
var Sa = ta,
    Ca = aa,
    wa = _.forwardRef(({ className: e, ...t }, n) =>
        (0, v.jsx)(sa, {
            className: Yt(
                `fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0`,
                e
            ),
            ...t,
            ref: n,
        })
    );
wa.displayName = sa.displayName;
var Ta = Ae(
        `fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out`,
        {
            variants: {
                side: {
                    top: `inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top`,
                    bottom: `inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom`,
                    left: `inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm`,
                    right: `inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm`,
                },
            },
            defaultVariants: { side: `right` },
        }
    ),
    Ea = _.forwardRef(({ side: e = `right`, className: t, children: n, ...r }, i) =>
        (0, v.jsxs)(Ca, {
            children: [
                (0, v.jsx)(wa, {}),
                (0, v.jsxs)(da, {
                    ref: i,
                    className: Yt(Ta({ side: e }), t),
                    ...r,
                    children: [
                        (0, v.jsxs)(ba, {
                            className: `absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary`,
                            children: [
                                (0, v.jsx)(ce, { className: `h-4 w-4` }),
                                (0, v.jsx)(`span`, { className: `sr-only`, children: `Close` }),
                            ],
                        }),
                        n,
                    ],
                }),
            ],
        })
    );
Ea.displayName = da.displayName;
var Da = ({ className: e, ...t }) =>
    (0, v.jsx)(`div`, { className: Yt(`flex flex-col space-y-2 text-center sm:text-left`, e), ...t });
Da.displayName = `SheetHeader`;
var Oa = _.forwardRef(({ className: e, ...t }, n) =>
    (0, v.jsx)(ga, { ref: n, className: Yt(`text-lg font-semibold text-foreground`, e), ...t })
);
Oa.displayName = ga.displayName;
var ka = _.forwardRef(({ className: e, ...t }, n) =>
    (0, v.jsx)(va, { ref: n, className: Yt(`text-sm text-muted-foreground`, e), ...t })
);
ka.displayName = va.displayName;
function Aa({ open: e, onOpenChange: t }) {
    let { items: n, total: r, count: i, setQty: o, remove: s, clear: c } = S(),
        l = r + 3;
    return (0, v.jsx)(Sa, {
        open: e,
        onOpenChange: t,
        children: (0, v.jsxs)(Ea, {
            side: `left`,
            className: `flex w-full flex-col gap-0 bg-background p-0 sm:max-w-md`,
            children: [
                (0, v.jsxs)(Da, {
                    className: `border-b border-border p-5 text-start`,
                    children: [
                        (0, v.jsxs)(Oa, {
                            className: `flex items-center gap-2 text-xl`,
                            children: [(0, v.jsx)(k, { className: `h-5 w-5 text-accent` }), `سلة المشتريات`],
                        }),
                        (0, v.jsx)(ka, { children: `راجع الكميات ثم أرسل الطلب مباشرة عبر واتساب.` }),
                    ],
                }),
                n.length === 0
                    ? (0, v.jsxs)(`div`, {
                          className: `flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center`,
                          children: [
                              (0, v.jsx)(k, { className: `h-10 w-10 text-muted-foreground` }),
                              (0, v.jsx)(`p`, { className: `text-muted-foreground`, children: `سلتك فارغة حاليًا` }),
                              (0, v.jsx)(Zt, { variant: `subtle`, onClick: () => t(!1), children: `تصفح الأجهزة` }),
                          ],
                      })
                    : (0, v.jsxs)(v.Fragment, {
                          children: [
                              (0, v.jsx)(`ul`, {
                                  className: `flex-1 space-y-3 overflow-y-auto p-5`,
                                  children: n.map(({ product: e, qty: t }) =>
                                      (0, v.jsxs)(
                                          `li`,
                                          {
                                              className: `flex gap-3 rounded-xl border border-border bg-surface p-3`,
                                              children: [
                                                  (0, v.jsx)(`img`, {
                                                      src: e.image,
                                                      alt: e.name,
                                                      loading: `lazy`,
                                                      className: `h-20 w-20 shrink-0 rounded-lg object-cover`,
                                                  }),
                                                  (0, v.jsxs)(`div`, {
                                                      className: `min-w-0 flex-1`,
                                                      children: [
                                                          (0, v.jsxs)(`div`, {
                                                              className: `flex items-start justify-between gap-2`,
                                                              children: [
                                                                  (0, v.jsxs)(`div`, {
                                                                      className: `min-w-0`,
                                                                      children: [
                                                                          (0, v.jsx)(`p`, {
                                                                              className: `truncate font-bold`,
                                                                              children: e.name,
                                                                          }),
                                                                          (0, v.jsx)(`p`, {
                                                                              className: `text-xs text-muted-foreground`,
                                                                              children: e.subtitle,
                                                                          }),
                                                                      ],
                                                                  }),
                                                                  (0, v.jsx)(`button`, {
                                                                      type: `button`,
                                                                      onClick: () => s(e.id),
                                                                      "aria-label": `حذف ${e.name}`,
                                                                      className: `rounded-md p-1 text-muted-foreground transition-colors hover:text-destructive`,
                                                                      children: (0, v.jsx)(se, {
                                                                          className: `h-4 w-4`,
                                                                      }),
                                                                  }),
                                                              ],
                                                          }),
                                                          (0, v.jsxs)(`div`, {
                                                              className: `mt-3 flex items-center justify-between gap-2`,
                                                              children: [
                                                                  (0, v.jsxs)(`div`, {
                                                                      className: `flex items-center gap-1 rounded-lg border border-border bg-surface-2 p-1`,
                                                                      children: [
                                                                          (0, v.jsx)(`button`, {
                                                                              type: `button`,
                                                                              "aria-label": `إنقاص الكمية`,
                                                                              onClick: () => o(e.id, t - 1),
                                                                              className: `grid h-7 w-7 place-items-center rounded-md hover:bg-secondary`,
                                                                              children: (0, v.jsx)(ae, {
                                                                                  className: `h-3.5 w-3.5`,
                                                                              }),
                                                                          }),
                                                                          (0, v.jsx)(`span`, {
                                                                              className: `min-w-7 text-center text-sm font-bold`,
                                                                              children: t,
                                                                          }),
                                                                          (0, v.jsx)(`button`, {
                                                                              type: `button`,
                                                                              "aria-label": `زيادة الكمية`,
                                                                              onClick: () => o(e.id, t + 1),
                                                                              className: `grid h-7 w-7 place-items-center rounded-md hover:bg-secondary`,
                                                                              children: (0, v.jsx)(oe, {
                                                                                  className: `h-3.5 w-3.5`,
                                                                              }),
                                                                          }),
                                                                      ],
                                                                  }),
                                                                  (0, v.jsxs)(`p`, {
                                                                      className: `font-extrabold text-accent`,
                                                                      children: [
                                                                          t * e.price,
                                                                          ` `,
                                                                          (0, v.jsx)(`span`, {
                                                                              className: `text-xs`,
                                                                              children: `د.أ`,
                                                                          }),
                                                                      ],
                                                                  }),
                                                              ],
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          },
                                          e.id
                                      )
                                  ),
                              }),
                              (0, v.jsxs)(`div`, {
                                  className: `space-y-3 border-t border-border p-5`,
                                  children: [
                                      (0, v.jsxs)(`div`, {
                                          className: `space-y-2 rounded-xl border border-border bg-surface p-4`,
                                          children: [
                                              (0, v.jsxs)(`div`, {
                                                  className: `flex items-center justify-between text-sm text-muted-foreground`,
                                                  children: [
                                                      (0, v.jsx)(`span`, { children: `مجموع الأجهزة` }),
                                                      (0, v.jsxs)(`span`, {
                                                          className: `font-bold text-foreground`,
                                                          children: [r, ` د.أ`],
                                                      }),
                                                  ],
                                              }),
                                              (0, v.jsxs)(`div`, {
                                                  className: `flex items-center justify-between text-sm text-muted-foreground`,
                                                  children: [
                                                      (0, v.jsx)(`span`, { children: `التوصيل لكل الأردن` }),
                                                      (0, v.jsxs)(`span`, {
                                                          className: `font-bold text-foreground`,
                                                          children: [3, ` د.أ`],
                                                      }),
                                                  ],
                                              }),
                                              (0, v.jsxs)(`div`, {
                                                  className: `flex items-center justify-between border-t border-border pt-2 text-lg font-extrabold`,
                                                  children: [
                                                      (0, v.jsx)(`span`, { children: `الإجمالي` }),
                                                      (0, v.jsxs)(`span`, {
                                                          className: `text-accent`,
                                                          children: [l, ` د.أ`],
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                      (0, v.jsx)(Zt, {
                                          asChild: !0,
                                          variant: `whatsapp`,
                                          size: `xl`,
                                          className: `w-full`,
                                          children: (0, v.jsxs)(`a`, {
                                              href: a(
                                                  `مرحبًا الحريف ستور \nأريد إتمام الطلب التالي:\n\n${n.map(
                                                      (e, t) =>
                                                          `${t + 1}) ${e.product.name} (${e.product.subtitle}) × ${e.qty} = ${e.qty * e.product.price} د.أ`
                                                  ).join(`
`)}\n\nعدد القطع: ${i}\nمجموع الأجهزة: ${r} د.أ\nرسوم التوصيل: 3 د.أ\nالإجمالي النهائي: ${l} د.أ\n\nأرجو تزويدي بتفاصيل التوصيل. (${u})`
                                              ),
                                              target: `_blank`,
                                              rel: `noopener noreferrer`,
                                              children: [
                                                  (0, v.jsx)(Qt, { className: `h-5 w-5` }),
                                                  `إتمام الطلب عبر واتساب`,
                                              ],
                                          }),
                                      }),
                                      (0, v.jsx)(Zt, {
                                          variant: `subtle`,
                                          className: `w-full`,
                                          onClick: c,
                                          children: `تفريغ السلة`,
                                      }),
                                  ],
                              }),
                          ],
                      }),
            ],
        }),
    });
}
export {
    $t as a,
    ce as c,
    C as d,
    w as f,
    en as i,
    k as l,
    S as m,
    rn as n,
    Qt as o,
    x as p,
    tn as r,
    Zt as s,
    Aa as t,
    D as u,
};
