import { a as e, i as t, o as n, s as r, u as i } from "./CartSheet-C6_rPWP2.js";
import { h as a, i as o, l as s, m as c, r as l, t as u, x as d } from "./index-B149KO5W.js";
import { t as f } from "./map-pin-BZBir7Cl.js";
var p = i(`phone`, [
        [
            `path`,
            {
                d: `M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,
                key: `9njp5v`,
            },
        ],
    ]),
    m = d();
function h({ hideHeader: i }) {
    return (0, m.jsx)(`section`, {
        id: `contact`,
        className: `section-pad`,
        children: (0, m.jsxs)(`div`, {
            className: `mx-auto max-w-7xl px-4 sm:px-6`,
            children: [
                !i &&
                    (0, m.jsxs)(`header`, {
                        className: `max-w-2xl`,
                        children: [
                            (0, m.jsx)(`p`, { className: `text-sm font-bold text-accent`, children: `تواصل معنا` }),
                            (0, m.jsx)(`h2`, {
                                className: `mt-2 text-3xl sm:text-4xl`,
                                children: `جاهزون للرد على استفسارك`,
                            }),
                            (0, m.jsx)(`p`, {
                                className: `mt-3 text-muted-foreground`,
                                children: `راسلنا على واتساب أو تابعنا على مواقع التواصل لمتابعة آخر الأجهزة والعروض.`,
                            }),
                        ],
                    }),
                (0, m.jsxs)(`div`, {
                    className: `mt-10 grid gap-4 md:grid-cols-3`,
                    children: [
                        (0, m.jsxs)(`a`, {
                            href: a(`مرحبا الحريف ستور  عندي استفسار.`),
                            target: `_blank`,
                            rel: `noopener noreferrer`,
                            className: `card-elevated rounded-2xl p-6`,
                            children: [
                                (0, m.jsx)(n, { className: `h-7 w-7 text-whatsapp` }),
                                (0, m.jsx)(`h3`, { className: `mt-4 text-lg`, children: `واتساب` }),
                                (0, m.jsx)(`p`, {
                                    className: `mt-1 text-sm text-muted-foreground`,
                                    dir: `ltr`,
                                    children: c,
                                }),
                            ],
                        }),
                        (0, m.jsxs)(`a`, {
                            href: s,
                            target: `_blank`,
                            rel: `noopener noreferrer`,
                            className: `card-elevated rounded-2xl p-6`,
                            children: [
                                (0, m.jsx)(f, { className: `h-7 w-7 text-accent` }),
                                (0, m.jsx)(`h3`, { className: `mt-4 text-lg`, children: `موقع المحل` }),
                                (0, m.jsx)(`p`, { className: `mt-1 text-sm text-muted-foreground`, children: u }),
                            ],
                        }),
                        (0, m.jsxs)(`div`, {
                            className: `card-elevated rounded-2xl p-6`,
                            children: [
                                (0, m.jsx)(p, { className: `h-7 w-7 text-primary` }),
                                (0, m.jsx)(`h3`, { className: `mt-4 text-lg`, children: `مواقع التواصل` }),
                                (0, m.jsxs)(`div`, {
                                    className: `mt-3 flex gap-2`,
                                    children: [
                                        (0, m.jsx)(r, {
                                            asChild: !0,
                                            variant: `subtle`,
                                            size: `icon`,
                                            "aria-label": `إنستغرام الحريف ستور`,
                                            children: (0, m.jsx)(`a`, {
                                                href: o,
                                                target: `_blank`,
                                                rel: `noopener noreferrer`,
                                                children: (0, m.jsx)(e, { className: `h-5 w-5` }),
                                            }),
                                        }),
                                        (0, m.jsx)(r, {
                                            asChild: !0,
                                            variant: `subtle`,
                                            size: `icon`,
                                            "aria-label": `فيسبوك الحريف ستور`,
                                            children: (0, m.jsx)(`a`, {
                                                href: l,
                                                target: `_blank`,
                                                rel: `noopener noreferrer`,
                                                children: (0, m.jsx)(t, { className: `h-5 w-5` }),
                                            }),
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        }),
    });
}
export { h as t };
