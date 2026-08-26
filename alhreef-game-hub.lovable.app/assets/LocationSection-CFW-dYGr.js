import { s as e, u as t } from "./CartSheet-C6_rPWP2.js";
import { C as n, a as r, c as i, l as a, n as o, o as s, t as c, w as l, x as u } from "./index-B149KO5W.js";
import { t as d } from "./map-pin-BZBir7Cl.js";
var f = t(`clock`, [
        [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
        [`path`, { d: `M12 6v6l4 2`, key: `mmk7yg` }],
    ]),
    p = t(`moon`, [
        [
            `path`,
            {
                d: `M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,
                key: `kfwtm`,
            },
        ],
    ]),
    m = t(`navigation`, [[`polygon`, { points: `3 11 22 2 13 21 11 13 3 11`, key: `1ltx0t` }]]),
    h = t(`sun`, [
        [`circle`, { cx: `12`, cy: `12`, r: `4`, key: `4exip2` }],
        [`path`, { d: `M12 2v2`, key: `tus03m` }],
        [`path`, { d: `M12 20v2`, key: `1lh1kg` }],
        [`path`, { d: `m4.93 4.93 1.41 1.41`, key: `149t6j` }],
        [`path`, { d: `m17.66 17.66 1.41 1.41`, key: `ptbguv` }],
        [`path`, { d: `M2 12h2`, key: `1t8f8n` }],
        [`path`, { d: `M20 12h2`, key: `1q8mjw` }],
        [`path`, { d: `m6.34 17.66-1.41 1.41`, key: `1m8zz5` }],
        [`path`, { d: `m19.07 4.93-1.41 1.41`, key: `1shlcs` }],
    ]),
    g = l(n(), 1),
    _ = u();
function v({ hideHeader: t }) {
    let [n, l] = (0, g.useState)(!0);
    return (0, _.jsx)(`section`, {
        id: `location`,
        className: `section-pad`,
        children: (0, _.jsx)(`div`, {
            className: `mx-auto max-w-7xl px-4 sm:px-6`,
            children: (0, _.jsxs)(`div`, {
                className: `grid gap-8 lg:grid-cols-[0.9fr_1.1fr]`,
                children: [
                    (0, _.jsxs)(`div`, {
                        children: [
                            !t &&
                                (0, _.jsxs)(_.Fragment, {
                                    children: [
                                        (0, _.jsx)(`p`, {
                                            className: `text-sm font-bold text-accent`,
                                            children: `موقعنا`,
                                        }),
                                        (0, _.jsx)(`h2`, {
                                            className: `mt-2 text-3xl sm:text-4xl`,
                                            children: `زورنا في المحل`,
                                        }),
                                        (0, _.jsx)(`p`, {
                                            className: `mt-3 leading-8 text-muted-foreground`,
                                            children: `نستقبلك في المحل لتجربة الأجهزة على أرض الواقع قبل الشراء.`,
                                        }),
                                    ],
                                }),
                            (0, _.jsxs)(`ul`, {
                                className: `mt-6 space-y-3`,
                                children: [
                                    (0, _.jsxs)(`li`, {
                                        className: `flex items-start gap-3 rounded-xl border border-border bg-surface p-4`,
                                        children: [
                                            (0, _.jsx)(d, { className: `mt-0.5 h-5 w-5 shrink-0 text-accent` }),
                                            (0, _.jsxs)(`div`, {
                                                className: `min-w-0`,
                                                children: [
                                                    (0, _.jsx)(`p`, { className: `font-bold`, children: `العنوان` }),
                                                    (0, _.jsx)(`p`, {
                                                        className: `text-sm text-muted-foreground`,
                                                        children: c,
                                                    }),
                                                    (0, _.jsxs)(`p`, {
                                                        className: `mt-1 text-xs text-muted-foreground`,
                                                        dir: `ltr`,
                                                        children: [r.toFixed(6), `, `, s.toFixed(6)],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, _.jsxs)(`li`, {
                                        className: `flex items-start gap-3 rounded-xl border border-border bg-surface p-4`,
                                        children: [
                                            (0, _.jsx)(f, { className: `mt-0.5 h-5 w-5 shrink-0 text-accent` }),
                                            (0, _.jsxs)(`div`, {
                                                className: `min-w-0`,
                                                children: [
                                                    (0, _.jsx)(`p`, {
                                                        className: `font-bold`,
                                                        children: `للاستفسار عن أوقات الدوام`,
                                                    }),
                                                    (0, _.jsx)(`p`, {
                                                        className: `text-sm text-muted-foreground`,
                                                        children: `تواصل معنا عبر واتساب `,
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, _.jsxs)(`div`, {
                                className: `mt-6 flex flex-col gap-2 sm:flex-row`,
                                children: [
                                    (0, _.jsx)(e, {
                                        asChild: !0,
                                        variant: `hero`,
                                        size: `lg`,
                                        className: `w-full sm:w-auto`,
                                        children: (0, _.jsxs)(`a`, {
                                            href: o,
                                            target: `_blank`,
                                            rel: `noopener noreferrer`,
                                            children: [(0, _.jsx)(m, { className: `h-4 w-4` }), `الحصول على اتجاهات`],
                                        }),
                                    }),
                                    (0, _.jsx)(e, {
                                        asChild: !0,
                                        variant: `subtle`,
                                        size: `lg`,
                                        className: `w-full sm:w-auto`,
                                        children: (0, _.jsxs)(`a`, {
                                            href: a,
                                            target: `_blank`,
                                            rel: `noopener noreferrer`,
                                            children: [(0, _.jsx)(d, { className: `h-4 w-4` }), `فتح في خرائط جوجل`],
                                        }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, _.jsxs)(`div`, {
                        className: `overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]`,
                        children: [
                            (0, _.jsxs)(`div`, {
                                className: `flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3`,
                                children: [
                                    (0, _.jsx)(`p`, {
                                        className: `text-sm font-bold`,
                                        children: `خرائط جوجل — الحريف ستور`,
                                    }),
                                    (0, _.jsxs)(`button`, {
                                        type: `button`,
                                        onClick: () => l((e) => !e),
                                        "aria-label": n ? `تفعيل الوضع النهاري ` : `تفعيل الوضع الليلي `,
                                        className: `inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 py-2 text-xs font-bold transition-colors hover:border-primary`,
                                        children: [
                                            n
                                                ? (0, _.jsx)(h, { className: `h-4 w-4 text-accent` })
                                                : (0, _.jsx)(p, { className: `h-4 w-4 text-accent` }),
                                            n ? `وضع نهاري` : `وضع ليلي`,
                                        ],
                                    }),
                                ],
                            }),
                            (0, _.jsx)(`iframe`, {
                                title: `موقع الحريف ستور على خرائط جوجل`,
                                src: i,
                                loading: `lazy`,
                                referrerPolicy: `no-referrer-when-downgrade`,
                                className: `h-[360px] w-full transition-[filter] duration-500 lg:h-[calc(100%-57px)] lg:min-h-[420px]`,
                                style: n
                                    ? { filter: `invert(0.92) hue-rotate(180deg) contrast(0.9) saturate(0.85)` }
                                    : void 0,
                            }),
                        ],
                    }),
                ],
            }),
        }),
    });
}
export { v as t };
