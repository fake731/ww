import { d as e, n as t, p as n, r, t as i } from "./CartSheet-C6_rPWP2.js";
import { C as a, w as o, x as s } from "./index-B149KO5W.js";
var c = o(a(), 1),
    l = s();
function u({ children: a }) {
    let [o, s] = (0, c.useState)(!1);
    return (0, l.jsx)(n, {
        children: (0, l.jsxs)(e.Provider, {
            value: { openCart: () => s(!0) },
            children: [
                (0, l.jsx)(r, { onOpenCart: () => s(!0) }),
                (0, l.jsx)(`main`, { className: `min-h-[70vh]`, children: a }),
                (0, l.jsx)(t, {}),
                (0, l.jsx)(i, { open: o, onOpenChange: s }),
            ],
        }),
    });
}
function d({ no: e, eyebrow: t, title: n, desc: r }) {
    return (0, l.jsxs)(`header`, {
        className: `mx-auto max-w-7xl px-4 pb-2 pt-28 sm:px-6 sm:pt-32`,
        children: [
            (0, l.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [
                    (0, l.jsx)(`span`, {
                        className: `grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-gold)] text-base font-extrabold text-gold-foreground`,
                        children: e,
                    }),
                    (0, l.jsx)(`p`, { className: `text-sm font-bold text-accent`, children: t }),
                ],
            }),
            (0, l.jsx)(`h1`, { className: `mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl`, children: n }),
            (0, l.jsx)(`p`, {
                className: `mt-3 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base`,
                children: r,
            }),
        ],
    });
}
export { u as n, d as t };
