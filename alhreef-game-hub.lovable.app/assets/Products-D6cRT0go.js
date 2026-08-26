import { f as e, l as t, m as n, o as r, s as i, u as a } from "./CartSheet-C6_rPWP2.js";
import { g as o, h as s, u as c, x as l } from "./index-B149KO5W.js";
var u = a(`check`, [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]]),
    d = l();
function f({ onOpenCart: a, hideHeader: l }) {
    let { add: f } = n(),
        { openCart: p } = e(),
        m = a ?? p;
    return (0, d.jsx)(`section`, {
        id: `devices`,
        className: `section-pad`,
        children: (0, d.jsxs)(`div`, {
            className: `mx-auto max-w-7xl px-4 sm:px-6`,
            children: [
                !l &&
                    (0, d.jsxs)(`header`, {
                        className: `max-w-2xl`,
                        children: [
                            (0, d.jsx)(`p`, { className: `text-sm font-bold text-accent`, children: `الأجهزة` }),
                            (0, d.jsx)(`h2`, {
                                className: `mt-2 text-3xl sm:text-4xl`,
                                children: `أجهزة بلايستيشن جاهزة للتشغيل`,
                            }),
                            (0, d.jsx)(`p`, {
                                className: `mt-3 text-muted-foreground`,
                                children: `كل جهاز يصلك مفحوصا مع يد التحكم وكيبلاته  ومكفول سنة .`,
                            }),
                        ],
                    }),
                (0, d.jsx)(`div`, {
                    className: `mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4`,
                    children: c.map((e) =>
                        (0, d.jsxs)(
                            `article`,
                            {
                                className: `card-elevated flex flex-col overflow-hidden rounded-2xl`,
                                children: [
                                    (0, d.jsxs)(`div`, {
                                        className: `relative aspect-square overflow-hidden bg-surface-2`,
                                        children: [
                                            (0, d.jsx)(`img`, {
                                                src: e.image,
                                                alt: `${e.name} ${e.subtitle} من الحريف ستور`,
                                                loading: `lazy`,
                                                className: `h-full w-full object-cover transition-transform duration-500 hover:scale-105`,
                                            }),
                                            e.condition &&
                                                (0, d.jsx)(`span`, {
                                                    className: `absolute top-3 start-3 rounded-full bg-[image:var(--gradient-gold)] px-3 py-1 text-xs font-bold text-gold-foreground`,
                                                    children: e.condition,
                                                }),
                                        ],
                                    }),
                                    (0, d.jsxs)(`div`, {
                                        className: `flex flex-1 flex-col p-5`,
                                        children: [
                                            (0, d.jsxs)(`div`, {
                                                className: `flex items-start justify-between gap-3`,
                                                children: [
                                                    (0, d.jsxs)(`div`, {
                                                        className: `min-w-0`,
                                                        children: [
                                                            (0, d.jsx)(`h3`, {
                                                                className: `truncate text-lg`,
                                                                children: e.name,
                                                            }),
                                                            (0, d.jsx)(`p`, {
                                                                className: `text-xs font-semibold tracking-wide text-muted-foreground`,
                                                                children: e.subtitle,
                                                            }),
                                                        ],
                                                    }),
                                                    (0, d.jsxs)(`p`, {
                                                        className: `shrink-0 text-2xl font-extrabold text-accent`,
                                                        children: [
                                                            e.price,
                                                            (0, d.jsx)(`span`, {
                                                                className: `ms-1 text-sm font-bold`,
                                                                children: `د.أ`,
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            (0, d.jsx)(`ul`, {
                                                className: `mt-4 flex flex-wrap gap-1.5`,
                                                children: e.features.map((e) =>
                                                    (0, d.jsxs)(
                                                        `li`,
                                                        {
                                                            className: `inline-flex items-center gap-1 rounded-md border border-border bg-surface-2 px-2 py-1 text-[11px] font-semibold text-muted-foreground`,
                                                            children: [
                                                                (0, d.jsx)(u, { className: `h-3 w-3 text-accent` }),
                                                                e,
                                                            ],
                                                        },
                                                        e
                                                    )
                                                ),
                                            }),
                                            (0, d.jsxs)(`div`, {
                                                className: `mt-5 flex gap-2`,
                                                children: [
                                                    (0, d.jsxs)(i, {
                                                        variant: `hero`,
                                                        className: `flex-1`,
                                                        onClick: () => {
                                                            f(e.id),
                                                                o.success(`تمت الإضافة إلى السلة`, {
                                                                    description: e.name,
                                                                    action: { label: `عرض السلة`, onClick: m },
                                                                });
                                                        },
                                                        children: [
                                                            (0, d.jsx)(t, { className: `h-4 w-4` }),
                                                            `أضف إلى السلة`,
                                                        ],
                                                    }),
                                                    (0, d.jsx)(i, {
                                                        asChild: !0,
                                                        variant: `subtle`,
                                                        size: `icon`,
                                                        "aria-label": `استفسار عن ${e.name}`,
                                                        children: (0, d.jsx)(`a`, {
                                                            href: s(
                                                                `مرحبا الحريف ستور  بدي تفاصيل أكثر عن ${e.name} (${e.subtitle}) بسعر ${e.price} د.أ`
                                                            ),
                                                            target: `_blank`,
                                                            rel: `noopener noreferrer`,
                                                            children: (0, d.jsx)(r, { className: `h-4 w-4` }),
                                                        }),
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
            ],
        }),
    });
}
export { f as t };
