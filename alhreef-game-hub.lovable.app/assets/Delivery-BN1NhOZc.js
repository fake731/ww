import { u as e } from "./CartSheet-C6_rPWP2.js";
import { x as t } from "./index-B149KO5W.js";
var n = e(`clock-3`, [
        [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
        [`path`, { d: `M12 6v6h4`, key: `135r8i` }],
    ]),
    r = e(`package-check`, [
        [`path`, { d: `m16 16 2 2 4-4`, key: `gfu2re` }],
        [
            `path`,
            {
                d: `M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14`,
                key: `e7tb2h`,
            },
        ],
        [`path`, { d: `m7.5 4.27 9 5.15`, key: `1c824w` }],
        [`polyline`, { points: `3.29 7 12 12 20.71 7`, key: `ousv84` }],
        [`line`, { x1: `12`, x2: `12`, y1: `22`, y2: `12`, key: `a4e8g8` }],
    ]),
    i = e(`truck`, [
        [`path`, { d: `M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2`, key: `wrbu53` }],
        [`path`, { d: `M15 18H9`, key: `1lyqi6` }],
        [
            `path`,
            { d: `M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14`, key: `lysw3i` },
        ],
        [`circle`, { cx: `17`, cy: `18`, r: `2`, key: `332jqn` }],
        [`circle`, { cx: `7`, cy: `18`, r: `2`, key: `19iecd` }],
    ]),
    a = t(),
    o = [
        { icon: i, title: `3 دنانير لكل الأردن`, text: `رسوم توصيل ثابتة 3 د.أ إلى باب بيتك في جميع محافظات المملكة.` },
        { icon: r, title: `تغليف وفحص`, text: `كل جهاز يفحص بعناية من الحريف ستور .` },
        { icon: n, title: `تنسيق سريع`, text: `نتفق على وقت التسليم عبر واتساب .` },
    ];
function s({ hideHeader: e }) {
    return (0, a.jsx)(`section`, {
        id: `delivery`,
        className: `section-pad`,
        children: (0, a.jsx)(`div`, {
            className: `mx-auto max-w-7xl px-4 sm:px-6`,
            children: (0, a.jsxs)(`div`, {
                className: `card-elevated overflow-hidden rounded-3xl p-8 sm:p-12`,
                children: [
                    !e &&
                        (0, a.jsxs)(`header`, {
                            className: `max-w-2xl`,
                            children: [
                                (0, a.jsx)(`p`, { className: `text-sm font-bold text-accent`, children: `التوصيل` }),
                                (0, a.jsx)(`h2`, {
                                    className: `mt-2 text-3xl sm:text-4xl`,
                                    children: `توصيل لكل الأردن بـ 3 دنانير 🇯🇴`,
                                }),
                                (0, a.jsx)(`p`, {
                                    className: `mt-3 text-muted-foreground`,
                                    children: `أينما كنت داخل الأردن، طلبك يوصلك مفحوصًا وجاهزًا للتشغيل — رسوم التوصيل 3 دنانير فقط وتُضاف تلقائيًا إلى إجمالي طلبك.`,
                                }),
                            ],
                        }),
                    (0, a.jsx)(`div`, {
                        className: `mt-8 grid gap-4 sm:grid-cols-3`,
                        children: o.map(({ icon: e, title: t, text: n }) =>
                            (0, a.jsxs)(
                                `div`,
                                {
                                    className: `rounded-2xl border border-border bg-surface-2 p-5`,
                                    children: [
                                        (0, a.jsx)(e, { className: `h-6 w-6 text-accent` }),
                                        (0, a.jsx)(`h3`, { className: `mt-3 text-lg`, children: t }),
                                        (0, a.jsx)(`p`, {
                                            className: `mt-1 text-sm leading-7 text-muted-foreground`,
                                            children: n,
                                        }),
                                    ],
                                },
                                t
                            )
                        ),
                    }),
                ],
            }),
        }),
    });
}
export { i as n, s as t };
