module.exports = [
"[project]/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tailwind$2d$merge$40$2$2e$5$2e$5$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tailwind-merge@2.5.5/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tailwind$2d$merge$40$2$2e$5$2e$5$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),
"[project]/components/ui/button.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$slot$40$1$2e$2$2e$4_$40$types$2b$react$40$18$2e$0$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@radix-ui+react-slot@1.2.4_@types+react@18.0.0_react@18.3.1/node_modules/@radix-ui/react-slot/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
    variants: {
        variant: {
            default: 'bg-primary text-primary-foreground hover:bg-primary/90',
            destructive: 'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
            outline: 'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
            secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
            ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
            link: 'text-primary underline-offset-4 hover:underline'
        },
        size: {
            default: 'h-9 px-4 py-2 has-[>svg]:px-3',
            sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
            lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
            icon: 'size-9',
            'icon-sm': 'size-8',
            'icon-lg': 'size-10'
        }
    },
    defaultVariants: {
        variant: 'default',
        size: 'default'
    }
});
function Button({ className, variant, size, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$slot$40$1$2e$2$2e$4_$40$types$2b$react$40$18$2e$0$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Slot"] : 'button';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/button.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/ui/input.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
function Input({ className, type, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        type: type,
        "data-slot": "input",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm', 'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]', 'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/input.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/ui/card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card,
    "CardAction",
    ()=>CardAction,
    "CardContent",
    ()=>CardContent,
    "CardDescription",
    ()=>CardDescription,
    "CardFooter",
    ()=>CardFooter,
    "CardHeader",
    ()=>CardHeader,
    "CardTitle",
    ()=>CardTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
function Card({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
function CardHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
function CardTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('leading-none font-semibold', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
function CardDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
function CardAction({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-action",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
function CardContent({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('px-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
function CardFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex items-center px-6 [.border-t]:pt-6', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 76,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/ui/alert.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Alert",
    ()=>Alert,
    "AlertDescription",
    ()=>AlertDescription,
    "AlertTitle",
    ()=>AlertTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
const alertVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])('relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current', {
    variants: {
        variant: {
            default: 'bg-card text-card-foreground',
            destructive: 'text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90'
        }
    },
    defaultVariants: {
        variant: 'default'
    }
});
function Alert({ className, variant, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "alert",
        role: "alert",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(alertVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/alert.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
function AlertTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "alert-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/alert.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
function AlertDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "alert-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/alert.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/auth/login-form.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LoginForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/alert.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
// const API_BASE = "https://api.clicknbit.in"
const API_BASE = "";
function LoginForm({ onLoginSuccess }) {
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE}/api/admin/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }
            onLoginSuccess(data.data.token);
        } catch (err) {
            setError(err instanceof Error ? err.message : "An error occurred");
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center justify-center min-h-screen bg-background",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
            className: "w-full max-w-md",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                            children: "Admin Login"
                        }, void 0, false, {
                            fileName: "[project]/components/auth/login-form.tsx",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                            children: "Enter your credentials to access the admin panel"
                        }, void 0, false, {
                            fileName: "[project]/components/auth/login-form.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/auth/login-form.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        onSubmit: handleSubmit,
                        className: "space-y-4",
                        children: [
                            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                                variant: "destructive",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                                    children: error
                                }, void 0, false, {
                                    fileName: "[project]/components/auth/login-form.tsx",
                                    lineNumber: 61,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/auth/login-form.tsx",
                                lineNumber: 60,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "text-sm font-medium",
                                        children: "Email"
                                    }, void 0, false, {
                                        fileName: "[project]/components/auth/login-form.tsx",
                                        lineNumber: 65,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                        type: "email",
                                        placeholder: "admin@example.com",
                                        value: email,
                                        onChange: (e)=>setEmail(e.target.value),
                                        required: true
                                    }, void 0, false, {
                                        fileName: "[project]/components/auth/login-form.tsx",
                                        lineNumber: 66,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/auth/login-form.tsx",
                                lineNumber: 64,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "text-sm font-medium",
                                        children: "Password"
                                    }, void 0, false, {
                                        fileName: "[project]/components/auth/login-form.tsx",
                                        lineNumber: 75,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                        type: "password",
                                        placeholder: "••••••••",
                                        value: password,
                                        onChange: (e)=>setPassword(e.target.value),
                                        required: true
                                    }, void 0, false, {
                                        fileName: "[project]/components/auth/login-form.tsx",
                                        lineNumber: 76,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/auth/login-form.tsx",
                                lineNumber: 74,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                type: "submit",
                                className: "w-full",
                                disabled: loading,
                                children: loading ? "Logging in..." : "Login"
                            }, void 0, false, {
                                fileName: "[project]/components/auth/login-form.tsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/auth/login-form.tsx",
                        lineNumber: 58,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/auth/login-form.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/auth/login-form.tsx",
            lineNumber: 52,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/auth/login-form.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ui/textarea.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Textarea",
    ()=>Textarea
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
function Textarea({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
        "data-slot": "textarea",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/textarea.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/admin/media-upload.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// // "use client"
// // import type React from "react"
// // import { useState, useEffect } from "react"
// // import { Button } from "@/components/ui/button"
// // import { Alert, AlertDescription } from "@/components/ui/alert"
// // import { Upload, X, Loader2, Edit } from "lucide-react"
// // import ImageEditor from "./image-editor"
// // const API_BASE = "https://api.clicknbit.in"
// // interface MediaUploadProps {
// //   token: string
// //   mediaType: "image" | "video"
// //   onUploadSuccess: (url: string) => void
// //   currentUrl?: string
// // }
// // export default function MediaUpload({ token, mediaType, onUploadSuccess, currentUrl }: MediaUploadProps) {
// //   const [preview, setPreview] = useState<string | null>(currentUrl || null)
// //   const [uploading, setUploading] = useState(false)
// //   const [error, setError] = useState("")
// //   const [editUrl, setEditUrl] = useState(currentUrl || "")
// //   const [showEditMode, setShowEditMode] = useState(false)
// //   const [showImageEditor, setShowImageEditor] = useState(false)
// //   const [pendingFile, setPendingFile] = useState<File | null>(null)
// //   useEffect(() => {
// //     if (currentUrl) {
// //       setPreview(currentUrl)
// //       setEditUrl(currentUrl)
// //     }
// //   }, [currentUrl])
// //   const uploadFile = async (file: File) => {
// //     setError("")
// //     setUploading(true)
// //     try {
// //       const formData = new FormData()
// //       formData.append(mediaType === "image" ? "image" : "video", file)
// //       const endpoint = mediaType === "image" ? "/api/upload/image" : "/api/upload/video"
// //       const response = await fetch(`${API_BASE}${endpoint}`, {
// //         method: "POST",
// //         headers: {
// //           Authorization: `Bearer ${token}`,
// //         },
// //         body: formData,
// //       })
// //       if (!response.ok) {
// //         const data = await response.json()
// //         throw new Error(data.message || `Failed to upload ${mediaType}`)
// //       }
// //       const data = await response.json()
// //       const uploadedUrl = data.data?.url || data.url || data.data
// //       if (uploadedUrl) {
// //         onUploadSuccess(uploadedUrl)
// //         setEditUrl(uploadedUrl)
// //         setPreview(uploadedUrl)
// //       } else {
// //         throw new Error("No URL returned from upload")
// //       }
// //     } catch (err) {
// //       setError(err instanceof Error ? err.message : `Failed to upload ${mediaType}`)
// //       setPreview(null)
// //     } finally {
// //       setUploading(false)
// //     }
// //   }
// //   const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const file = e.target.files?.[0]
// //     if (!file) return
// //     // Validate file type
// //     const isImage = mediaType === "image" && file.type.startsWith("image/")
// //     const isVideo = mediaType === "video" && file.type.startsWith("video/")
// //     if (!isImage && !isVideo) {
// //       setError(`Please select a valid ${mediaType} file`)
// //       return
// //     }
// //     if (isImage) {
// //       const reader = new FileReader()
// //       reader.onload = (event) => {
// //         setPreview(event.target?.result as string)
// //         setPendingFile(file)
// //         setShowImageEditor(true)
// //       }
// //       reader.readAsDataURL(file)
// //     } else {
// //       // For videos, upload directly
// //       const reader = new FileReader()
// //       reader.onload = (event) => {
// //         setPreview(event.target?.result as string)
// //       }
// //       reader.readAsDataURL(file)
// //       await uploadFile(file)
// //     }
// //   }
// //   const handleImageEdited = async (editedFile: File) => {
// //     setShowImageEditor(false)
// //     setPendingFile(null)
// //     await uploadFile(editedFile)
// //   }
// //   const handleEditExisting = () => {
// //     if (preview) {
// //       setShowImageEditor(true)
// //     }
// //   }
// //   const handleUrlUpdate = () => {
// //     if (editUrl.trim()) {
// //       onUploadSuccess(editUrl)
// //       setPreview(editUrl)
// //       setShowEditMode(false)
// //     }
// //   }
// //   return (
// //     <div className="space-y-3">
// //       {/* Preview Section */}
// //       {preview && (
// //         <div className="relative w-full bg-muted rounded-lg overflow-hidden">
// //           {mediaType === "image" ? (
// //             <img src={preview || "/placeholder.svg"} alt="Preview" className="w-full h-48 object-cover" />
// //           ) : (
// //             <video src={preview} className="w-full h-48 object-cover" controls />
// //           )}
// //           <button
// //             onClick={() => {
// //               setPreview(null)
// //               setEditUrl("")
// //             }}
// //             className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1 rounded"
// //           >
// //             <X className="h-4 w-4" />
// //           </button>
// //           {mediaType === "image" && !uploading && (
// //             <button
// //               type="button"
// //               onClick={handleEditExisting}
// //               className="absolute top-2 right-12 bg-blue-500 hover:bg-blue-600 text-white p-1 rounded"
// //             >
// //               <Edit className="h-4 w-4" />
// //             </button>
// //           )}
// //         </div>
// //       )}
// //       {/* Upload Section */}
// //       {!preview && (
// //         <div className="border-2 border-dashed rounded-lg p-6 text-center hover:bg-muted/50 transition">
// //           <input
// //             type="file"
// //             accept={mediaType === "image" ? "image/*" : "video/*"}
// //             onChange={handleFileSelect}
// //             disabled={uploading}
// //             className="hidden"
// //             id={`${mediaType}-upload`}
// //           />
// //           <label htmlFor={`${mediaType}-upload`} className="cursor-pointer">
// //             {uploading ? (
// //               <div className="flex flex-col items-center gap-2">
// //                 <Loader2 className="h-8 w-8 animate-spin text-primary" />
// //                 <p className="text-sm text-muted-foreground">Uploading...</p>
// //               </div>
// //             ) : (
// //               <div className="flex flex-col items-center gap-2">
// //                 <Upload className="h-8 w-8 text-muted-foreground" />
// //                 <p className="text-sm font-medium">Click to upload {mediaType}</p>
// //                 <p className="text-xs text-muted-foreground">or drag and drop</p>
// //               </div>
// //             )}
// //           </label>
// //         </div>
// //       )}
// //       {/* Edit URL Section */}
// //       {preview && (
// //         <div className="space-y-2">
// //           {!showEditMode ? (
// //             <Button type="button" variant="outline" size="sm" onClick={() => setShowEditMode(true)} className="w-full">
// //               Edit URL
// //             </Button>
// //           ) : (
// //             <div className="flex gap-2">
// //               <input
// //                 type="url"
// //                 value={editUrl}
// //                 onChange={(e) => setEditUrl(e.target.value)}
// //                 placeholder="Enter URL"
// //                 className="flex-1 px-3 py-2 border rounded-md text-sm"
// //               />
// //               <Button type="button" size="sm" onClick={handleUrlUpdate}>
// //                 Save
// //               </Button>
// //               <Button type="button" variant="outline" size="sm" onClick={() => setShowEditMode(false)}>
// //                 Cancel
// //               </Button>
// //             </div>
// //           )}
// //         </div>
// //       )}
// //       {error && (
// //         <Alert variant="destructive">
// //           <AlertDescription>{error}</AlertDescription>
// //         </Alert>
// //       )}
// //       {mediaType === "image" && preview && (
// //         <ImageEditor
// //           imageUrl={preview}
// //           isOpen={showImageEditor}
// //           onClose={() => {
// //             setShowImageEditor(false)
// //             if (pendingFile && !editUrl) {
// //               // If closing editor without saving on new upload, clear preview
// //               setPreview(null)
// //               setPendingFile(null)
// //             }
// //           }}
// //           onSave={handleImageEdited}
// //         />
// //       )}
// //     </div>
// //   )
// // }
// "use client"
// import type React from "react"
// import { useState, useEffect } from "react"
// import { Button } from "@/components/ui/button"
// import { Alert, AlertDescription } from "@/components/ui/alert"
// import { Upload, X, Loader2 } from "lucide-react"
// const API_BASE = "https://api.clicknbit.in"
// interface MediaUploadProps {
//   token: string
//   mediaType: "image" | "video"
//   onUploadSuccess: (url: string) => void
//   currentUrl?: string
// }
// export default function MediaUpload({ token, mediaType, onUploadSuccess, currentUrl }: MediaUploadProps) {
//   const [preview, setPreview] = useState<string | null>(currentUrl || null)
//   const [uploading, setUploading] = useState(false)
//   const [error, setError] = useState("")
//   useEffect(() => {
//     if (currentUrl) setPreview(currentUrl)
//   }, [currentUrl])
//   // const uploadFile = async (file: File) => {
//   //   setError("")
//   //   setUploading(true)
//   //   try {
//   //     const formData = new FormData()
//   //     formData.append(mediaType === "image" ? "image" : "video", file)
//   //     const endpoint = mediaType === "image" ? "/api/upload/image" : "/api/upload/video"
//   //     const response = await fetch(`${API_BASE}${endpoint}`, {
//   //       method: "POST",
//   //       headers: { Authorization: `Bearer ${token}` },
//   //       body: formData,
//   //     })
//   //     if (!response.ok) throw new Error(`Failed to upload ${mediaType}`)
//   //     const data = await response.json()
//   //     const uploadedUrl = data.data?.url || data.url || data.data
//   //     if (uploadedUrl) {
//   //       onUploadSuccess(uploadedUrl) // This triggers the DualCropper in NewsForm
//   //       setPreview(uploadedUrl)
//   //     }
//   //   } catch (err) {
//   //     setError(err instanceof Error ? err.message : "Upload failed")
//   //   } finally {
//   //     setUploading(false)
//   //   }
//   // }
//   const uploadFile = async (file: File) => {
//   setError("");
//   setUploading(true);
//   try {
//     const formData = new FormData();
//     const isImage = mediaType === "image";
//     formData.append(isImage ? "image" : "video", file);
//     // Assign folder based on media type
//     if (isImage) {
//       formData.append("folder", "images/original"); 
//     } else {
//       formData.append("folder", "videos/original"); // Required for video
//     }
//     const endpoint = isImage ? "/api/upload/image" : "/api/upload/video";
//     const response = await fetch(`${API_BASE}${endpoint}`, {
//       method: "POST",
//       headers: { Authorization: `Bearer ${token}` },
//       body: formData,
//     });
//     if (!response.ok) throw new Error(`Failed to upload ${mediaType}`);
//     const data = await response.json();
//     const uploadedUrl = data.data?.url || data.url || data.data;
//     if (uploadedUrl) {
//       onUploadSuccess(uploadedUrl);
//       setPreview(uploadedUrl);
//     }
//   } catch (err) {
//     setError(err instanceof Error ? err.message : "Upload failed");
//   } finally {
//     setUploading(false);
//   }
// };
//   const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     // Direct upload - no local editor
//  // Inside media-upload.tsx
// const uploadFile = async (file: File) => {
//   setError("");
//   setUploading(true);
//   try {
//     const formData = new FormData();
//     const isImage = mediaType === "image";
//     formData.append(isImage ? "image" : "video", file);
//     // Assign folder based on media type for initial upload
//     if (isImage) {
//       formData.append("folder", "images/original"); 
//     } else {
//       formData.append("folder", "videos/original"); 
//     }
//     const endpoint = isImage ? "/api/upload/image" : "/api/upload/video";
//     const response = await fetch(`${API_BASE}${endpoint}`, {
//       method: "POST",
//       headers: { Authorization: `Bearer ${token}` },
//       body: formData,
//     });
//     if (!response.ok) throw new Error(`Failed to upload ${mediaType}`);
//     const data = await response.json();
//     const uploadedUrl = data.data?.url || data.url || data.data;
//     if (uploadedUrl) {
//       // This triggers the DualCropper in NewsForm without saving to news database yet
//       onUploadSuccess(uploadedUrl); 
//       setPreview(uploadedUrl);
//     }
//   } catch (err) {
//     setError(err instanceof Error ? err.message : "Upload failed");
//   } finally {
//     setUploading(false);
//   }
// };
// };
//   return (
//     <div className="space-y-3">
//       {preview && (
//         <div className="relative w-full bg-muted rounded-lg overflow-hidden border">
//           {mediaType === "image" ? (
//             <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
//           ) : (
//             <video src={preview} className="w-full h-48 object-cover" controls />
//           )}
//           <button
//             type="button"
//             onClick={() => setPreview(null)}
//             className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded shadow-md"
//           >
//             <X className="h-4 w-4" />
//           </button>
//         </div>
//       )}
//       {!preview && (
//         <div className="border-2 border-dashed rounded-lg p-6 text-center hover:bg-muted/50 transition">
//           <input
//             type="file"
//             accept={mediaType === "image" ? "image/*" : "video/*"}
//             onChange={handleFileSelect}
//             disabled={uploading}
//             className="hidden"
//             id={`${mediaType}-upload`}
//           />
//           <label htmlFor={`${mediaType}-upload`} className="cursor-pointer">
//             {uploading ? (
//               <div className="flex flex-col items-center gap-2">
//                 <Loader2 className="h-8 w-8 animate-spin text-primary" />
//                 <p className="text-sm">Uploading...</p>
//               </div>
//             ) : (
//               <div className="flex flex-col items-center gap-2">
//                 <Upload className="h-8 w-8 text-muted-foreground" />
//                 <p className="text-sm font-medium">Click to upload {mediaType}</p>
//               </div>
//             )}
//           </label>
//         </div>
//       )}
//       {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
//     </div>
//   )
// }
__turbopack_context__.s([
    "default",
    ()=>MediaUpload
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/alert.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/upload.js [app-ssr] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-ssr] (ecmascript) <export default as Loader2>");
"use client";
;
;
;
;
// const API_BASE = "https://api.clicknbit.in"
const API_BASE = "";
function MediaUpload({ token, mediaType, onUploadSuccess, currentUrl }) {
    const [preview, setPreview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(currentUrl || null);
    const [uploading, setUploading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (currentUrl) setPreview(currentUrl);
    }, [
        currentUrl
    ]);
    const uploadFile = async (file)=>{
        setError("");
        setUploading(true);
        try {
            const formData = new FormData();
            const isImage = mediaType === "image";
            formData.append(isImage ? "image" : "video", file);
            if (isImage) {
                formData.append("folder", "images/original");
            } else {
                formData.append("folder", "videos/original");
            }
            const endpoint = isImage ? "/api/upload/image" : "/api/upload/video";
            const response = await fetch(`${API_BASE}${endpoint}`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            });
            if (!response.ok) throw new Error(`Failed to upload ${mediaType}`);
            const data = await response.json();
            const uploadedUrl = data.data?.url || data.url || data.data;
            if (uploadedUrl) {
                console.log("uploadedUrl", uploadedUrl);
                // Triggers the DualCropper in NewsForm without saving to news database yet
                onUploadSuccess(uploadedUrl, file);
                setPreview(uploadedUrl);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Upload failed");
        } finally{
            setUploading(false);
        }
    };
    const handleFileSelect = async (e)=>{
        const file = e.target.files?.[0];
        if (!file) return;
        await uploadFile(file);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-3",
        children: [
            preview && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full bg-muted rounded-lg overflow-hidden border",
                children: [
                    mediaType === "image" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: preview,
                        alt: "Preview",
                        className: "w-full h-48 object-cover"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/media-upload.tsx",
                        lineNumber: 541,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                        src: preview,
                        className: "w-full h-48 object-cover",
                        controls: true
                    }, void 0, false, {
                        fileName: "[project]/components/admin/media-upload.tsx",
                        lineNumber: 543,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setPreview(null),
                        className: "absolute top-2 right-2 bg-red-500 text-white p-1 rounded shadow-md",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/components/admin/media-upload.tsx",
                            lineNumber: 550,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/admin/media-upload.tsx",
                        lineNumber: 545,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/media-upload.tsx",
                lineNumber: 539,
                columnNumber: 9
            }, this),
            !preview && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-2 border-dashed rounded-lg p-6 text-center hover:bg-muted/50 transition",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "file",
                        accept: mediaType === "image" ? "image/*" : "video/*",
                        onChange: handleFileSelect,
                        disabled: uploading,
                        className: "hidden",
                        id: `${mediaType}-upload`
                    }, void 0, false, {
                        fileName: "[project]/components/admin/media-upload.tsx",
                        lineNumber: 557,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: `${mediaType}-upload`,
                        className: "cursor-pointer",
                        children: uploading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                    className: "h-8 w-8 animate-spin text-primary"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/media-upload.tsx",
                                    lineNumber: 568,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm",
                                    children: "Uploading..."
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/media-upload.tsx",
                                    lineNumber: 569,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/media-upload.tsx",
                            lineNumber: 567,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                    className: "h-8 w-8 text-muted-foreground"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/media-upload.tsx",
                                    lineNumber: 573,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-medium",
                                    children: [
                                        "Click to upload ",
                                        mediaType
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/media-upload.tsx",
                                    lineNumber: 574,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/media-upload.tsx",
                            lineNumber: 572,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/admin/media-upload.tsx",
                        lineNumber: 565,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/media-upload.tsx",
                lineNumber: 556,
                columnNumber: 9
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                variant: "destructive",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                    children: error
                }, void 0, false, {
                    fileName: "[project]/components/admin/media-upload.tsx",
                    lineNumber: 581,
                    columnNumber: 46
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/media-upload.tsx",
                lineNumber: 581,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/media-upload.tsx",
        lineNumber: 537,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ui/dialog.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Dialog",
    ()=>Dialog,
    "DialogClose",
    ()=>DialogClose,
    "DialogContent",
    ()=>DialogContent,
    "DialogDescription",
    ()=>DialogDescription,
    "DialogFooter",
    ()=>DialogFooter,
    "DialogHeader",
    ()=>DialogHeader,
    "DialogOverlay",
    ()=>DialogOverlay,
    "DialogPortal",
    ()=>DialogPortal,
    "DialogTitle",
    ()=>DialogTitle,
    "DialogTrigger",
    ()=>DialogTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dialog$40$1$2e$1$2e$15_$40$types$2b$react$2d$dom$40$18$2e$0$2e$0_$40$types$2b$react$40$18$2e$0$2e$0_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@radix-ui+react-dialog@1.1.15_@types+react-dom@18.0.0_@types+react@18.0.0_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as XIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function Dialog({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dialog$40$1$2e$1$2e$15_$40$types$2b$react$2d$dom$40$18$2e$0$2e$0_$40$types$2b$react$40$18$2e$0$2e$0_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "dialog",
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
function DialogTrigger({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dialog$40$1$2e$1$2e$15_$40$types$2b$react$2d$dom$40$18$2e$0$2e$0_$40$types$2b$react$40$18$2e$0$2e$0_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Trigger"], {
        "data-slot": "dialog-trigger",
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 18,
        columnNumber: 10
    }, this);
}
function DialogPortal({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dialog$40$1$2e$1$2e$15_$40$types$2b$react$2d$dom$40$18$2e$0$2e$0_$40$types$2b$react$40$18$2e$0$2e$0_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Portal"], {
        "data-slot": "dialog-portal",
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 24,
        columnNumber: 10
    }, this);
}
function DialogClose({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dialog$40$1$2e$1$2e$15_$40$types$2b$react$2d$dom$40$18$2e$0$2e$0_$40$types$2b$react$40$18$2e$0$2e$0_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Close"], {
        "data-slot": "dialog-close",
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 30,
        columnNumber: 10
    }, this);
}
function DialogOverlay({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dialog$40$1$2e$1$2e$15_$40$types$2b$react$2d$dom$40$18$2e$0$2e$0_$40$types$2b$react$40$18$2e$0$2e$0_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Overlay"], {
        "data-slot": "dialog-overlay",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
function DialogContent({ className, children, showCloseButton = true, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DialogPortal, {
        "data-slot": "dialog-portal",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DialogOverlay, {}, void 0, false, {
                fileName: "[project]/components/ui/dialog.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dialog$40$1$2e$1$2e$15_$40$types$2b$react$2d$dom$40$18$2e$0$2e$0_$40$types$2b$react$40$18$2e$0$2e$0_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Content"], {
                "data-slot": "dialog-content",
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg', className),
                ...props,
                children: [
                    children,
                    showCloseButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dialog$40$1$2e$1$2e$15_$40$types$2b$react$2d$dom$40$18$2e$0$2e$0_$40$types$2b$react$40$18$2e$0$2e$0_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Close"], {
                        "data-slot": "dialog-close",
                        className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XIcon$3e$__["XIcon"], {}, void 0, false, {
                                fileName: "[project]/components/ui/dialog.tsx",
                                lineNumber: 74,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only",
                                children: "Close"
                            }, void 0, false, {
                                fileName: "[project]/components/ui/dialog.tsx",
                                lineNumber: 75,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ui/dialog.tsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui/dialog.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
function DialogHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "dialog-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex flex-col gap-2 text-center sm:text-left', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 85,
        columnNumber: 5
    }, this);
}
function DialogFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "dialog-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 95,
        columnNumber: 5
    }, this);
}
function DialogTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dialog$40$1$2e$1$2e$15_$40$types$2b$react$2d$dom$40$18$2e$0$2e$0_$40$types$2b$react$40$18$2e$0$2e$0_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Title"], {
        "data-slot": "dialog-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-lg leading-none font-semibold', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 111,
        columnNumber: 5
    }, this);
}
function DialogDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dialog$40$1$2e$1$2e$15_$40$types$2b$react$2d$dom$40$18$2e$0$2e$0_$40$types$2b$react$40$18$2e$0$2e$0_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Description"], {
        "data-slot": "dialog-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground text-sm', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/dialog.tsx",
        lineNumber: 124,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/admin/content-preview-modal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ContentPreviewModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/dialog.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/heart.js [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-ssr] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/share-2.js [app-ssr] (ecmascript) <export default as Share2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/image.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function ContentPreviewModal({ open, onClose, data }) {
    // Dummy data for social metrics (as defined in original code, for visual preview)
    const dummyLikes = 2300;
    const dummyComments = 150;
    const dummyShares = 520;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Dialog"], {
        open: open,
        onOpenChange: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "max-w-md p-0",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogHeader"], {
                    className: "px-6 pt-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DialogTitle"], {
                        children: [
                            "Preview - ",
                            data.type === "news" ? "News" : "Advertisement"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/admin/content-preview-modal.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-6 pb-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                        className: "overflow-hidden bg-card",
                        children: data.type === "news" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(NewsPreview, {
                            data: data,
                            likes: dummyLikes,
                            comments: dummyComments,
                            shares: dummyShares
                        }, void 0, false, {
                            fileName: "[project]/components/admin/content-preview-modal.tsx",
                            lineNumber: 62,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AdPreview, {
                            data: data,
                            likes: dummyLikes,
                            comments: dummyComments,
                            shares: dummyShares
                        }, void 0, false, {
                            fileName: "[project]/components/admin/content-preview-modal.tsx",
                            lineNumber: 69,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 60,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/admin/content-preview-modal.tsx",
                    lineNumber: 59,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/admin/content-preview-modal.tsx",
            lineNumber: 52,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/admin/content-preview-modal.tsx",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
// ---------------- AMBIENT MODE MEDIA WRAPPER ----------------
/**
 * Wrapper for media content (image/video) with an ambient blurred background 
 * and a dark gradient overlay for text readability.
 */ function MediaWrapper({ url, type, badge }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full h-[60vh] max-h-[70vh] bg-black overflow-hidden rounded-xl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                src: url,
                alt: "ambient",
                fill: true,
                unoptimized: true,
                className: "object-cover blur-2xl opacity-60 scale-110"
            }, void 0, false, {
                fileName: "[project]/components/admin/content-preview-modal.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 flex items-center justify-center z-10",
                children: [
                    type === "image" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        src: url,
                        alt: "preview",
                        fill: true,
                        unoptimized: true,
                        // object-contain is key to showing the image with its original W/H ratio
                        className: "object-contain"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 114,
                        columnNumber: 11
                    }, this),
                    type === "video" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                        src: url,
                        autoPlay: true,
                        loop: true,
                        muted: true,
                        controls: true,
                        playsInline: true,
                        className: "w-full h-full object-contain"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 125,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/content-preview-modal.tsx",
                lineNumber: 112,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black via-black/60 to-transparent z-20"
            }, void 0, false, {
                fileName: "[project]/components/admin/content-preview-modal.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-4 left-4 right-4 z-30",
                children: badge
            }, void 0, false, {
                fileName: "[project]/components/admin/content-preview-modal.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/content-preview-modal.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, this);
}
// ---------------- NEWS PREVIEW ----------------
function NewsPreview({ data, likes, comments, shares }) {
    const isVideo = data.content_url?.match(/\.(mp4|webm|ogg|mov)$/i);
    const mediaType = isVideo ? "video" : "image";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col bg-black",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MediaWrapper, {
                url: data.content_url,
                type: mediaType,
                badge: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-between items-center px-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: [
                                data.is_breaking && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold",
                                    children: "BREAKING"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/content-preview-modal.tsx",
                                    lineNumber: 175,
                                    columnNumber: 17
                                }, void 0),
                                data.is_featured && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold",
                                    children: "FEATURED"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/content-preview-modal.tsx",
                                    lineNumber: 180,
                                    columnNumber: 17
                                }, void 0)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/content-preview-modal.tsx",
                            lineNumber: 173,
                            columnNumber: 13
                        }, void 0),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "bg-black/70 px-3 py-1 rounded-full text-xs text-white",
                            children: Array.isArray(data.category) ? data.category.join(", ") : data.category
                        }, void 0, false, {
                            fileName: "[project]/components/admin/content-preview-modal.tsx",
                            lineNumber: 187,
                            columnNumber: 13
                        }, void 0)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/content-preview-modal.tsx",
                    lineNumber: 171,
                    columnNumber: 11
                }, void 0)
            }, void 0, false, {
                fileName: "[project]/components/admin/content-preview-modal.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-6 -mt-10 relative z-30 space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xl font-bold text-white",
                        children: data.title
                    }, void 0, false, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 196,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-gray-300",
                        children: data.short_description
                    }, void 0, false, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 197,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Actions, {
                        likes: likes,
                        comments: comments,
                        shares: shares
                    }, void 0, false, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/content-preview-modal.tsx",
                lineNumber: 195,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/content-preview-modal.tsx",
        lineNumber: 165,
        columnNumber: 5
    }, this);
}
// ---------------- AD PREVIEW ----------------
function AdPreview({ data, likes, comments, shares }) {
    const isVideo = data.content_url?.match(/\.(mp4|webm|ogg|mov)$/i);
    const mediaType = isVideo ? "video" : "image";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col bg-black",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MediaWrapper, {
                url: data.content_url,
                type: mediaType,
                badge: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold",
                    children: "SPONSORED"
                }, void 0, false, {
                    fileName: "[project]/components/admin/content-preview-modal.tsx",
                    lineNumber: 228,
                    columnNumber: 11
                }, void 0)
            }, void 0, false, {
                fileName: "[project]/components/admin/content-preview-modal.tsx",
                lineNumber: 224,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-6 -mt-10 relative z-30 space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xl font-bold text-white",
                        children: data.title
                    }, void 0, false, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 235,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-gray-300",
                        children: data.description
                    }, void 0, false, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 236,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Actions, {
                        likes: likes,
                        comments: comments,
                        shares: shares
                    }, void 0, false, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 238,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/content-preview-modal.tsx",
                lineNumber: 234,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/content-preview-modal.tsx",
        lineNumber: 222,
        columnNumber: 5
    }, this);
}
// ---------------- ACTION BUTTONS ----------------
function Actions({ likes, comments, shares }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex gap-4 items-center mt-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                variant: "ghost",
                size: "sm",
                className: "gap-2 text-white hover:text-red-500",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                        className: "w-5 h-5"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 250,
                        columnNumber: 9
                    }, this),
                    (likes / 1000).toFixed(1),
                    "K"
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/content-preview-modal.tsx",
                lineNumber: 249,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                variant: "ghost",
                size: "sm",
                className: "gap-2 text-white hover:text-blue-500",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                        className: "w-5 h-5"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 256,
                        columnNumber: 9
                    }, this),
                    comments
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/content-preview-modal.tsx",
                lineNumber: 255,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                variant: "ghost",
                size: "sm",
                className: "gap-2 text-white hover:text-green-500",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__["Share2"], {
                        className: "w-5 h-5"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/content-preview-modal.tsx",
                        lineNumber: 261,
                        columnNumber: 9
                    }, this),
                    shares
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/content-preview-modal.tsx",
                lineNumber: 260,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/content-preview-modal.tsx",
        lineNumber: 248,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/admin/cropUtils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// cropUtils.ts
__turbopack_context__.s([
    "getCroppedImage",
    ()=>getCroppedImage
]);
async function getCroppedImage(imageSrc, cropPixels, options = {}) {
    const { maxWidth = null, maxHeight = null, quality = 0.95, output = "image/jpeg" } = options;
    const image = await new Promise((resolve, reject)=>{
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = imageSrc;
        img.onload = ()=>resolve(img);
        img.onerror = (e)=>reject(e);
    });
    const canvas = document.createElement("canvas");
    canvas.width = cropPixels.width;
    canvas.height = cropPixels.height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, cropPixels.x, cropPixels.y, cropPixels.width, cropPixels.height, 0, 0, cropPixels.width, cropPixels.height);
    let finalCanvas = canvas;
    if (maxWidth || maxHeight) {
        const scale = Math.min(maxWidth ? maxWidth / canvas.width : 1, maxHeight ? maxHeight / canvas.height : 1);
        const w = Math.round(canvas.width * scale);
        const h = Math.round(canvas.height * scale);
        const resized = document.createElement("canvas");
        resized.width = w;
        resized.height = h;
        resized.getContext("2d").drawImage(canvas, 0, 0, canvas.width, canvas.height, 0, 0, w, h);
        finalCanvas = resized;
    }
    return new Promise((resolve)=>{
        finalCanvas.toBlob((blob)=>{
            if (!blob) return;
            resolve({
                blob,
                url: URL.createObjectURL(blob),
                file: new File([
                    blob
                ], `image_${Date.now()}.jpg`, {
                    type: output
                })
            });
        }, output, quality);
    });
}
}),
"[project]/components/admin/DualCropper.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "use client"
// import React, { useState } from "react";
// import Cropper from "react-easy-crop";
// import { getCroppedImage } from "./cropUtils";
// interface DualCropperProps {
//   open: boolean
//   image: string
//   onClose: () => void
//   onDone: (results: { 
//     vertical: { url: string, file: File, pixelCrop: CropArea }, 
//     horizontal: { url: string, file: File, pixelCrop: CropArea } 
//   }) => void
// }
// interface CropArea {
//   x: number
//   y: number
//   width: number
//   height: number
// }
// interface CroppedResult {
//   blob: Blob
//   url: string
//   file: File
// }
// export default function DualCropper({ open, image, onClose, onDone }: DualCropperProps) {
//   if (!open || !image) return null;
//   const [cropV, setCropV] = useState({ x: 0, y: 0 });
//   const [zoomV, setZoomV] = useState(1);
//   const [pixV, setPixV] = useState<CropArea | null>(null);
//   const [cropS, setCropS] = useState({ x: 0, y: 0 });
//   const [zoomS, setZoomS] = useState(1);
//   const [pixS, setPixS] = useState<CropArea | null>(null);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const handleSave = async () => {
//     if (!pixV || !pixS) {
//       alert("Please adjust both crop areas before saving");
//       return;
//     }
//     setIsProcessing(true);
//     setError(null);
//     try {
//       console.log("Starting crop process...");
//       // 1. Get cropped results
//       const verticalResult = await getCroppedImage(image, pixV, { 
//         maxWidth: 1080, 
//         maxHeight: 1920, 
//         quality: 0.8 
//       }) as CroppedResult;
//       console.log("Vertical crop completed:", verticalResult);
//       const horizontalResult = await getCroppedImage(image, pixS, { 
//         maxWidth: 1920, 
//         maxHeight: 1080, 
//         quality: 0.8 
//       }) as CroppedResult;
//       console.log("Horizontal crop completed:", horizontalResult);
//       // 2. Pass back URLs, Files, AND the PixelCrop data for compression logic
//       onDone({ 
//         vertical: { 
//           url: verticalResult.url, 
//           file: verticalResult.file,
//           pixelCrop: pixV // Essential for generating 10x10 compressed version
//         },
//         horizontal: { 
//           url: horizontalResult.url, 
//           file: horizontalResult.file,
//           pixelCrop: pixS
//         }
//       });
//       onClose();
//     } catch (error) {
//       console.error("Error cropping images:", error);
//       // Log the specific error
//       if (error instanceof Error) {
//         console.error("Error message:", error.message);
//         console.error("Error stack:", error.stack);
//         setError(`Crop failed: ${error.message}`);
//       } else {
//         setError("Failed to crop images. Please try again.");
//       }
//       alert("Failed to crop images. Please check the console for details and try again.");
//     } finally {
//       setIsProcessing(false);
//     }
//   };
//   return (
//     <div style={st.overlay as React.CSSProperties} onClick={onClose}>
//       <div style={st.modal as React.CSSProperties} onClick={e => e.stopPropagation()}>
//         <div style={st.header as React.CSSProperties}>
//           <h2 style={st.title as React.CSSProperties}>Crop Thumbnails</h2>
//           <p style={st.subtitle as React.CSSProperties}>
//             Adjust both crop areas for vertical (9:16) and horizontal (16:9) thumbnails
//           </p>
//         </div>
//         {error && (
//           <div style={st.error as React.CSSProperties}>
//             ⚠️ {error}
//           </div>
//         )}
//         <div style={st.boxWrap as React.CSSProperties}>
//           <div style={st.cropBox as React.CSSProperties}>
//             <Cropper 
//               image={image} 
//               crop={cropV} 
//               zoom={zoomV} 
//               aspect={9 / 16} 
//               onCropChange={setCropV} 
//               onZoomChange={setZoomV} 
//               onCropComplete={(_: any, p: CropArea) => setPixV(p)} 
//               restrictPosition={false}
//               style={{
//                 containerStyle: { 
//                   width: '100%', 
//                   height: '100%', 
//                   backgroundColor: '#000', 
//                   borderRadius: '8px' 
//                 } as React.CSSProperties,
//                 cropAreaStyle: { 
//                   border: '2px solid #3b82f6', 
//                   boxShadow: '0 0 0 9999em rgba(0, 0, 0, 0.5)' 
//                 } as React.CSSProperties
//               }}
//             />
//             <span style={st.label as React.CSSProperties}>
//               9:16 Vertical
//               {pixV && <span style={st.dimensions as React.CSSProperties}>
//                 {Math.round(pixV.width)}×{Math.round(pixV.height)}
//               </span>}
//             </span>
//           </div>
//           <div style={st.cropBox as React.CSSProperties}>
//             <Cropper 
//               image={image} 
//               crop={cropS} 
//               zoom={zoomS} 
//               aspect={16 / 9}
//               onCropChange={setCropS} 
//               onZoomChange={setZoomS} 
//               onCropComplete={(_: any, p: CropArea) => setPixS(p)}
//               style={{
//                 containerStyle: { 
//                   width: '100%', 
//                   height: '100%', 
//                   backgroundColor: '#000', 
//                   borderRadius: '8px' 
//                 } as React.CSSProperties,
//                 cropAreaStyle: { 
//                   border: '2px solid #10b981', 
//                   boxShadow: '0 0 0 9999em rgba(0, 0, 0, 0.5)' 
//                 } as React.CSSProperties
//               }}
//             />
//             <span style={{
//               ...st.label as React.CSSProperties, 
//               background: 'rgba(16, 185, 129, 0.7)'
//             }}>
//               16:9 Horizontal
//               {pixS && <span style={st.dimensions as React.CSSProperties}>
//                 {Math.round(pixS.width)}×{Math.round(pixS.height)}
//               </span>}
//             </span>
//           </div>
//         </div>
//         <div style={st.controls as React.CSSProperties}>
//           <div style={st.controlGroup as React.CSSProperties}>
//             <div style={st.controlLabel as React.CSSProperties}>
//               <span style={{color: '#3b82f6'}}>●</span> Vertical Zoom: {zoomV.toFixed(1)}
//             </div>
//             <input 
//               type="range" 
//               min="1" 
//               max="3" 
//               step="0.1" 
//               value={zoomV} 
//               onChange={(e) => setZoomV(parseFloat(e.target.value))} 
//               style={st.slider as React.CSSProperties}
//             />
//           </div>
//           <div style={st.controlGroup as React.CSSProperties}>
//             <div style={st.controlLabel as React.CSSProperties}>
//               <span style={{color: '#10b981'}}>●</span> Horizontal Zoom: {zoomS.toFixed(1)}
//             </div>
//             <input 
//               type="range" 
//               min="1" 
//               max="3" 
//               step="0.1" 
//               value={zoomS} 
//               onChange={(e) => setZoomS(parseFloat(e.target.value))} 
//               style={st.slider as React.CSSProperties}
//             />
//           </div>
//         </div>
//         <div style={st.btnRow as React.CSSProperties}>
//           <button type="button" 
//             style={{
//               ...st.save as React.CSSProperties,
//               opacity: isProcessing || !pixV || !pixS ? 0.6 : 1,
//               cursor: isProcessing || !pixV || !pixS ? 'not-allowed' : 'pointer'
//             }} 
//             onClick={handleSave} 
//             disabled={isProcessing || !pixV || !pixS}
//           >
//             {isProcessing ? (
//               <>
//                 <div style={st.spinner as React.CSSProperties}></div>
//                 Processing...
//               </>
//             ) : 'Save & Upload Both'}
//           </button>
//           <button type="button" 
//             style={{
//               ...st.cancel as React.CSSProperties,
//               opacity: isProcessing ? 0.6 : 1,
//               cursor: isProcessing ? 'not-allowed' : 'pointer'
//             }} 
//             onClick={onClose} 
//             disabled={isProcessing}
//           >
//             Cancel
//           </button>
//         </div>
//         <style>{`
//           @keyframes spin {
//             0% { transform: rotate(0deg); }
//             100% { transform: rotate(360deg); }
//           }
//         `}</style>
//       </div>
//     </div>
//   );
// }
// const st = {
//   overlay: { 
//     position: "fixed" as const, 
//     inset: 0, 
//     background: "rgba(0,0,0,0.85)", 
//     display: "flex", 
//     alignItems: "center", 
//     justifyContent: "center", 
//     zIndex: 9999, 
//     padding: "20px", 
//     backdropFilter: "blur(4px)" 
//   },
//   modal: { 
//     background: "#fff", 
//     padding: "32px", 
//     borderRadius: "16px", 
//     width: "95%", 
//     maxWidth: "1100px",
//     maxHeight: "90vh",
//     overflowY: "auto" as const,
//     boxShadow: "0 20px 60px rgba(0,0,0,0.4)" 
//   },
//   header: { 
//     marginBottom: "24px", 
//     textAlign: "center" as const 
//   },
//   title: { 
//     margin: 0, 
//     fontSize: "1.75rem", 
//     fontWeight: 700,
//     color: "#1f2937", 
//     marginBottom: "8px" 
//   },
//   subtitle: { 
//     color: "#6b7280", 
//     fontSize: "0.95rem", 
//     margin: 0, 
//     lineHeight: 1.5 
//   },
//   error: {
//     backgroundColor: "#fef2f2",
//     border: "1px solid #fecaca",
//     color: "#dc2626",
//     padding: "12px 16px",
//     borderRadius: "8px",
//     marginBottom: "16px",
//     fontSize: "0.9rem",
//     display: "flex",
//     alignItems: "center",
//     gap: "8px"
//   },
//   boxWrap: { 
//     display: "flex", 
//     gap: "32px", 
//     height: "420px",
//     marginBottom: "24px" 
//   },
//   cropBox: { 
//     flex: 1, 
//     position: "relative" as const, 
//     borderRadius: "12px", 
//     overflow: "hidden" as const, 
//     background: "#000",
//     border: "3px solid #f3f4f6" 
//   },
//   label: { 
//     position: "absolute" as const, 
//     bottom: "16px", 
//     left: "50%", 
//     transform: "translateX(-50%)", 
//     color: "#fff", 
//     background: "rgba(59, 130, 246, 0.7)", 
//     padding: "8px 16px", 
//     borderRadius: "8px", 
//     fontSize: "14px",
//     fontWeight: 600,
//     display: "flex",
//     alignItems: "center",
//     gap: "8px",
//     whiteSpace: "nowrap" as const
//   },
//   dimensions: { 
//     fontSize: "12px", 
//     opacity: 0.9 
//   },
//   controls: { 
//     display: "flex", 
//     gap: "32px", 
//     marginBottom: "24px" 
//   },
//   controlGroup: { 
//     flex: 1 
//   },
//   controlLabel: { 
//     marginBottom: "12px", 
//     fontSize: "0.95rem", 
//     fontWeight: 600, 
//     color: "#374151",
//     display: "flex",
//     alignItems: "center",
//     gap: "8px"
//   },
//   slider: { 
//     width: "100%", 
//     cursor: "pointer",
//     height: "6px",
//     borderRadius: "3px",
//     backgroundColor: "#e5e7eb",
//     appearance: "none" as const,
//     outline: "none"
//   },
//   btnRow: { 
//     display: "flex", 
//     justifyContent: "center", 
//     gap: "16px" 
//   },
//   save: { 
//     background: "#3b82f6", 
//     color: "#fff", 
//     padding: "14px 32px", 
//     borderRadius: "10px", 
//     border: "none", 
//     cursor: "pointer",
//     fontSize: "1rem",
//     fontWeight: 600,
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     gap: "8px",
//     minWidth: "200px"
//   },
//   cancel: { 
//     background: "#6b7280", 
//     color: "#fff", 
//     padding: "14px 32px", 
//     borderRadius: "10px", 
//     border: "none", 
//     cursor: "pointer",
//     fontSize: "1rem",
//     fontWeight: 600,
//     minWidth: "120px"
//   },
//   spinner: {
//     width: "16px",
//     height: "16px",
//     border: "2px solid rgba(255, 255, 255, 0.3)",
//     borderTopColor: "#fff",
//     borderRadius: "50%",
//     animation: "spin 1s linear infinite"
//   }
// };
__turbopack_context__.s([
    "default",
    ()=>DualCropper
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$easy$2d$crop$40$5$2e$5$2e$6_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$react$2d$easy$2d$crop$2f$index$2e$module$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/react-easy-crop@5.5.6_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-easy-crop/index.module.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$cropUtils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/cropUtils.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function DualCropper({ open, image, onClose, onDone }) {
    if (!open || !image) return null;
    const [cropV, setCropV] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [zoomV, setZoomV] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [pixV, setPixV] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [cropS, setCropS] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [zoomS, setZoomS] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [pixS, setPixS] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isProcessing, setIsProcessing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const handleSave = async ()=>{
        if (!pixV || !pixS) {
            alert("Please adjust both crop areas before saving");
            return;
        }
        setIsProcessing(true);
        setError(null);
        try {
            console.log("Starting crop process...");
            // 1. Get cropped results
            const verticalResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$cropUtils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getCroppedImage"])(image, pixV, {
                maxWidth: 1080,
                maxHeight: 1920,
                quality: 0.8
            });
            console.log("Vertical crop completed:", verticalResult);
            const horizontalResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$cropUtils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getCroppedImage"])(image, pixS, {
                maxWidth: 1920,
                maxHeight: 1080,
                quality: 0.8
            });
            console.log("Horizontal crop completed:", horizontalResult);
            // 2. Pass back URLs, Files, AND the PixelCrop data for compression logic
            onDone({
                vertical: {
                    url: verticalResult.url,
                    file: verticalResult.file,
                    pixelCrop: pixV // Essential for generating 10x10 compressed version
                },
                horizontal: {
                    url: horizontalResult.url,
                    file: horizontalResult.file,
                    pixelCrop: pixS
                }
            });
            onClose();
        } catch (error) {
            console.error("Error cropping images:", error);
            // Log the specific error
            if (error instanceof Error) {
                console.error("Error message:", error.message);
                console.error("Error stack:", error.stack);
                setError(`Crop failed: ${error.message}`);
            } else {
                setError("Failed to crop images. Please try again.");
            }
            alert("Failed to crop images. Please check the console for details and try again.");
        } finally{
            setIsProcessing(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: st.overlay,
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: st.modal,
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: st.header,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            style: st.title,
                            children: "Crop Thumbnails"
                        }, void 0, false, {
                            fileName: "[project]/components/admin/DualCropper.tsx",
                            lineNumber: 519,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: st.subtitle,
                            children: "Adjust both crop areas for vertical (9:16) and horizontal (5:4) thumbnails"
                        }, void 0, false, {
                            fileName: "[project]/components/admin/DualCropper.tsx",
                            lineNumber: 520,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/DualCropper.tsx",
                    lineNumber: 518,
                    columnNumber: 9
                }, this),
                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: st.error,
                    children: [
                        "⚠️ ",
                        error
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/DualCropper.tsx",
                    lineNumber: 526,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: st.boxWrap,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: st.cropBox,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$easy$2d$crop$40$5$2e$5$2e$6_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$react$2d$easy$2d$crop$2f$index$2e$module$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    image: image,
                                    crop: cropV,
                                    zoom: zoomV,
                                    aspect: 9 / 16,
                                    onCropChange: setCropV,
                                    onZoomChange: setZoomV,
                                    onCropComplete: (_, p)=>setPixV(p),
                                    restrictPosition: false,
                                    style: {
                                        containerStyle: {
                                            width: '100%',
                                            height: '100%',
                                            backgroundColor: '#000',
                                            borderRadius: '8px'
                                        },
                                        cropAreaStyle: {
                                            border: '2px solid #3b82f6',
                                            boxShadow: '0 0 0 9999em rgba(0, 0, 0, 0.5)'
                                        }
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/DualCropper.tsx",
                                    lineNumber: 533,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: st.label,
                                    children: [
                                        "9:16 Vertical",
                                        pixV && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: st.dimensions,
                                            children: [
                                                Math.round(pixV.width),
                                                "×",
                                                Math.round(pixV.height)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/DualCropper.tsx",
                                            lineNumber: 557,
                                            columnNumber: 24
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/DualCropper.tsx",
                                    lineNumber: 555,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/DualCropper.tsx",
                            lineNumber: 532,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: st.cropBox,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$react$2d$easy$2d$crop$40$5$2e$5$2e$6_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$react$2d$easy$2d$crop$2f$index$2e$module$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    image: image,
                                    crop: cropS,
                                    zoom: zoomS,
                                    aspect: 5 / 4,
                                    onCropChange: setCropS,
                                    onZoomChange: setZoomS,
                                    onCropComplete: (_, p)=>setPixS(p),
                                    style: {
                                        containerStyle: {
                                            width: '100%',
                                            height: '100%',
                                            backgroundColor: '#000',
                                            borderRadius: '8px'
                                        },
                                        cropAreaStyle: {
                                            border: '2px solid #10b981',
                                            boxShadow: '0 0 0 9999em rgba(0, 0, 0, 0.5)'
                                        }
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/DualCropper.tsx",
                                    lineNumber: 564,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        ...st.label,
                                        background: 'rgba(16, 185, 129, 0.7)'
                                    },
                                    children: [
                                        "5:4 Horizontal",
                                        pixS && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: st.dimensions,
                                            children: [
                                                Math.round(pixS.width),
                                                "×",
                                                Math.round(pixS.height)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/DualCropper.tsx",
                                            lineNumber: 590,
                                            columnNumber: 24
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/DualCropper.tsx",
                                    lineNumber: 585,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/DualCropper.tsx",
                            lineNumber: 563,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/DualCropper.tsx",
                    lineNumber: 531,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: st.controls,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: st.controlGroup,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: st.controlLabel,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                color: '#3b82f6'
                                            },
                                            children: "●"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/DualCropper.tsx",
                                            lineNumber: 600,
                                            columnNumber: 15
                                        }, this),
                                        " Vertical Zoom: ",
                                        zoomV.toFixed(1)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/DualCropper.tsx",
                                    lineNumber: 599,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "range",
                                    min: "1",
                                    max: "3",
                                    step: "0.1",
                                    value: zoomV,
                                    onChange: (e)=>setZoomV(parseFloat(e.target.value)),
                                    style: st.slider
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/DualCropper.tsx",
                                    lineNumber: 602,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/DualCropper.tsx",
                            lineNumber: 598,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: st.controlGroup,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: st.controlLabel,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                color: '#10b981'
                                            },
                                            children: "●"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/DualCropper.tsx",
                                            lineNumber: 614,
                                            columnNumber: 15
                                        }, this),
                                        " Horizontal Zoom: ",
                                        zoomS.toFixed(1)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/DualCropper.tsx",
                                    lineNumber: 613,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "range",
                                    min: "1",
                                    max: "3",
                                    step: "0.1",
                                    value: zoomS,
                                    onChange: (e)=>setZoomS(parseFloat(e.target.value)),
                                    style: st.slider
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/DualCropper.tsx",
                                    lineNumber: 616,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/DualCropper.tsx",
                            lineNumber: 612,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/DualCropper.tsx",
                    lineNumber: 597,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: st.btnRow,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            style: {
                                ...st.save,
                                opacity: isProcessing || !pixV || !pixS ? 0.6 : 1,
                                cursor: isProcessing || !pixV || !pixS ? 'not-allowed' : 'pointer'
                            },
                            onClick: handleSave,
                            disabled: isProcessing || !pixV || !pixS,
                            children: isProcessing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: st.spinner
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/DualCropper.tsx",
                                        lineNumber: 640,
                                        columnNumber: 17
                                    }, this),
                                    "Processing..."
                                ]
                            }, void 0, true) : 'Save & Upload Both'
                        }, void 0, false, {
                            fileName: "[project]/components/admin/DualCropper.tsx",
                            lineNumber: 629,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            style: {
                                ...st.cancel,
                                opacity: isProcessing ? 0.6 : 1,
                                cursor: isProcessing ? 'not-allowed' : 'pointer'
                            },
                            onClick: onClose,
                            disabled: isProcessing,
                            children: "Cancel"
                        }, void 0, false, {
                            fileName: "[project]/components/admin/DualCropper.tsx",
                            lineNumber: 645,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/DualCropper.tsx",
                    lineNumber: 628,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                    children: `
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `
                }, void 0, false, {
                    fileName: "[project]/components/admin/DualCropper.tsx",
                    lineNumber: 658,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/admin/DualCropper.tsx",
            lineNumber: 517,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/admin/DualCropper.tsx",
        lineNumber: 516,
        columnNumber: 5
    }, this);
}
const st = {
    overlay: {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.85)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        padding: "20px",
        backdropFilter: "blur(4px)"
    },
    modal: {
        background: "#fff",
        padding: "32px",
        borderRadius: "16px",
        width: "95%",
        maxWidth: "1100px",
        maxHeight: "90vh",
        overflowY: "auto",
        boxShadow: "0 20px 60px rgba(0,0,0,0.4)"
    },
    header: {
        marginBottom: "24px",
        textAlign: "center"
    },
    title: {
        margin: 0,
        fontSize: "1.75rem",
        fontWeight: 700,
        color: "#1f2937",
        marginBottom: "8px"
    },
    subtitle: {
        color: "#6b7280",
        fontSize: "0.95rem",
        margin: 0,
        lineHeight: 1.5
    },
    error: {
        backgroundColor: "#fef2f2",
        border: "1px solid #fecaca",
        color: "#dc2626",
        padding: "12px 16px",
        borderRadius: "8px",
        marginBottom: "16px",
        fontSize: "0.9rem",
        display: "flex",
        alignItems: "center",
        gap: "8px"
    },
    boxWrap: {
        display: "flex",
        gap: "32px",
        height: "420px",
        marginBottom: "24px"
    },
    cropBox: {
        flex: 1,
        position: "relative",
        borderRadius: "12px",
        overflow: "hidden",
        background: "#000",
        border: "3px solid #f3f4f6"
    },
    label: {
        position: "absolute",
        bottom: "16px",
        left: "50%",
        transform: "translateX(-50%)",
        color: "#fff",
        background: "rgba(59, 130, 246, 0.7)",
        padding: "8px 16px",
        borderRadius: "8px",
        fontSize: "14px",
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        whiteSpace: "nowrap"
    },
    dimensions: {
        fontSize: "12px",
        opacity: 0.9
    },
    controls: {
        display: "flex",
        gap: "32px",
        marginBottom: "24px"
    },
    controlGroup: {
        flex: 1
    },
    controlLabel: {
        marginBottom: "12px",
        fontSize: "0.95rem",
        fontWeight: 600,
        color: "#374151",
        display: "flex",
        alignItems: "center",
        gap: "8px"
    },
    slider: {
        width: "100%",
        cursor: "pointer",
        height: "6px",
        borderRadius: "3px",
        backgroundColor: "#e5e7eb",
        appearance: "none",
        outline: "none"
    },
    btnRow: {
        display: "flex",
        justifyContent: "center",
        gap: "16px"
    },
    save: {
        background: "#3b82f6",
        color: "#fff",
        padding: "14px 32px",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
        fontSize: "1rem",
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        minWidth: "200px"
    },
    cancel: {
        background: "#6b7280",
        color: "#fff",
        padding: "14px 32px",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
        fontSize: "1rem",
        fontWeight: 600,
        minWidth: "120px"
    },
    spinner: {
        width: "16px",
        height: "16px",
        border: "2px solid rgba(255, 255, 255, 0.3)",
        borderTopColor: "#fff",
        borderRadius: "50%",
        animation: "spin 1s linear infinite"
    }
};
}),
"[project]/components/admin/VideoThumbnailPicker.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>VideoThumbnailPicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$DualCropper$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/DualCropper.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
function VideoThumbnailPicker({ open, videoUrl, onClose, onDone }) {
    const videoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [thumbnails, setThumbnails] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [showCrop, setShowCrop] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [cropImage, setCropImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedThumbnail, setSelectedThumbnail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Blob URL for CORS bypass
    const [localVideoUrl, setLocalVideoUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [videoLoading, setVideoLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [videoError, setVideoError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Check if we need to load video as blob or use directly
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!open || !videoUrl) {
            setLocalVideoUrl(null);
            return;
        }
        // If it's already a blob URL (local file), use it directly
        if (videoUrl.startsWith('blob:')) {
            setLocalVideoUrl(videoUrl);
            setVideoLoading(false);
            return;
        }
        setVideoLoading(true);
        setVideoError(null);
        // Fetch the video as a blob to bypass CORS restrictions
        fetch(videoUrl).then((response)=>{
            if (!response.ok) throw new Error('Failed to load video');
            return response.blob();
        }).then((blob)=>{
            const blobUrl = URL.createObjectURL(blob);
            setLocalVideoUrl(blobUrl);
            setVideoLoading(false);
        }).catch((err)=>{
            console.error('Error loading video as blob:', err);
            // Fallback to original URL if blob fetch fails
            setLocalVideoUrl(videoUrl);
            setVideoLoading(false);
            setVideoError('Video loaded with limited features. Frame capture may not work.');
        });
        // Cleanup blob URL on unmount or url change
        return ()=>{
            // Only revoke if we created it (it's a blob url but NOT the original videoUrl which might have been a blob url passed in)
            // Actually simpler: if localVideoUrl exists and starts with blob: and it's NOT the same string as videoUrl (if videoUrl was blob)
            if (localVideoUrl && localVideoUrl.startsWith('blob:') && localVideoUrl !== videoUrl) {
                URL.revokeObjectURL(localVideoUrl);
            }
        };
    }, [
        open,
        videoUrl
    ]);
    // Reset when component opens/closes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (open) {
            setThumbnails([]);
            setSelectedThumbnail(null);
            setShowCrop(false);
        }
    }, [
        open
    ]);
    const generateId = ()=>{
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    };
    const captureFrame = ()=>{
        const v = videoRef.current;
        if (!v) {
            alert("Video element not found");
            return;
        }
        // Check if video is ready
        if (v.readyState < 2) {
            alert("Please wait for the video to load, then try again");
            return;
        }
        // Check if video has valid dimensions
        if (!v.videoWidth || !v.videoHeight) {
            alert("Could not get video dimensions. Please try again.");
            return;
        }
        try {
            const canvas = document.createElement("canvas");
            canvas.width = v.videoWidth;
            canvas.height = v.videoHeight;
            const ctx = canvas.getContext("2d");
            if (ctx) {
                ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL("image/png");
                // Check if we got a valid image (not just a blank canvas due to CORS)
                if (dataUrl && dataUrl.length > 100) {
                    startCropping(dataUrl);
                } else {
                    alert("Failed to capture frame. The image may be blank.");
                }
            }
        } catch (error) {
            console.error("Error capturing frame:", error);
            // If CORS error, suggest using custom image upload instead
            alert("Cannot capture from this video due to security restrictions. Please use 'Upload Custom Image' instead.");
        }
    };
    const selectImage = (e)=>{
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            alert("Please select an image file");
            return;
        }
        const reader = new FileReader();
        reader.onload = (event)=>{
            if (event.target?.result) {
                startCropping(event.target.result);
            }
        };
        reader.readAsDataURL(file);
    };
    const startCropping = (img)=>{
        setCropImage(img);
        setShowCrop(true);
    };
    // Renamed to handleFinalizeSelection to avoid block-scoped declaration error
    const handleFinalizeSelection = ()=>{
        if (!selectedThumbnail) {
            alert("Select/crop a thumbnail first!");
            return;
        }
        // Pass everything back to NewsForm so it can generate the 10x10 tiny version
        onDone({
            vertical: selectedThumbnail.vertical,
            horizontal: selectedThumbnail.horizontal
        });
        setThumbnails([]);
        setSelectedThumbnail(null);
        onClose();
    };
    const handleCropDone = (results)=>{
        // Results contains { vertical, horizontal } with url, file, and pixelCrop
        const newThumbnail = {
            id: generateId(),
            ...results
        };
        setThumbnails([
            newThumbnail
        ]);
        setSelectedThumbnail(newThumbnail);
        setShowCrop(false);
    };
    const selectThumbnail = (thumbnail)=>{
        setSelectedThumbnail(thumbnail);
    };
    if (!open) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: S.overlay,
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: S.modal,
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: S.header,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        style: {
                            margin: 0
                        },
                        children: "Video Thumbnail Picker"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                        lineNumber: 201,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                    lineNumber: 200,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: S.content,
                    children: [
                        videoLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: S.loadingContainer,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: S.spinner
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                    lineNumber: 209,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Loading video for frame capture..."
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                    lineNumber: 210,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                            lineNumber: 208,
                            columnNumber: 13
                        }, this),
                        videoError && !videoLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: S.errorBox,
                            children: [
                                "⚠️ ",
                                videoError
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                            lineNumber: 216,
                            columnNumber: 13
                        }, this),
                        localVideoUrl && !videoLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                            ref: videoRef,
                            src: localVideoUrl,
                            controls: true,
                            style: S.video
                        }, void 0, false, {
                            fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                            lineNumber: 222,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: S.buttonGroup,
                            children: [
                                localVideoUrl && !videoLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    style: S.actionBtn,
                                    onClick: captureFrame,
                                    children: "Capture From Video"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                    lineNumber: 232,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    style: S.uploadBtn,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "file",
                                            accept: "image/*",
                                            onChange: selectImage,
                                            style: {
                                                display: 'none'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                            lineNumber: 238,
                                            columnNumber: 15
                                        }, this),
                                        "Upload Custom Image"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                    lineNumber: 237,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                            lineNumber: 230,
                            columnNumber: 11
                        }, this),
                        thumbnails.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: S.thumbSection,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    style: {
                                        margin: 0,
                                        marginBottom: 10
                                    },
                                    children: "Preview"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                    lineNumber: 250,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: S.thumbGrid,
                                    children: thumbnails.map((thumb)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                ...S.thumbItem,
                                                border: selectedThumbnail?.id === thumb.id ? '2px solid #1e88e5' : '2px solid #ddd'
                                            },
                                            onClick: ()=>selectThumbnail(thumb),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: S.thumbPreview,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            style: S.thumbV,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    style: S.label,
                                                                    children: "Vertical 9:16"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                                                    lineNumber: 264,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: thumb.vertical.url,
                                                                    style: S.thumbImage,
                                                                    alt: "Vertical thumbnail"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                                                    lineNumber: 265,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                                            lineNumber: 263,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            style: S.thumbH,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    style: S.label,
                                                                    children: "Horizontal 16:9"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                                                    lineNumber: 272,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: thumb.horizontal.url,
                                                                    style: S.thumbImage,
                                                                    alt: "Horizontal thumbnail"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                                                    lineNumber: 273,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                                            lineNumber: 271,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                                    lineNumber: 262,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        ...S.selectIndicator,
                                                        background: selectedThumbnail?.id === thumb.id ? '#1e88e5' : '#ddd'
                                                    },
                                                    children: selectedThumbnail?.id === thumb.id ? '✓ Selected' : 'Click to select'
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                                    lineNumber: 280,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, thumb.id, true, {
                                            fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                            lineNumber: 254,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                    lineNumber: 252,
                                    columnNumber: 15
                                }, this),
                                thumbnails.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: S.editSection,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        style: S.editBtn,
                                        onClick: ()=>startCropping(thumbnails[0].vertical.url),
                                        children: "Edit Thumbnail"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                        lineNumber: 292,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                                    lineNumber: 291,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                            lineNumber: 249,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                    lineNumber: 204,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: S.footer,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            style: S.cancelBtn,
                            onClick: onClose,
                            children: "Cancel"
                        }, void 0, false, {
                            fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                            lineNumber: 306,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            style: selectedThumbnail ? S.finalBtn : S.finalBtnDisabled,
                            disabled: !selectedThumbnail,
                            // Use the renamed function
                            onClick: handleFinalizeSelection,
                            children: "Use Selected Thumbnail"
                        }, void 0, false, {
                            fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                            lineNumber: 307,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                    lineNumber: 305,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$DualCropper$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    open: showCrop,
                    image: cropImage || "",
                    onClose: ()=>setShowCrop(false),
                    onDone: handleCropDone
                }, void 0, false, {
                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                    lineNumber: 318,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                    children: `
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `
                }, void 0, false, {
                    fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
                    lineNumber: 326,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
            lineNumber: 198,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/admin/VideoThumbnailPicker.tsx",
        lineNumber: 197,
        columnNumber: 5
    }, this);
}
const S = {
    overlay: {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.8)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 6000,
        padding: "10px"
    },
    modal: {
        background: "#fff",
        width: "95%",
        maxWidth: "750px",
        height: "90vh",
        borderRadius: "12px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        boxShadow: "0 0 20px rgba(0,0,0,0.3)"
    },
    header: {
        padding: "18px",
        borderBottom: "1px solid #ddd",
        background: "#f8f8f8"
    },
    content: {
        padding: "15px",
        overflowY: "auto",
        flex: 1
    },
    buttonGroup: {
        display: "flex",
        gap: "10px",
        margin: "15px 0",
        flexWrap: "wrap"
    },
    video: {
        width: "100%",
        maxHeight: "45vh",
        borderRadius: 8,
        background: "#000"
    },
    actionBtn: {
        padding: "10px 14px",
        background: "#1e88e5",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "500"
    },
    uploadBtn: {
        padding: "10px 14px",
        background: "#28a745",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "500",
        display: "inline-block"
    },
    thumbSection: {
        marginTop: 20,
        paddingTop: 20,
        borderTop: "1px solid #eee"
    },
    thumbGrid: {
        display: "flex",
        gap: "15px",
        marginTop: "10px",
        flexWrap: "wrap",
        justifyContent: "center"
    },
    thumbItem: {
        textAlign: "center",
        width: "320px",
        padding: "10px",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "all 0.2s"
    },
    thumbPreview: {
        display: "flex",
        gap: "10px",
        marginBottom: "10px"
    },
    thumbV: {
        flex: 1,
        textAlign: "center"
    },
    thumbH: {
        flex: 1,
        textAlign: "center"
    },
    label: {
        display: "block",
        marginBottom: 6,
        fontSize: "12px",
        fontWeight: "600",
        color: "#666"
    },
    thumbImage: {
        width: "100%",
        height: "auto",
        maxHeight: "120px",
        borderRadius: "6px",
        objectFit: "cover"
    },
    selectIndicator: {
        padding: "6px",
        borderRadius: "4px",
        fontSize: "12px",
        fontWeight: "500",
        color: "#fff",
        marginTop: "5px"
    },
    editSection: {
        marginTop: "15px",
        textAlign: "center"
    },
    editBtn: {
        padding: "8px 16px",
        background: "#ff9800",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "14px"
    },
    footer: {
        display: "flex",
        justifyContent: "space-between",
        padding: "12px",
        borderTop: "1px solid #ddd",
        background: "#fafafa",
        position: "sticky",
        bottom: 0
    },
    cancelBtn: {
        padding: "10px 18px",
        background: "#999",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "14px"
    },
    finalBtn: {
        padding: "10px 18px",
        background: "#28a745",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "600",
        fontSize: "14px"
    },
    finalBtnDisabled: {
        padding: "10px 18px",
        background: "#8acd9a",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "not-allowed",
        opacity: 0.6,
        fontSize: "14px"
    },
    // Loading and Error styles
    loadingContainer: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        background: "#f8f8f8",
        borderRadius: "8px",
        marginBottom: "15px"
    },
    spinner: {
        width: "40px",
        height: "40px",
        border: "4px solid #ddd",
        borderTopColor: "#1e88e5",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
        marginBottom: "10px"
    },
    errorBox: {
        background: "#fff3cd",
        border: "1px solid #ffc107",
        color: "#856404",
        padding: "10px 15px",
        borderRadius: "6px",
        marginBottom: "10px",
        fontSize: "14px"
    }
};
}),
"[project]/components/admin/news-form.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// // // // // // // "use client"
// // // // // // // import { useEffect } from "react"
// // // // // // // import { useState } from "react"
// // // // // // // import type React from "react"
// // // // // // // import { Button } from "@/components/ui/button"
// // // // // // // import { Input } from "@/components/ui/input"
// // // // // // // import { Textarea } from "@/components/ui/textarea"
// // // // // // // import { Alert, AlertDescription } from "@/components/ui/alert"
// // // // // // // import MediaUpload from "./media-upload"
// // // // // // // import ContentPreviewModal from "./content-preview-modal"
// // // // // // // const API_BASE = "https://api.clicknbit.in"
// // // // // // // interface NewsFormProps {
// // // // // // //   token: string
// // // // // // //   onSuccess: () => void
// // // // // // //   editNews?: {
// // // // // // //     news_id: string
// // // // // // //     type_id: number
// // // // // // //     title: string
// // // // // // //     short_description: string
// // // // // // //     long_description: string
// // // // // // //     content_url: string
// // // // // // //     content_type: string
// // // // // // //     redirect_url: string
// // // // // // //     tags: string[]
// // // // // // //     category: string
// // // // // // //     latitude: string
// // // // // // //     longitude: string
// // // // // // //     is_active: boolean
// // // // // // //     is_featured: boolean
// // // // // // //     is_breaking: boolean
// // // // // // //     priority_score: number
// // // // // // //   } | null
// // // // // // // }
// // // // // // // interface NewsType {
// // // // // // //   type_id: number
// // // // // // //   name: string
// // // // // // //   description: string
// // // // // // // }
// // // // // // // interface Category {
// // // // // // //   id: number
// // // // // // //   category_name: string
// // // // // // //   image: string
// // // // // // // }
// // // // // // // const countWords = (text: string): number => {
// // // // // // //   return text
// // // // // // //     .trim()
// // // // // // //     .split(/\s+/)
// // // // // // //     .filter((word) => word.length > 0).length
// // // // // // // }
// // // // // // // export default function NewsForm({ token, onSuccess, editNews = null }: NewsFormProps) {
// // // // // // //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// // // // // // //   const [categories, setCategories] = useState<Category[]>([])
// // // // // // //   const [loading, setLoading] = useState(false)
// // // // // // //   const [error, setError] = useState("")
// // // // // // //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// // // // // // //   const [draftRestored, setDraftRestored] = useState(false)
// // // // // // //   const [formData, setFormData] = useState({
// // // // // // //     type_id: editNews?.type_id.toString() || "",
// // // // // // //     title: editNews?.title || "",
// // // // // // //     short_description: editNews?.short_description || "",
// // // // // // //     long_description: editNews?.long_description || "",
// // // // // // //     content_url: editNews?.content_url || "",
// // // // // // //     content_type: editNews?.content_type || "text",
// // // // // // //     redirect_url: editNews?.redirect_url || "",
// // // // // // //     tags: editNews?.tags?.join(", ") || "",
// // // // // // //     category: editNews?.category || "",
// // // // // // //     latitude: editNews?.latitude || "",
// // // // // // //     longitude: editNews?.longitude || "",
// // // // // // //     is_active: editNews?.is_active ?? true,
// // // // // // //     is_featured: editNews?.is_featured ?? false,
// // // // // // //     is_breaking: editNews?.is_breaking ?? false,
// // // // // // //     priority_score: editNews?.priority_score || 0,
// // // // // // //   })
// // // // // // //   const [showPreview, setShowPreview] = useState(false)
// // // // // // //   useEffect(() => {
// // // // // // //     const loadDraft = async () => {
// // // // // // //       if (editNews) {
// // // // // // //         console.log("[v0] Editing mode - skipping draft load")
// // // // // // //         setIsLoadingDraft(false)
// // // // // // //         return
// // // // // // //       }
// // // // // // //       try {
// // // // // // //         console.log("[v0] Loading draft from API...")
// // // // // // //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // // // //         })
// // // // // // //         console.log("[v0] Draft load response status:", response.status)
// // // // // // //         if (response.ok) {
// // // // // // //           const data = await response.json()
// // // // // // //           console.log("[v0] Draft data received:", data)
// // // // // // //           const draft = data?.data?.[0] || data
// // // // // // //           console.log("[v0] Extracted draft:", draft)
// // // // // // //           if (draft && draft.title) {
// // // // // // //             console.log("[v0] Restoring draft to form")
// // // // // // //             setFormData({
// // // // // // //               type_id: draft.type_id?.toString() || "",
// // // // // // //               title: draft.title || "",
// // // // // // //               short_description: draft.short_description || "",
// // // // // // //               long_description: draft.long_description || "",
// // // // // // //               content_url: draft.content_url || "",
// // // // // // //               content_type: draft.content_type || "text",
// // // // // // //               redirect_url: draft.redirect_url || "",
// // // // // // //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // // // // // //               category: draft.category || "",
// // // // // // //               latitude: draft.latitude || "",
// // // // // // //               longitude: draft.longitude || "",
// // // // // // //               is_active: draft.is_active ?? true,
// // // // // // //               is_featured: draft.is_featured ?? false,
// // // // // // //               is_breaking: draft.is_breaking ?? false,
// // // // // // //               priority_score: draft.priority_score || 0,
// // // // // // //             })
// // // // // // //             setDraftRestored(true)
// // // // // // //             console.log("[v0] Draft restored successfully")
// // // // // // //           } else {
// // // // // // //             console.log("[v0] No draft to restore (empty or no title)")
// // // // // // //           }
// // // // // // //         }
// // // // // // //       } catch (err) {
// // // // // // //         console.error("[v0] Failed to load draft:", err)
// // // // // // //       } finally {
// // // // // // //         setIsLoadingDraft(false)
// // // // // // //       }
// // // // // // //     }
// // // // // // //     loadDraft()
// // // // // // //   }, [token, editNews])
// // // // // // //   const autosave = async (data: typeof formData) => {
// // // // // // //     if (editNews) {
// // // // // // //       console.log("[v0] Editing mode - skipping autosave")
// // // // // // //       return
// // // // // // //     }
// // // // // // //     console.log("[v0] Autosave triggered")
// // // // // // //     console.log("[v0] Current form data:", data)
// // // // // // //     try {
// // // // // // //       let geoPoint = null
// // // // // // //       if (data.latitude && data.longitude) {
// // // // // // //         const lat = Number.parseFloat(data.latitude)
// // // // // // //         const lon = Number.parseFloat(data.longitude)
// // // // // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // // // // //           geoPoint = `POINT(${lon} ${lat})`
// // // // // // //         }
// // // // // // //       }
// // // // // // //       const payload = {
// // // // // // //         type_id: data.type_id ? Number.parseInt(data.type_id) : null,
// // // // // // //         title: data.title,
// // // // // // //         short_description: data.short_description,
// // // // // // //         long_description: data.long_description,
// // // // // // //         content_url: data.content_url,
// // // // // // //         content_type: data.content_type,
// // // // // // //         redirect_url: data.redirect_url,
// // // // // // //         tags: data.tags
// // // // // // //           .split(",")
// // // // // // //           .map((t) => t.trim())
// // // // // // //           .filter((t) => t),
// // // // // // //         category: data.category,
// // // // // // //         geo_point: geoPoint,
// // // // // // //         is_active: data.is_active,
// // // // // // //         is_featured: data.is_featured,
// // // // // // //         is_breaking: data.is_breaking,
// // // // // // //         priority_score: Number.parseFloat(data.priority_score.toString()) || 0,
// // // // // // //       }
// // // // // // //       console.log("[v0] Checking if draft exists...")
// // // // // // //       const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // // //         headers: { Authorization: `Bearer ${token}` },
// // // // // // //       })
// // // // // // //       console.log("[v0] Check response status:", checkResponse.status)
// // // // // // //       const checkData = checkResponse.ok ? await checkResponse.json() : null
// // // // // // //       console.log("[v0] Full check data:", checkData)
// // // // // // //       const draftRecord = checkData?.data?.[0] || checkData
// // // // // // //       const draftExists = draftRecord?.news_id || draftRecord?.admin_id
// // // // // // //       console.log(
// // // // // // //         "[v0] Draft exists:",
// // // // // // //         !!draftExists,
// // // // // // //         "- news_id:",
// // // // // // //         draftRecord?.news_id,
// // // // // // //         "admin_id:",
// // // // // // //         draftRecord?.admin_id,
// // // // // // //       )
// // // // // // //       const method = draftExists ? "PATCH" : "POST"
// // // // // // //       console.log("[v0] Using method:", method)
// // // // // // //       console.log("[v0] Autosave payload:", payload)
// // // // // // //       const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // // //         method,
// // // // // // //         headers: {
// // // // // // //           "Content-Type": "application/json",
// // // // // // //           Authorization: `Bearer ${token}`,
// // // // // // //         },
// // // // // // //         body: JSON.stringify(payload),
// // // // // // //       })
// // // // // // //       console.log("[v0] Autosave response status:", response.status)
// // // // // // //       if (response.ok) {
// // // // // // //         const result = await response.json()
// // // // // // //         console.log("[v0] Autosave successful:", result)
// // // // // // //       } else {
// // // // // // //         const errorText = await response.text()
// // // // // // //         console.error("[v0] Autosave failed:", errorText)
// // // // // // //       }
// // // // // // //     } catch (err) {
// // // // // // //       console.error("[v0] Autosave error:", err)
// // // // // // //     }
// // // // // // //   }
// // // // // // //   useEffect(() => {
// // // // // // //     if (isLoadingDraft || editNews) {
// // // // // // //       console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews)
// // // // // // //       return
// // // // // // //     }
// // // // // // //     console.log("[v0] Form data changed, setting up autosave timer")
// // // // // // //     const timer = setTimeout(() => {
// // // // // // //       console.log("[v0] Autosave timer fired")
// // // // // // //       autosave(formData)
// // // // // // //     }, 1000)
// // // // // // //     return () => {
// // // // // // //       clearTimeout(timer)
// // // // // // //     }
// // // // // // //   }, [formData, isLoadingDraft, editNews])
// // // // // // //   useEffect(() => {
// // // // // // //     if (editNews) {
// // // // // // //       setFormData({
// // // // // // //         type_id: editNews.type_id.toString(),
// // // // // // //         title: editNews.title,
// // // // // // //         short_description: editNews.short_description,
// // // // // // //         long_description: editNews.long_description,
// // // // // // //         content_url: editNews.content_url,
// // // // // // //         content_type: editNews.content_type,
// // // // // // //         redirect_url: editNews.redirect_url,
// // // // // // //         tags: editNews.tags.join(", "),
// // // // // // //         category: editNews.category,
// // // // // // //         latitude: editNews.latitude,
// // // // // // //         longitude: editNews.longitude,
// // // // // // //         is_active: editNews.is_active,
// // // // // // //         is_featured: editNews.is_featured,
// // // // // // //         is_breaking: editNews.is_breaking,
// // // // // // //         priority_score: editNews.priority_score,
// // // // // // //       })
// // // // // // //     }
// // // // // // //   }, [editNews])
// // // // // // //   useEffect(() => {
// // // // // // //     const fetchNewsTypes = async () => {
// // // // // // //       try {
// // // // // // //         const response = await fetch(`${API_BASE}/api/news-types`, {
// // // // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // // // //         })
// // // // // // //         const data = await response.json()
// // // // // // //         setNewsTypes(Array.isArray(data) ? data : data.data || [])
// // // // // // //       } catch (err) {
// // // // // // //         console.error("Failed to fetch news types:", err)
// // // // // // //       }
// // // // // // //     }
// // // // // // //     const fetchCategories = async () => {
// // // // // // //       try {
// // // // // // //         const response = await fetch(`${API_BASE}/api/categories`, {})
// // // // // // //         const data = await response.json()
// // // // // // //         setCategories(Array.isArray(data) ? data : data.data || [])
// // // // // // //       } catch (err) {
// // // // // // //         console.error("Failed to fetch categories:", err)
// // // // // // //       }
// // // // // // //     }
// // // // // // //     fetchNewsTypes()
// // // // // // //     fetchCategories()
// // // // // // //   }, [token])
// // // // // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // // // // //     e.preventDefault()
// // // // // // //     setError("")
// // // // // // //     setLoading(true)
// // // // // // //     try {
// // // // // // //       if (!formData.type_id) {
// // // // // // //         throw new Error("Format ID is required")
// // // // // // //       }
// // // // // // //       if (!formData.title.trim()) {
// // // // // // //         throw new Error("Title is required")
// // // // // // //       }
// // // // // // //       if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
// // // // // // //         throw new Error("Media is required")
// // // // // // //       }
// // // // // // //       let geoPoint = null
// // // // // // //       if (formData.latitude && formData.longitude) {
// // // // // // //         const lat = Number.parseFloat(formData.latitude)
// // // // // // //         const lon = Number.parseFloat(formData.longitude)
// // // // // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // // // // //           geoPoint = `POINT(${lon} ${lat})`
// // // // // // //         }
// // // // // // //       }
// // // // // // //       const payload = {
// // // // // // //         ...formData,
// // // // // // //         type_id: Number.parseInt(formData.type_id),
// // // // // // //         tags: formData.tags.split(",").map((t) => t.trim()),
// // // // // // //         priority_score: Number.parseFloat(formData.priority_score.toString()),
// // // // // // //         geo_point: geoPoint,
// // // // // // //       }
// // // // // // //       delete (payload as any).latitude
// // // // // // //       delete (payload as any).longitude
// // // // // // //       const url = editNews ? `${API_BASE}/api/news/${editNews.news_id}` : `${API_BASE}/api/news`
// // // // // // //       const method = editNews ? "PUT" : "POST"
// // // // // // //       console.log("[v0] Submitting news with method:", method)
// // // // // // //       console.log("[v0] Submission payload:", payload)
// // // // // // //       const response = await fetch(url, {
// // // // // // //         method,
// // // // // // //         headers: {
// // // // // // //           "Content-Type": "application/json",
// // // // // // //           Authorization: `Bearer ${token}`,
// // // // // // //         },
// // // // // // //         body: JSON.stringify(payload),
// // // // // // //       })
// // // // // // //       console.log("[v0] Submission response status:", response.status)
// // // // // // //       if (!response.ok) {
// // // // // // //         const data = await response.json()
// // // // // // //         throw new Error(data.message || `Failed to ${editNews ? "update" : "create"} news`)
// // // // // // //       }
// // // // // // //       if (!editNews) {
// // // // // // //         console.log("[v0] Deleting autosave draft...")
// // // // // // //         try {
// // // // // // //           const deleteResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // // //             method: "DELETE",
// // // // // // //             headers: { Authorization: `Bearer ${token}` },
// // // // // // //           })
// // // // // // //           console.log("[v0] Draft delete response status:", deleteResponse.status)
// // // // // // //         } catch (err) {
// // // // // // //           console.error("[v0] Failed to delete draft:", err)
// // // // // // //         }
// // // // // // //       }
// // // // // // //       console.log("[v0] News submission successful")
// // // // // // //       onSuccess()
// // // // // // //     } catch (err) {
// // // // // // //       console.error("[v0] Submission error:", err)
// // // // // // //       setError(err instanceof Error ? err.message : "An error occurred")
// // // // // // //     } finally {
// // // // // // //       setLoading(false)
// // // // // // //     }
// // // // // // //   }
// // // // // // //   const titleWordCount = countWords(formData.title)
// // // // // // //   const shortDescWordCount = countWords(formData.short_description)
// // // // // // //   if (isLoadingDraft) {
// // // // // // //     return (
// // // // // // //       <div className="flex items-center justify-center p-8">
// // // // // // //         <div className="text-sm text-muted-foreground">Loading...</div>
// // // // // // //       </div>
// // // // // // //     )
// // // // // // //   }
// // // // // // //   return (
// // // // // // //     <form onSubmit={handleSubmit} className="space-y-4">
// // // // // // //       {error && (
// // // // // // //         <Alert variant="destructive">
// // // // // // //           <AlertDescription>{error}</AlertDescription>
// // // // // // //         </Alert>
// // // // // // //       )}
// // // // // // //       {draftRestored && !editNews && (
// // // // // // //         <Alert>
// // // // // // //           <AlertDescription>Draft restored from autosave</AlertDescription>
// // // // // // //         </Alert>
// // // // // // //       )}
// // // // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">News Type *</label>
// // // // // // //           <select
// // // // // // //             value={formData.type_id}
// // // // // // //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// // // // // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // // // // //             required
// // // // // // //           >
// // // // // // //             <option value="">Select a type</option>
// // // // // // //             {newsTypes.map((type) => (
// // // // // // //               <option key={type.type_id} value={type.type_id}>
// // // // // // //                 {type.name}
// // // // // // //               </option>
// // // // // // //             ))}
// // // // // // //           </select>
// // // // // // //         </div>
// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">Category *</label>
// // // // // // //           <select
// // // // // // //             value={formData.category}
// // // // // // //             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
// // // // // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // // // // //             required
// // // // // // //           >
// // // // // // //             <option value="">Select a category</option>
// // // // // // //             {categories
// // // // // // //               .filter((cat) => cat?.category_name)
// // // // // // //               .map((cat) => (
// // // // // // //                 <option key={cat.id} value={cat.category_name}>
// // // // // // //                   {cat.category_name?.charAt(0).toUpperCase() + cat.category_name?.slice(1)}
// // // // // // //                 </option>
// // // // // // //               ))}
// // // // // // //           </select>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //       <div className="space-y-2">
// // // // // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // // // // //           <span>Title *</span>
// // // // // // //           <span className="text-xs text-muted-foreground font-normal">{titleWordCount} words</span>
// // // // // // //         </label>
// // // // // // //         <Input
// // // // // // //           value={formData.title}
// // // // // // //           onChange={(e) => setFormData({ ...formData, title: e.target.value })}
// // // // // // //           placeholder="News headline"
// // // // // // //           required
// // // // // // //         />
// // // // // // //       </div>
// // // // // // //       <div className="space-y-2">
// // // // // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // // // // //           <span>Short Description *</span>
// // // // // // //           <span className="text-xs text-muted-foreground font-normal">{shortDescWordCount} words</span>
// // // // // // //         </label>
// // // // // // //         <Textarea
// // // // // // //           value={formData.short_description}
// // // // // // //           onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
// // // // // // //           placeholder="Brief summary"
// // // // // // //           rows={2}
// // // // // // //           required
// // // // // // //         />
// // // // // // //       </div>
// // // // // // //       <div className="space-y-2">
// // // // // // //         <label className="text-sm font-medium">Long Description</label>
// // // // // // //         <Textarea
// // // // // // //           value={formData.long_description}
// // // // // // //           onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
// // // // // // //           placeholder="Detailed description (optional)"
// // // // // // //           rows={3}
// // // // // // //         />
// // // // // // //       </div>
// // // // // // //       <div className="space-y-2">
// // // // // // //         <label className="text-sm font-medium">Content Type *</label>
// // // // // // //         <select
// // // // // // //           value={formData.content_type}
// // // // // // //           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
// // // // // // //           className="w-full px-3 py-2 border rounded-md bg-background"
// // // // // // //           required
// // // // // // //         >
// // // // // // //           <option value="text">Text Only</option>
// // // // // // //           <option value="image">Image</option>
// // // // // // //           <option value="video">Video</option>
// // // // // // //         </select>
// // // // // // //       </div>
// // // // // // //       {(formData.content_type === "image" || formData.content_type === "video") && (
// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">
// // // // // // //             {formData.content_type === "image" ? "Upload Image" : "Upload Video"} *
// // // // // // //           </label>
// // // // // // //           <MediaUpload
// // // // // // //             token={token}
// // // // // // //             mediaType={formData.content_type as "image" | "video"}
// // // // // // //             onUploadSuccess={(url) => setFormData({ ...formData, content_url: url })}
// // // // // // //             currentUrl={formData.content_url}
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //       )}
// // // // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // // // //         {formData.content_type === "text" && (
// // // // // // //           <div className="space-y-2">
// // // // // // //             <label className="text-sm font-medium">Content URL</label>
// // // // // // //             <Input
// // // // // // //               type="url"
// // // // // // //               value={formData.content_url}
// // // // // // //               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
// // // // // // //               placeholder="https://example.com"
// // // // // // //             />
// // // // // // //           </div>
// // // // // // //         )}
// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">Redirect URL</label>
// // // // // // //           <Input
// // // // // // //             type="url"
// // // // // // //             value={formData.redirect_url}
// // // // // // //             onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
// // // // // // //             placeholder="https://example.com"
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //       <div className="space-y-2">
// // // // // // //         <label className="text-sm font-medium">Tags (comma-separated)</label>
// // // // // // //         <Input
// // // // // // //           value={formData.tags}
// // // // // // //           onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
// // // // // // //           placeholder="tag1, tag2, tag3"
// // // // // // //         />
// // // // // // //       </div>
// // // // // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">Latitude</label>
// // // // // // //           <Input
// // // // // // //             type="number"
// // // // // // //             step="any"
// // // // // // //             value={formData.latitude}
// // // // // // //             onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
// // // // // // //             placeholder="e.g., 40.7128"
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">Longitude</label>
// // // // // // //           <Input
// // // // // // //             type="number"
// // // // // // //             step="any"
// // // // // // //             value={formData.longitude}
// // // // // // //             onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
// // // // // // //             placeholder="e.g., -74.0060"
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // // // // //         <label className="flex items-center gap-2">
// // // // // // //           <input
// // // // // // //             type="checkbox"
// // // // // // //             checked={formData.is_active}
// // // // // // //             onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
// // // // // // //             className="rounded"
// // // // // // //           />
// // // // // // //           <span className="text-sm">Active</span>
// // // // // // //         </label>
// // // // // // //         <label className="flex items-center gap-2">
// // // // // // //           <input
// // // // // // //             type="checkbox"
// // // // // // //             checked={formData.is_featured}
// // // // // // //             onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
// // // // // // //             className="rounded"
// // // // // // //           />
// // // // // // //           <span className="text-sm">Featured</span>
// // // // // // //         </label>
// // // // // // //         <label className="flex items-center gap-2">
// // // // // // //           <input
// // // // // // //             type="checkbox"
// // // // // // //             checked={formData.is_breaking}
// // // // // // //             onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })}
// // // // // // //             className="rounded"
// // // // // // //           />
// // // // // // //           <span className="text-sm">Breaking</span>
// // // // // // //         </label>
// // // // // // //         <div className="space-y-2">
// // // // // // //           <label className="text-sm font-medium">Priority</label>
// // // // // // //           <Input
// // // // // // //             type="number"
// // // // // // //             min="0"
// // // // // // //             max="10"
// // // // // // //             step="0.5"
// // // // // // //             value={formData.priority_score}
// // // // // // //             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //       <div className="flex gap-2 pt-4">
// // // // // // //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">
// // // // // // //           Preview
// // // // // // //         </Button>
// // // // // // //         <Button type="submit" disabled={loading} className="flex-1">
// // // // // // //           {loading ? (editNews ? "Updating..." : "Creating...") : editNews ? "Update News" : "Create News"}
// // // // // // //         </Button>
// // // // // // //       </div>
// // // // // // //       <ContentPreviewModal
// // // // // // //         open={showPreview}
// // // // // // //         onClose={() => setShowPreview(false)}
// // // // // // //         data={{
// // // // // // //           type: "news",
// // // // // // //           title: formData.title,
// // // // // // //           short_description: formData.short_description,
// // // // // // //           content_url: formData.content_url,
// // // // // // //           content_type: formData.content_type,
// // // // // // //           category: formData.category,
// // // // // // //           is_breaking: formData.is_breaking,
// // // // // // //           is_featured: formData.is_featured,
// // // // // // //         }}
// // // // // // //       />
// // // // // // //     </form>
// // // // // // //   )
// // // // // // // }
// // // // // // "use client"
// // // // // // import { useEffect } from "react"
// // // // // // import { useState } from "react"
// // // // // // import type React from "react"
// // // // // // import { Button } from "@/components/ui/button"
// // // // // // import { Input } from "@/components/ui/input"
// // // // // // import { Textarea } from "@/components/ui/textarea"
// // // // // // import { Alert, AlertDescription } from "@/components/ui/alert"
// // // // // // import MediaUpload from "./media-upload"
// // // // // // import ContentPreviewModal from "./content-preview-modal"
// // // // // // const API_BASE = ""
// // // // // // interface NewsFormProps {
// // // // // //   token: string
// // // // // //   onSuccess: () => void
// // // // // //   editNews?: {
// // // // // //     news_id: string
// // // // // //     type_id: number
// // // // // //     title: string
// // // // // //     short_description: string
// // // // // //     long_description: string
// // // // // //     content_url: string
// // // // // //     content_type: string
// // // // // //     redirect_url: string
// // // // // //     tags: string[]
// // // // // //     category: string
// // // // // //     latitude: string
// // // // // //     longitude: string
// // // // // //     is_active: boolean
// // // // // //     is_featured: boolean
// // // // // //     is_breaking: boolean
// // // // // //     priority_score: number
// // // // // //   } | null
// // // // // // }
// // // // // // interface NewsType {
// // // // // //   type_id: number
// // // // // //   name: string
// // // // // //   description: string
// // // // // // }
// // // // // // interface Category {
// // // // // //   id: number
// // // // // //   category_name: string
// // // // // //   image: string
// // // // // // }
// // // // // // const countWords = (text: string): number => {
// // // // // //   return text
// // // // // //     .trim()
// // // // // //     .split(/\s+/)
// // // // // //     .filter((word) => word.length > 0).length
// // // // // // }
// // // // // // export default function NewsForm({ token, onSuccess, editNews = null }: NewsFormProps) {
// // // // // //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// // // // // //   const [categories, setCategories] = useState<Category[]>([])
// // // // // //   const [loading, setLoading] = useState(false)
// // // // // //   const [error, setError] = useState("")
// // // // // //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// // // // // //   const [draftRestored, setDraftRestored] = useState(false)
// // // // // //   const [formData, setFormData] = useState({
// // // // // //     type_id: editNews?.type_id.toString() || "",
// // // // // //     title: editNews?.title || "",
// // // // // //     short_description: editNews?.short_description || "",
// // // // // //     long_description: editNews?.long_description || "",
// // // // // //     content_url: editNews?.content_url || "",
// // // // // //     content_type: editNews?.content_type || "text",
// // // // // //     redirect_url: editNews?.redirect_url || "",
// // // // // //     tags: editNews?.tags?.join(", ") || "",
// // // // // //     category: editNews?.category || "",
// // // // // //     latitude: editNews?.latitude || "",
// // // // // //     longitude: editNews?.longitude || "",
// // // // // //     is_active: editNews?.is_active ?? true,
// // // // // //     is_featured: editNews?.is_featured ?? false,
// // // // // //     is_breaking: editNews?.is_breaking ?? false,
// // // // // //     priority_score: editNews?.priority_score || 0,
// // // // // //   })
// // // // // //   const [showPreview, setShowPreview] = useState(false)
// // // // // //   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)
// // // // // //   useEffect(() => {
// // // // // //     const loadDraft = async () => {
// // // // // //       if (editNews) {
// // // // // //         console.log("[v0] Editing mode - skipping draft load")
// // // // // //         setIsLoadingDraft(false)
// // // // // //         return
// // // // // //       }
// // // // // //       try {
// // // // // //         console.log("[v0] Loading draft from API...")
// // // // // //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // // //         })
// // // // // //         console.log("[v0] Draft load response status:", response.status)
// // // // // //         if (response.ok) {
// // // // // //           const data = await response.json()
// // // // // //           console.log("[v0] Draft data received:", data)
// // // // // //           const draft = data?.data?.[0] || data
// // // // // //           console.log("[v0] Extracted draft:", draft)
// // // // // //           if (draft && draft.title) {
// // // // // //             console.log("[v0] Restoring draft to form")
// // // // // //             setFormData({
// // // // // //               type_id: draft.type_id?.toString() || "",
// // // // // //               title: draft.title || "",
// // // // // //               short_description: draft.short_description || "",
// // // // // //               long_description: draft.long_description || "",
// // // // // //               content_url: draft.content_url || "",
// // // // // //               content_type: draft.content_type || "text",
// // // // // //               redirect_url: draft.redirect_url || "",
// // // // // //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // // // // //               category: draft.category || "",
// // // // // //               latitude: draft.latitude || "",
// // // // // //               longitude: draft.longitude || "",
// // // // // //               is_active: draft.is_active ?? true,
// // // // // //               is_featured: draft.is_featured ?? false,
// // // // // //               is_breaking: draft.is_breaking ?? false,
// // // // // //               priority_score: draft.priority_score || 0,
// // // // // //             })
// // // // // //             setDraftRestored(true)
// // // // // //             console.log("[v0] Draft restored successfully")
// // // // // //           } else {
// // // // // //             console.log("[v0] No draft to restore (empty or no title)")
// // // // // //           }
// // // // // //         }
// // // // // //       } catch (err) {
// // // // // //         console.error("[v0] Failed to load draft:", err)
// // // // // //       } finally {
// // // // // //         setIsLoadingDraft(false)
// // // // // //       }
// // // // // //     }
// // // // // //     loadDraft()
// // // // // //   }, [token, editNews])
// // // // // //   // Effect to handle content_type from editNews
// // // // // //   useEffect(() => {
// // // // // //     if (editNews && !initialContentTypeSet) {
// // // // // //       console.log("[v0] Setting content_type from editNews:", editNews.content_type)
// // // // // //       // Auto-select content_type based on editNews
// // // // // //       if (editNews.content_type) {
// // // // // //         setFormData(prev => ({
// // // // // //           ...prev,
// // // // // //           content_type: editNews.content_type
// // // // // //         }))
// // // // // //         setInitialContentTypeSet(true)
// // // // // //       }
// // // // // //     }
// // // // // //   }, [editNews, initialContentTypeSet])
// // // // // //   const autosave = async (data: typeof formData) => {
// // // // // //     if (editNews) {
// // // // // //       console.log("[v0] Editing mode - skipping autosave")
// // // // // //       return
// // // // // //     }
// // // // // //     console.log("[v0] Autosave triggered")
// // // // // //     console.log("[v0] Current form data:", data)
// // // // // //     try {
// // // // // //       let geoPoint = null
// // // // // //       if (data.latitude && data.longitude) {
// // // // // //         const lat = Number.parseFloat(data.latitude)
// // // // // //         const lon = Number.parseFloat(data.longitude)
// // // // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // // // //           geoPoint = `POINT(${lon} ${lat})`
// // // // // //         }
// // // // // //       }
// // // // // //       const payload = {
// // // // // //         type_id: data.type_id ? Number.parseInt(data.type_id) : null,
// // // // // //         title: data.title,
// // // // // //         short_description: data.short_description,
// // // // // //         long_description: data.long_description,
// // // // // //         content_url: data.content_url,
// // // // // //         content_type: data.content_type,
// // // // // //         redirect_url: data.redirect_url,
// // // // // //         tags: data.tags
// // // // // //           .split(",")
// // // // // //           .map((t) => t.trim())
// // // // // //           .filter((t) => t),
// // // // // //         category: data.category,
// // // // // //         geo_point: geoPoint,
// // // // // //         is_active: data.is_active,
// // // // // //         is_featured: data.is_featured,
// // // // // //         is_breaking: data.is_breaking,
// // // // // //         priority_score: Number.parseFloat(data.priority_score.toString()) || 0,
// // // // // //       }
// // // // // //       console.log("[v0] Checking if draft exists...")
// // // // // //       const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // //         headers: { Authorization: `Bearer ${token}` },
// // // // // //       })
// // // // // //       console.log("[v0] Check response status:", checkResponse.status)
// // // // // //       const checkData = checkResponse.ok ? await checkResponse.json() : null
// // // // // //       console.log("[v0] Full check data:", checkData)
// // // // // //       const draftRecord = checkData?.data?.[0] || checkData
// // // // // //       const draftExists = draftRecord?.news_id || draftRecord?.admin_id
// // // // // //       console.log(
// // // // // //         "[v0] Draft exists:",
// // // // // //         !!draftExists,
// // // // // //         "- news_id:",
// // // // // //         draftRecord?.news_id,
// // // // // //         "admin_id:",
// // // // // //         draftRecord?.admin_id,
// // // // // //       )
// // // // // //       const method = draftExists ? "PATCH" : "POST"
// // // // // //       console.log("[v0] Using method:", method)
// // // // // //       console.log("[v0] Autosave payload:", payload)
// // // // // //       const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // //         method,
// // // // // //         headers: {
// // // // // //           "Content-Type": "application/json",
// // // // // //           Authorization: `Bearer ${token}`,
// // // // // //         },
// // // // // //         body: JSON.stringify(payload),
// // // // // //       })
// // // // // //       console.log("[v0] Autosave response status:", response.status)
// // // // // //       if (response.ok) {
// // // // // //         const result = await response.json()
// // // // // //         console.log("[v0] Autosave successful:", result)
// // // // // //       } else {
// // // // // //         const errorText = await response.text()
// // // // // //         console.error("[v0] Autosave failed:", errorText)
// // // // // //       }
// // // // // //     } catch (err) {
// // // // // //       console.error("[v0] Autosave error:", err)
// // // // // //     }
// // // // // //   }
// // // // // //   useEffect(() => {
// // // // // //     if (isLoadingDraft || editNews) {
// // // // // //       console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews)
// // // // // //       return
// // // // // //     }
// // // // // //     console.log("[v0] Form data changed, setting up autosave timer")
// // // // // //     const timer = setTimeout(() => {
// // // // // //       console.log("[v0] Autosave timer fired")
// // // // // //       autosave(formData)
// // // // // //     }, 1000)
// // // // // //     return () => {
// // // // // //       clearTimeout(timer)
// // // // // //     }
// // // // // //   }, [formData, isLoadingDraft, editNews])
// // // // // //   useEffect(() => {
// // // // // //     if (editNews) {
// // // // // //       console.log("[v0] Setting editNews data to form")
// // // // // //       setFormData({
// // // // // //         type_id: editNews.type_id.toString(),
// // // // // //         title: editNews.title,
// // // // // //         short_description: editNews.short_description,
// // // // // //         long_description: editNews.long_description,
// // // // // //         content_url: editNews.content_url,
// // // // // //         content_type: editNews.content_type, // This should already be set correctly
// // // // // //         redirect_url: editNews.redirect_url,
// // // // // //         tags: editNews.tags.join(", "),
// // // // // //         category: editNews.category,
// // // // // //         latitude: editNews.latitude,
// // // // // //         longitude: editNews.longitude,
// // // // // //         is_active: editNews.is_active,
// // // // // //         is_featured: editNews.is_featured,
// // // // // //         is_breaking: editNews.is_breaking,
// // // // // //         priority_score: editNews.priority_score,
// // // // // //       })
// // // // // //     }
// // // // // //   }, [editNews])
// // // // // //   useEffect(() => {
// // // // // //     const fetchNewsTypes = async () => {
// // // // // //       try {
// // // // // //         const response = await fetch(`${API_BASE}/api/news-types`, {
// // // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // // //         })
// // // // // //         const data = await response.json()
// // // // // //         setNewsTypes(Array.isArray(data) ? data : data.data || [])
// // // // // //       } catch (err) {
// // // // // //         console.error("Failed to fetch news types:", err)
// // // // // //       }
// // // // // //     }
// // // // // //     const fetchCategories = async () => {
// // // // // //       try {
// // // // // //         const response = await fetch(`${API_BASE}/api/categories`, {})
// // // // // //         const data = await response.json()
// // // // // //         setCategories(Array.isArray(data) ? data : data.data || [])
// // // // // //       } catch (err) {
// // // // // //         console.error("Failed to fetch categories:", err)
// // // // // //       }
// // // // // //     }
// // // // // //     fetchNewsTypes()
// // // // // //     fetchCategories()
// // // // // //   }, [token])
// // // // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // // // //     e.preventDefault()
// // // // // //     setError("")
// // // // // //     setLoading(true)
// // // // // //     try {
// // // // // //       if (!formData.type_id) {
// // // // // //         throw new Error("Format ID is required")
// // // // // //       }
// // // // // //       if (!formData.title.trim()) {
// // // // // //         throw new Error("Title is required")
// // // // // //       }
// // // // // //       if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
// // // // // //         throw new Error("Media is required")
// // // // // //       }
// // // // // //       let geoPoint = null
// // // // // //       if (formData.latitude && formData.longitude) {
// // // // // //         const lat = Number.parseFloat(formData.latitude)
// // // // // //         const lon = Number.parseFloat(formData.longitude)
// // // // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // // // //           geoPoint = `POINT(${lon} ${lat})`
// // // // // //         }
// // // // // //       }
// // // // // //       const payload = {
// // // // // //         ...formData,
// // // // // //         type_id: Number.parseInt(formData.type_id),
// // // // // //         tags: formData.tags.split(",").map((t) => t.trim()),
// // // // // //         priority_score: Number.parseFloat(formData.priority_score.toString()),
// // // // // //         geo_point: geoPoint,
// // // // // //       }
// // // // // //       delete (payload as any).latitude
// // // // // //       delete (payload as any).longitude
// // // // // //       const url = editNews ? `${API_BASE}/api/news/${editNews.news_id}` : `${API_BASE}/api/news`
// // // // // //       const method = editNews ? "PUT" : "POST"
// // // // // //       console.log("[v0] Submitting news with method:", method)
// // // // // //       console.log("[v0] Submission payload:", payload)
// // // // // //       const response = await fetch(url, {
// // // // // //         method,
// // // // // //         headers: {
// // // // // //           "Content-Type": "application/json",
// // // // // //           Authorization: `Bearer ${token}`,
// // // // // //         },
// // // // // //         body: JSON.stringify(payload),
// // // // // //       })
// // // // // //       console.log("[v0] Submission response status:", response.status)
// // // // // //       if (!response.ok) {
// // // // // //         const data = await response.json()
// // // // // //         throw new Error(data.message || `Failed to ${editNews ? "update" : "create"} news`)
// // // // // //       }
// // // // // //       if (!editNews) {
// // // // // //         console.log("[v0] Deleting autosave draft...")
// // // // // //         try {
// // // // // //           const deleteResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // // //             method: "DELETE",
// // // // // //             headers: { Authorization: `Bearer ${token}` },
// // // // // //           })
// // // // // //           console.log("[v0] Draft delete response status:", deleteResponse.status)
// // // // // //         } catch (err) {
// // // // // //           console.error("[v0] Failed to delete draft:", err)
// // // // // //         }
// // // // // //       }
// // // // // //       console.log("[v0] News submission successful")
// // // // // //       onSuccess()
// // // // // //     } catch (err) {
// // // // // //       console.error("[v0] Submission error:", err)
// // // // // //       setError(err instanceof Error ? err.message : "An error occurred")
// // // // // //     } finally {
// // // // // //       setLoading(false)
// // // // // //     }
// // // // // //   }
// // // // // //   const titleWordCount = countWords(formData.title)
// // // // // //   const shortDescWordCount = countWords(formData.short_description)
// // // // // //   if (isLoadingDraft) {
// // // // // //     return (
// // // // // //       <div className="flex items-center justify-center p-8">
// // // // // //         <div className="text-sm text-muted-foreground">Loading...</div>
// // // // // //       </div>
// // // // // //     )
// // // // // //   }
// // // // // //   return (
// // // // // //     <form onSubmit={handleSubmit} className="space-y-4">
// // // // // //       {error && (
// // // // // //         <Alert variant="destructive">
// // // // // //           <AlertDescription>{error}</AlertDescription>
// // // // // //         </Alert>
// // // // // //       )}
// // // // // //       {draftRestored && !editNews && (
// // // // // //         <Alert>
// // // // // //           <AlertDescription>Draft restored from autosave</AlertDescription>
// // // // // //         </Alert>
// // // // // //       )}
// // // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">News Type *</label>
// // // // // //           <select
// // // // // //             value={formData.type_id}
// // // // // //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// // // // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // // // //             required
// // // // // //           >
// // // // // //             <option value="">Select a type</option>
// // // // // //             {newsTypes.map((type) => (
// // // // // //               <option key={type.type_id} value={type.type_id}>
// // // // // //                 {type.name}
// // // // // //               </option>
// // // // // //             ))}
// // // // // //           </select>
// // // // // //         </div>
// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">Category *</label>
// // // // // //           <select
// // // // // //             value={formData.category}
// // // // // //             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
// // // // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // // // //             required
// // // // // //           >
// // // // // //             <option value="">Select a category</option>
// // // // // //             {categories
// // // // // //               .filter((cat) => cat?.category_name)
// // // // // //               .map((cat) => (
// // // // // //                 <option key={cat.id} value={cat.category_name}>
// // // // // //                   {cat.category_name?.charAt(0).toUpperCase() + cat.category_name?.slice(1)}
// // // // // //                 </option>
// // // // // //               ))}
// // // // // //           </select>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //       <div className="space-y-2">
// // // // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // // // //           <span>Title *</span>
// // // // // //           <span className="text-xs text-muted-foreground font-normal">{titleWordCount} words</span>
// // // // // //         </label>
// // // // // //         <Input
// // // // // //           value={formData.title}
// // // // // //           onChange={(e) => setFormData({ ...formData, title: e.target.value })}
// // // // // //           placeholder="News headline"
// // // // // //           required
// // // // // //         />
// // // // // //       </div>
// // // // // //       <div className="space-y-2">
// // // // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // // // //           <span>Short Description *</span>
// // // // // //           <span className="text-xs text-muted-foreground font-normal">{shortDescWordCount} words</span>
// // // // // //         </label>
// // // // // //         <Textarea
// // // // // //           value={formData.short_description}
// // // // // //           onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
// // // // // //           placeholder="Brief summary"
// // // // // //           rows={2}
// // // // // //           required
// // // // // //         />
// // // // // //       </div>
// // // // // //       <div className="space-y-2">
// // // // // //         <label className="text-sm font-medium">Long Description</label>
// // // // // //         <Textarea
// // // // // //           value={formData.long_description}
// // // // // //           onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
// // // // // //           placeholder="Detailed description (optional)"
// // // // // //           rows={3}
// // // // // //         />
// // // // // //       </div>
// // // // // //       <div className="space-y-2">
// // // // // //         <label className="text-sm font-medium">Content Type *</label>
// // // // // //         <select
// // // // // //           value={formData.content_type}
// // // // // //           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
// // // // // //           className="w-full px-3 py-2 border rounded-md bg-background"
// // // // // //           required
// // // // // //         >
// // // // // //           <option value="text">Text Only</option>
// // // // // //           <option value="image">Image</option>
// // // // // //           <option value="video">Video</option>
// // // // // //         </select>
// // // // // //         {editNews && (
// // // // // //           <p className="text-xs text-muted-foreground mt-1">
// // // // // //             Current type: {formData.content_type}
// // // // // //             {formData.content_type === "image" && " (Image)"}
// // // // // //             {formData.content_type === "video" && " (Video)"}
// // // // // //             {formData.content_type === "text" && " (Text Only)"}
// // // // // //           </p>
// // // // // //         )}
// // // // // //       </div>
// // // // // //       {(formData.content_type === "image" || formData.content_type === "video") && (
// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">
// // // // // //             {formData.content_type === "image" ? "Upload Image" : "Upload Video"} *
// // // // // //           </label>
// // // // // //           <MediaUpload
// // // // // //             token={token}
// // // // // //             mediaType={formData.content_type as "image" | "video"}
// // // // // //             onUploadSuccess={(url) => setFormData({ ...formData, content_url: url })}
// // // // // //             currentUrl={formData.content_url}
// // // // // //           />
// // // // // //         </div>
// // // // // //       )}
// // // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // // //         {formData.content_type === "text" && (
// // // // // //           <div className="space-y-2">
// // // // // //             <label className="text-sm font-medium">Content URL</label>
// // // // // //             <Input
// // // // // //               type="url"
// // // // // //               value={formData.content_url}
// // // // // //               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
// // // // // //               placeholder="https://example.com"
// // // // // //             />
// // // // // //           </div>
// // // // // //         )}
// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">Redirect URL</label>
// // // // // //           <Input
// // // // // //             type="url"
// // // // // //             value={formData.redirect_url}
// // // // // //             onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
// // // // // //             placeholder="https://example.com"
// // // // // //           />
// // // // // //         </div>
// // // // // //       </div>
// // // // // //       <div className="space-y-2">
// // // // // //         <label className="text-sm font-medium">Tags (comma-separated)</label>
// // // // // //         <Input
// // // // // //           value={formData.tags}
// // // // // //           onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
// // // // // //           placeholder="tag1, tag2, tag3"
// // // // // //         />
// // // // // //       </div>
// // // // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">Latitude</label>
// // // // // //           <Input
// // // // // //             type="number"
// // // // // //             step="any"
// // // // // //             value={formData.latitude}
// // // // // //             onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
// // // // // //             placeholder="e.g., 40.7128"
// // // // // //           />
// // // // // //         </div>
// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">Longitude</label>
// // // // // //           <Input
// // // // // //             type="number"
// // // // // //             step="any"
// // // // // //             value={formData.longitude}
// // // // // //             onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
// // // // // //             placeholder="e.g., -74.0060"
// // // // // //           />
// // // // // //         </div>
// // // // // //       </div>
// // // // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // // // //         <label className="flex items-center gap-2">
// // // // // //           <input
// // // // // //             type="checkbox"
// // // // // //             checked={formData.is_active}
// // // // // //             onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
// // // // // //             className="rounded"
// // // // // //           />
// // // // // //           <span className="text-sm">Active</span>
// // // // // //         </label>
// // // // // //         <label className="flex items-center gap-2">
// // // // // //           <input
// // // // // //             type="checkbox"
// // // // // //             checked={formData.is_featured}
// // // // // //             onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
// // // // // //             className="rounded"
// // // // // //           />
// // // // // //           <span className="text-sm">Featured</span>
// // // // // //         </label>
// // // // // //         <label className="flex items-center gap-2">
// // // // // //           <input
// // // // // //             type="checkbox"
// // // // // //             checked={formData.is_breaking}
// // // // // //             onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })}
// // // // // //             className="rounded"
// // // // // //           />
// // // // // //           <span className="text-sm">Breaking</span>
// // // // // //         </label>
// // // // // //         <div className="space-y-2">
// // // // // //           <label className="text-sm font-medium">Priority</label>
// // // // // //           <Input
// // // // // //             type="number"
// // // // // //             min="0"
// // // // // //             max="10"
// // // // // //             step="0.5"
// // // // // //             value={formData.priority_score}
// // // // // //             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
// // // // // //           />
// // // // // //         </div>
// // // // // //       </div>
// // // // // //       <div className="flex gap-2 pt-4">
// // // // // //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">
// // // // // //           Preview
// // // // // //         </Button>
// // // // // //         <Button type="submit" disabled={loading} className="flex-1">
// // // // // //           {loading ? (editNews ? "Updating..." : "Creating...") : editNews ? "Update News" : "Create News"}
// // // // // //         </Button>
// // // // // //       </div>
// // // // // //       <ContentPreviewModal
// // // // // //         open={showPreview}
// // // // // //         onClose={() => setShowPreview(false)}
// // // // // //         data={{
// // // // // //           type: "news",
// // // // // //           title: formData.title,
// // // // // //           short_description: formData.short_description,
// // // // // //           content_url: formData.content_url,
// // // // // //           content_type: formData.content_type,
// // // // // //           category: formData.category,
// // // // // //           is_breaking: formData.is_breaking,
// // // // // //           is_featured: formData.is_featured,
// // // // // //         }}
// // // // // //       />
// // // // // //     </form>
// // // // // //   )
// // // // // // }
// // // // // "use client"
// // // // // import { useEffect } from "react"
// // // // // import { useState } from "react"
// // // // // import type React from "react"
// // // // // import { Button } from "@/components/ui/button"
// // // // // import { Input } from "@/components/ui/input"
// // // // // import { Textarea } from "@/components/ui/textarea"
// // // // // import { Alert, AlertDescription } from "@/components/ui/alert"
// // // // // import MediaUpload from "./media-upload"
// // // // // import ContentPreviewModal from "./content-preview-modal"
// // // // // const API_BASE = "https://api.clicknbit.in"
// // // // // interface NewsFormProps {
// // // // //   token: string
// // // // //   onSuccess: () => void
// // // // //   editNews?: {
// // // // //     news_id: string
// // // // //     type_id: number
// // // // //     title: string
// // // // //     short_description: string
// // // // //     long_description: string
// // // // //     content_url: string
// // // // //     content_type: string
// // // // //     redirect_url: string
// // // // //     tags: string[]
// // // // //     category: string
// // // // //     latitude: string
// // // // //     longitude: string
// // // // //     is_active: boolean
// // // // //     is_featured: boolean
// // // // //     is_breaking: boolean
// // // // //     priority_score: number
// // // // //   } | null
// // // // //   titleMaxLength?: number
// // // // //   shortDescriptionMaxLength?: number
// // // // // }
// // // // // interface NewsType {
// // // // //   type_id: number
// // // // //   name: string
// // // // //   description: string
// // // // // }
// // // // // interface Category {
// // // // //   id: number
// // // // //   category_name: string
// // // // //   image: string
// // // // // }
// // // // // const countWords = (text: string): number => {
// // // // //   return text
// // // // //     .trim()
// // // // //     .split(/\s+/)
// // // // //     .filter((word) => word.length > 0).length
// // // // // }
// // // // // export default function NewsForm({ 
// // // // //   token, 
// // // // //   onSuccess, 
// // // // //   editNews = null,
// // // // //   titleMaxLength = 70,
// // // // //   shortDescriptionMaxLength = 123
// // // // // }: NewsFormProps) {
// // // // //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// // // // //   const [categories, setCategories] = useState<Category[]>([])
// // // // //   const [loading, setLoading] = useState(false)
// // // // //   const [error, setError] = useState("")
// // // // //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// // // // //   const [draftRestored, setDraftRestored] = useState(false)
// // // // //   const [formData, setFormData] = useState({
// // // // //     type_id: editNews?.type_id.toString() || "",
// // // // //     title: editNews?.title || "",
// // // // //     short_description: editNews?.short_description || "",
// // // // //     long_description: editNews?.long_description || "",
// // // // //     content_url: editNews?.content_url || "",
// // // // //     content_type: editNews?.content_type || "text",
// // // // //     redirect_url: editNews?.redirect_url || "",
// // // // //     tags: editNews?.tags?.join(", ") || "",
// // // // //     category: editNews?.category || "",
// // // // //     latitude: editNews?.latitude || "",
// // // // //     longitude: editNews?.longitude || "",
// // // // //     is_active: editNews?.is_active ?? true,
// // // // //     is_featured: editNews?.is_featured ?? false,
// // // // //     is_breaking: editNews?.is_breaking ?? false,
// // // // //     priority_score: editNews?.priority_score || 0,
// // // // //   })
// // // // //   const [showPreview, setShowPreview] = useState(false)
// // // // //   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)
// // // // //   useEffect(() => {
// // // // //     const loadDraft = async () => {
// // // // //       if (editNews) {
// // // // //         console.log("[v0] Editing mode - skipping draft load")
// // // // //         setIsLoadingDraft(false)
// // // // //         return
// // // // //       }
// // // // //       try {
// // // // //         console.log("[v0] Loading draft from API...")
// // // // //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // //         })
// // // // //         console.log("[v0] Draft load response status:", response.status)
// // // // //         if (response.ok) {
// // // // //           const data = await response.json()
// // // // //           console.log("[v0] Draft data received:", data)
// // // // //           const draft = data?.data?.[0] || data
// // // // //           console.log("[v0] Extracted draft:", draft)
// // // // //           if (draft && draft.title) {
// // // // //             console.log("[v0] Restoring draft to form")
// // // // //             setFormData({
// // // // //               type_id: draft.type_id?.toString() || "",
// // // // //               title: draft.title || "",
// // // // //               short_description: draft.short_description || "",
// // // // //               long_description: draft.long_description || "",
// // // // //               content_url: draft.content_url || "",
// // // // //               content_type: draft.content_type || "text",
// // // // //               redirect_url: draft.redirect_url || "",
// // // // //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // // // //               category: draft.category || "",
// // // // //               latitude: draft.latitude || "",
// // // // //               longitude: draft.longitude || "",
// // // // //               is_active: draft.is_active ?? true,
// // // // //               is_featured: draft.is_featured ?? false,
// // // // //               is_breaking: draft.is_breaking ?? false,
// // // // //               priority_score: draft.priority_score || 0,
// // // // //             })
// // // // //             setDraftRestored(true)
// // // // //             console.log("[v0] Draft restored successfully")
// // // // //           } else {
// // // // //             console.log("[v0] No draft to restore (empty or no title)")
// // // // //           }
// // // // //         }
// // // // //       } catch (err) {
// // // // //         console.error("[v0] Failed to load draft:", err)
// // // // //       } finally {
// // // // //         setIsLoadingDraft(false)
// // // // //       }
// // // // //     }
// // // // //     loadDraft()
// // // // //   }, [token, editNews])
// // // // //   // Effect to handle content_type from editNews
// // // // //   useEffect(() => {
// // // // //     if (editNews && !initialContentTypeSet) {
// // // // //       console.log("[v0] Setting content_type from editNews:", editNews.content_type)
// // // // //       // Auto-select content_type based on editNews
// // // // //       if (editNews.content_type) {
// // // // //         setFormData(prev => ({
// // // // //           ...prev,
// // // // //           content_type: editNews.content_type
// // // // //         }))
// // // // //         setInitialContentTypeSet(true)
// // // // //       }
// // // // //     }
// // // // //   }, [editNews, initialContentTypeSet])
// // // // //   const autosave = async (data: typeof formData) => {
// // // // //     if (editNews) {
// // // // //       console.log("[v0] Editing mode - skipping autosave")
// // // // //       return
// // // // //     }
// // // // //     console.log("[v0] Autosave triggered")
// // // // //     console.log("[v0] Current form data:", data)
// // // // //     try {
// // // // //       let geoPoint = null
// // // // //       if (data.latitude && data.longitude) {
// // // // //         const lat = Number.parseFloat(data.latitude)
// // // // //         const lon = Number.parseFloat(data.longitude)
// // // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // // //           geoPoint = `POINT(${lon} ${lat})`
// // // // //         }
// // // // //       }
// // // // //       const payload = {
// // // // //         type_id: data.type_id ? Number.parseInt(data.type_id) : null,
// // // // //         title: data.title,
// // // // //         short_description: data.short_description,
// // // // //         long_description: data.long_description,
// // // // //         content_url: data.content_url,
// // // // //         content_type: data.content_type,
// // // // //         redirect_url: data.redirect_url,
// // // // //         tags: data.tags
// // // // //           .split(",")
// // // // //           .map((t) => t.trim())
// // // // //           .filter((t) => t),
// // // // //         category: data.category,
// // // // //         geo_point: geoPoint,
// // // // //         is_active: data.is_active,
// // // // //         is_featured: data.is_featured,
// // // // //         is_breaking: data.is_breaking,
// // // // //         priority_score: Number.parseFloat(data.priority_score.toString()) || 0,
// // // // //       }
// // // // //       console.log("[v0] Checking if draft exists...")
// // // // //       const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // //         headers: { Authorization: `Bearer ${token}` },
// // // // //       })
// // // // //       console.log("[v0] Check response status:", checkResponse.status)
// // // // //       const checkData = checkResponse.ok ? await checkResponse.json() : null
// // // // //       console.log("[v0] Full check data:", checkData)
// // // // //       const draftRecord = checkData?.data?.[0] || checkData
// // // // //       const draftExists = draftRecord?.news_id || draftRecord?.admin_id
// // // // //       console.log(
// // // // //         "[v0] Draft exists:",
// // // // //         !!draftExists,
// // // // //         "- news_id:",
// // // // //         draftRecord?.news_id,
// // // // //         "admin_id:",
// // // // //         draftRecord?.admin_id,
// // // // //       )
// // // // //       const method = draftExists ? "PATCH" : "POST"
// // // // //       console.log("[v0] Using method:", method)
// // // // //       console.log("[v0] Autosave payload:", payload)
// // // // //       const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // //         method,
// // // // //         headers: {
// // // // //           "Content-Type": "application/json",
// // // // //           Authorization: `Bearer ${token}`,
// // // // //         },
// // // // //         body: JSON.stringify(payload),
// // // // //       })
// // // // //       console.log("[v0] Autosave response status:", response.status)
// // // // //       if (response.ok) {
// // // // //         const result = await response.json()
// // // // //         console.log("[v0] Autosave successful:", result)
// // // // //       } else {
// // // // //         const errorText = await response.text()
// // // // //         console.error("[v0] Autosave failed:", errorText)
// // // // //       }
// // // // //     } catch (err) {
// // // // //       console.error("[v0] Autosave error:", err)
// // // // //     }
// // // // //   }
// // // // //   useEffect(() => {
// // // // //     if (isLoadingDraft || editNews) {
// // // // //       console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews)
// // // // //       return
// // // // //     }
// // // // //     console.log("[v0] Form data changed, setting up autosave timer")
// // // // //     const timer = setTimeout(() => {
// // // // //       console.log("[v0] Autosave timer fired")
// // // // //       autosave(formData)
// // // // //     }, 1000)
// // // // //     return () => {
// // // // //       clearTimeout(timer)
// // // // //     }
// // // // //   }, [formData, isLoadingDraft, editNews])
// // // // //   useEffect(() => {
// // // // //     if (editNews) {
// // // // //       console.log("[v0] Setting editNews data to form")
// // // // //       setFormData({
// // // // //         type_id: editNews.type_id.toString(),
// // // // //         title: editNews.title.substring(0, titleMaxLength), // Ensure it doesn't exceed limit
// // // // //         short_description: editNews.short_description.substring(0, shortDescriptionMaxLength), // Ensure it doesn't exceed limit
// // // // //         long_description: editNews.long_description,
// // // // //         content_url: editNews.content_url,
// // // // //         content_type: editNews.content_type, // This should already be set correctly
// // // // //         redirect_url: editNews.redirect_url,
// // // // //         tags: editNews.tags.join(", "),
// // // // //         category: editNews.category,
// // // // //         latitude: editNews.latitude,
// // // // //         longitude: editNews.longitude,
// // // // //         is_active: editNews.is_active,
// // // // //         is_featured: editNews.is_featured,
// // // // //         is_breaking: editNews.is_breaking,
// // // // //         priority_score: editNews.priority_score,
// // // // //       })
// // // // //     }
// // // // //   }, [editNews, titleMaxLength, shortDescriptionMaxLength])
// // // // //   useEffect(() => {
// // // // //     const fetchNewsTypes = async () => {
// // // // //       try {
// // // // //         const response = await fetch(`${API_BASE}/api/news-types`, {
// // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // //         })
// // // // //         const data = await response.json()
// // // // //         setNewsTypes(Array.isArray(data) ? data : data.data || [])
// // // // //       } catch (err) {
// // // // //         console.error("Failed to fetch news types:", err)
// // // // //       }
// // // // //     }
// // // // //     const fetchCategories = async () => {
// // // // //       try {
// // // // //         const response = await fetch(`${API_BASE}/api/categories`, {})
// // // // //         const data = await response.json()
// // // // //         setCategories(Array.isArray(data) ? data : data.data || [])
// // // // //       } catch (err) {
// // // // //         console.error("Failed to fetch categories:", err)
// // // // //       }
// // // // //     }
// // // // //     fetchNewsTypes()
// // // // //     fetchCategories()
// // // // //   }, [token])
// // // // //   const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// // // // //     const value = e.target.value
// // // // //     if (value.length <= titleMaxLength) {
// // // // //       setFormData({ ...formData, title: value })
// // // // //     }
// // // // //   }
// // // // //   const handleShortDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
// // // // //     const value = e.target.value
// // // // //     if (value.length <= shortDescriptionMaxLength) {
// // // // //       setFormData({ ...formData, short_description: value })
// // // // //     }
// // // // //   }
// // // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // // //     e.preventDefault()
// // // // //     setError("")
// // // // //     setLoading(true)
// // // // //     try {
// // // // //       if (!formData.type_id) {
// // // // //         throw new Error("Format ID is required")
// // // // //       }
// // // // //       if (!formData.title.trim()) {
// // // // //         throw new Error("Title is required")
// // // // //       }
// // // // //       // Validate title length
// // // // //       if (formData.title.length > titleMaxLength) {
// // // // //         throw new Error(`Title must be ${titleMaxLength} characters or less`)
// // // // //       }
// // // // //       // Validate short description length
// // // // //       if (formData.short_description.length > shortDescriptionMaxLength) {
// // // // //         throw new Error(`Short description must be ${shortDescriptionMaxLength} characters or less`)
// // // // //       }
// // // // //       if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
// // // // //         throw new Error("Media is required")
// // // // //       }
// // // // //       let geoPoint = null
// // // // //       if (formData.latitude && formData.longitude) {
// // // // //         const lat = Number.parseFloat(formData.latitude)
// // // // //         const lon = Number.parseFloat(formData.longitude)
// // // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // // //           geoPoint = `POINT(${lon} ${lat})`
// // // // //         }
// // // // //       }
// // // // //       const payload = {
// // // // //         ...formData,
// // // // //         type_id: Number.parseInt(formData.type_id),
// // // // //         tags: formData.tags.split(",").map((t) => t.trim()),
// // // // //         priority_score: Number.parseFloat(formData.priority_score.toString()),
// // // // //         geo_point: geoPoint,
// // // // //       }
// // // // //       delete (payload as any).latitude
// // // // //       delete (payload as any).longitude
// // // // //       const url = editNews ? `${API_BASE}/api/news/${editNews.news_id}` : `${API_BASE}/api/news`
// // // // //       const method = editNews ? "PUT" : "POST"
// // // // //       console.log("[v0] Submitting news with method:", method)
// // // // //       console.log("[v0] Submission payload:", payload)
// // // // //       const response = await fetch(url, {
// // // // //         method,
// // // // //         headers: {
// // // // //           "Content-Type": "application/json",
// // // // //           Authorization: `Bearer ${token}`,
// // // // //         },
// // // // //         body: JSON.stringify(payload),
// // // // //       })
// // // // //       console.log("[v0] Submission response status:", response.status)
// // // // //       if (!response.ok) {
// // // // //         const data = await response.json()
// // // // //         throw new Error(data.message || `Failed to ${editNews ? "update" : "create"} news`)
// // // // //       }
// // // // //       if (!editNews) {
// // // // //         console.log("[v0] Deleting autosave draft...")
// // // // //         try {
// // // // //           const deleteResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // // //             method: "DELETE",
// // // // //             headers: { Authorization: `Bearer ${token}` },
// // // // //           })
// // // // //           console.log("[v0] Draft delete response status:", deleteResponse.status)
// // // // //         } catch (err) {
// // // // //           console.error("[v0] Failed to delete draft:", err)
// // // // //         }
// // // // //       }
// // // // //       console.log("[v0] News submission successful")
// // // // //       onSuccess()
// // // // //     } catch (err) {
// // // // //       console.error("[v0] Submission error:", err)
// // // // //       setError(err instanceof Error ? err.message : "An error occurred")
// // // // //     } finally {
// // // // //       setLoading(false)
// // // // //     }
// // // // //   }
// // // // //   const titleWordCount = countWords(formData.title)
// // // // //   const shortDescWordCount = countWords(formData.short_description)
// // // // //   const titleCharCount = formData.title.length
// // // // //   const shortDescCharCount = formData.short_description.length
// // // // //   if (isLoadingDraft) {
// // // // //     return (
// // // // //       <div className="flex items-center justify-center p-8">
// // // // //         <div className="text-sm text-muted-foreground">Loading...</div>
// // // // //       </div>
// // // // //     )
// // // // //   }
// // // // //   return (
// // // // //     <form onSubmit={handleSubmit} className="space-y-4">
// // // // //       {error && (
// // // // //         <Alert variant="destructive">
// // // // //           <AlertDescription>{error}</AlertDescription>
// // // // //         </Alert>
// // // // //       )}
// // // // //       {draftRestored && !editNews && (
// // // // //         <Alert>
// // // // //           <AlertDescription>Draft restored from autosave</AlertDescription>
// // // // //         </Alert>
// // // // //       )}
// // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">News Type *</label>
// // // // //           <select
// // // // //             value={formData.type_id}
// // // // //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// // // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // // //             required
// // // // //           >
// // // // //             <option value="">Select a type</option>
// // // // //             {newsTypes.map((type) => (
// // // // //               <option key={type.type_id} value={type.type_id}>
// // // // //                 {type.name}
// // // // //               </option>
// // // // //             ))}
// // // // //           </select>
// // // // //         </div>
// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">Category *</label>
// // // // //           <select
// // // // //             value={formData.category}
// // // // //             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
// // // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // // //             required
// // // // //           >
// // // // //             <option value="">Select a category</option>
// // // // //             {categories
// // // // //               .filter((cat) => cat?.category_name)
// // // // //               .map((cat) => (
// // // // //                 <option key={cat.id} value={cat.category_name}>
// // // // //                   {cat.category_name?.charAt(0).toUpperCase() + cat.category_name?.slice(1)}
// // // // //                 </option>
// // // // //               ))}
// // // // //           </select>
// // // // //         </div>
// // // // //       </div>
// // // // //       <div className="space-y-2">
// // // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // // //           <span>Title *</span>
// // // // //           <span className={`text-xs ${titleCharCount >= titleMaxLength ? 'text-red-500 font-semibold' : 'text-muted-foreground'} font-normal`}>
// // // // //             {titleCharCount}/{titleMaxLength} characters • {titleWordCount} words
// // // // //           </span>
// // // // //         </label>
// // // // //         <div className="relative">
// // // // //           <Input
// // // // //             value={formData.title}
// // // // //             onChange={handleTitleChange}
// // // // //             placeholder="News headline"
// // // // //             required
// // // // //             maxLength={titleMaxLength}
// // // // //             className="pr-20"
// // // // //           />
// // // // //           {titleCharCount >= titleMaxLength && (
// // // // //             <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // //               <span className="text-xs text-red-500 font-semibold">Max reached</span>
// // // // //             </div>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>
// // // // //       <div className="space-y-2">
// // // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // // //           <span>Short Description *</span>
// // // // //           <span className={`text-xs ${shortDescCharCount >= shortDescriptionMaxLength ? 'text-red-500 font-semibold' : 'text-muted-foreground'} font-normal`}>
// // // // //             {shortDescCharCount}/{shortDescriptionMaxLength} characters • {shortDescWordCount} words
// // // // //           </span>
// // // // //         </label>
// // // // //         <div className="relative">
// // // // //           <Textarea
// // // // //             value={formData.short_description}
// // // // //             onChange={handleShortDescriptionChange}
// // // // //             placeholder="Brief summary"
// // // // //             rows={2}
// // // // //             required
// // // // //             maxLength={shortDescriptionMaxLength}
// // // // //             className="pr-20 min-h-[80px]"
// // // // //           />
// // // // //           {shortDescCharCount >= shortDescriptionMaxLength && (
// // // // //             <div className="absolute right-3 top-3">
// // // // //               <span className="text-xs text-red-500 font-semibold">Max reached</span>
// // // // //             </div>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>
// // // // //       <div className="space-y-2">
// // // // //         <label className="text-sm font-medium">Long Description</label>
// // // // //         <Textarea
// // // // //           value={formData.long_description}
// // // // //           onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
// // // // //           placeholder="Detailed description (optional)"
// // // // //           rows={3}
// // // // //         />
// // // // //       </div>
// // // // //       <div className="space-y-2">
// // // // //         <label className="text-sm font-medium">Content Type *</label>
// // // // //         <select
// // // // //           value={formData.content_type}
// // // // //           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
// // // // //           className="w-full px-3 py-2 border rounded-md bg-background"
// // // // //           required
// // // // //         >
// // // // //           <option value="text">Text Only</option>
// // // // //           <option value="image">Image</option>
// // // // //           <option value="video">Video</option>
// // // // //         </select>
// // // // //         {editNews && (
// // // // //           <p className="text-xs text-muted-foreground mt-1">
// // // // //             Current type: {formData.content_type}
// // // // //             {formData.content_type === "image" && " (Image)"}
// // // // //             {formData.content_type === "video" && " (Video)"}
// // // // //             {formData.content_type === "text" && " (Text Only)"}
// // // // //           </p>
// // // // //         )}
// // // // //       </div>
// // // // //       {(formData.content_type === "image" || formData.content_type === "video") && (
// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">
// // // // //             {formData.content_type === "image" ? "Upload Image" : "Upload Video"} *
// // // // //           </label>
// // // // //           <MediaUpload
// // // // //             token={token}
// // // // //             mediaType={formData.content_type as "image" | "video"}
// // // // //             onUploadSuccess={(url) => setFormData({ ...formData, content_url: url })}
// // // // //             currentUrl={formData.content_url}
// // // // //           />
// // // // //         </div>
// // // // //       )}
// // // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // // //         {formData.content_type === "text" && (
// // // // //           <div className="space-y-2">
// // // // //             <label className="text-sm font-medium">Content URL</label>
// // // // //             <Input
// // // // //               type="url"
// // // // //               value={formData.content_url}
// // // // //               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
// // // // //               placeholder="https://example.com"
// // // // //             />
// // // // //           </div>
// // // // //         )}
// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">Redirect URL</label>
// // // // //           <Input
// // // // //             type="url"
// // // // //             value={formData.redirect_url}
// // // // //             onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
// // // // //             placeholder="https://example.com"
// // // // //           />
// // // // //         </div>
// // // // //       </div>
// // // // //       <div className="space-y-2">
// // // // //         <label className="text-sm font-medium">Tags (comma-separated)</label>
// // // // //         <Input
// // // // //           value={formData.tags}
// // // // //           onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
// // // // //           placeholder="tag1, tag2, tag3"
// // // // //         />
// // // // //       </div>
// // // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">Latitude</label>
// // // // //           <Input
// // // // //             type="number"
// // // // //             step="any"
// // // // //             value={formData.latitude}
// // // // //             onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
// // // // //             placeholder="e.g., 40.7128"
// // // // //           />
// // // // //         </div>
// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">Longitude</label>
// // // // //           <Input
// // // // //             type="number"
// // // // //             step="any"
// // // // //             value={formData.longitude}
// // // // //             onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
// // // // //             placeholder="e.g., -74.0060"
// // // // //           />
// // // // //         </div>
// // // // //       </div>
// // // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // // //         <label className="flex items-center gap-2">
// // // // //           <input
// // // // //             type="checkbox"
// // // // //             checked={formData.is_active}
// // // // //             onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
// // // // //             className="rounded"
// // // // //           />
// // // // //           <span className="text-sm">Active</span>
// // // // //         </label>
// // // // //         <label className="flex items-center gap-2">
// // // // //           <input
// // // // //             type="checkbox"
// // // // //             checked={formData.is_featured}
// // // // //             onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
// // // // //             className="rounded"
// // // // //           />
// // // // //           <span className="text-sm">Featured</span>
// // // // //         </label>
// // // // //         <label className="flex items-center gap-2">
// // // // //           <input
// // // // //             type="checkbox"
// // // // //             checked={formData.is_breaking}
// // // // //             onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })}
// // // // //             className="rounded"
// // // // //           />
// // // // //           <span className="text-sm">Breaking</span>
// // // // //         </label>
// // // // //         <div className="space-y-2">
// // // // //           <label className="text-sm font-medium">Priority</label>
// // // // //           <Input
// // // // //             type="number"
// // // // //             min="0"
// // // // //             max="10"
// // // // //             step="0.5"
// // // // //             value={formData.priority_score}
// // // // //             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
// // // // //           />
// // // // //         </div>
// // // // //       </div>
// // // // //       <div className="flex gap-2 pt-4">
// // // // //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">
// // // // //           Preview
// // // // //         </Button>
// // // // //         <Button type="submit" disabled={loading} className="flex-1">
// // // // //           {loading ? (editNews ? "Updating..." : "Creating...") : editNews ? "Update News" : "Create News"}
// // // // //         </Button>
// // // // //       </div>
// // // // //       <ContentPreviewModal
// // // // //         open={showPreview}
// // // // //         onClose={() => setShowPreview(false)}
// // // // //         data={{
// // // // //           type: "news",
// // // // //           title: formData.title,
// // // // //           short_description: formData.short_description,
// // // // //           content_url: formData.content_url,
// // // // //           content_type: formData.content_type,
// // // // //           category: formData.category,
// // // // //           is_breaking: formData.is_breaking,
// // // // //           is_featured: formData.is_featured,
// // // // //         }}
// // // // //       />
// // // // //     </form>
// // // // //   )
// // // // // }
// // // // "use client"
// // // // import { useEffect } from "react"
// // // // import { useState } from "react"
// // // // import type React from "react"
// // // // import { Button } from "@/components/ui/button"
// // // // import { Input } from "@/components/ui/input"
// // // // import { Textarea } from "@/components/ui/textarea"
// // // // import { Alert, AlertDescription } from "@/components/ui/alert"
// // // // import MediaUpload from "./media-upload"
// // // // import ContentPreviewModal from "./content-preview-modal"
// // // // const API_BASE = "https://api.clicknbit.in"
// // // // interface NewsFormProps {
// // // //   token: string
// // // //   onSuccess: () => void
// // // //   editNews?: {
// // // //     news_id: string
// // // //     type_id: number
// // // //     title: string
// // // //     short_description: string
// // // //     long_description: string
// // // //     content_url: string
// // // //     content_type: string
// // // //     redirect_url: string
// // // //     tags: string[]
// // // //     category: string
// // // //     latitude: string
// // // //     longitude: string
// // // //     is_active: boolean
// // // //     is_featured: boolean
// // // //     is_breaking: boolean
// // // //     priority_score: number
// // // //     fullscreen?: boolean
// // // //   } | null
// // // //   titleMaxLength?: number
// // // //   shortDescriptionMaxLength?: number
// // // // }
// // // // interface NewsType {
// // // //   type_id: number
// // // //   name: string
// // // //   description: string
// // // // }
// // // // interface Category {
// // // //   id: number
// // // //   category_name: string
// // // //   image: string
// // // // }
// // // // const countWords = (text: string): number => {
// // // //   return text
// // // //     .trim()
// // // //     .split(/\s+/)
// // // //     .filter((word) => word.length > 0).length
// // // // }
// // // // export default function NewsForm({ 
// // // //   token, 
// // // //   onSuccess, 
// // // //   editNews = null,
// // // //   titleMaxLength = 70,
// // // //   shortDescriptionMaxLength = 123
// // // // }: NewsFormProps) {
// // // //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// // // //   const [categories, setCategories] = useState<Category[]>([])
// // // //   const [loading, setLoading] = useState(false)
// // // //   const [error, setError] = useState("")
// // // //   const [warning, setWarning] = useState("")
// // // //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// // // //   const [draftRestored, setDraftRestored] = useState(false)
// // // //   const [formData, setFormData] = useState({
// // // //     type_id: editNews?.type_id.toString() || "",
// // // //     title: editNews?.title || "",
// // // //     short_description: editNews?.short_description || "",
// // // //     long_description: editNews?.long_description || "",
// // // //     content_url: editNews?.content_url || "",
// // // //     content_type: editNews?.content_type || "text",
// // // //     redirect_url: editNews?.redirect_url || "",
// // // //     tags: editNews?.tags?.join(", ") || "",
// // // //     category: Array.isArray(editNews?.category) ? editNews!.category : editNews?.category ? [editNews.category] : [],
// // // //     latitude: editNews?.latitude || "",
// // // //     longitude: editNews?.longitude || "",
// // // //     is_active: editNews?.is_active ?? true,
// // // //     is_featured: editNews?.is_featured ?? false,
// // // //     is_breaking: editNews?.is_breaking ?? false,
// // // //     priority_score: editNews?.priority_score || 0,
// // // //     fullscreen: editNews?.fullscreen ?? false,
// // // //   })
// // // //   const [showPreview, setShowPreview] = useState(false)
// // // //   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)
// // // //   useEffect(() => {
// // // //     const loadDraft = async () => {
// // // //       if (editNews) {
// // // //         console.log("[v0] Editing mode - skipping draft load")
// // // //         setIsLoadingDraft(false)
// // // //         return
// // // //       }
// // // //       try {
// // // //         console.log("[v0] Loading draft from API...")
// // // //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // //           headers: { Authorization: `Bearer ${token}` },
// // // //         })
// // // //         console.log("[v0] Draft load response status:", response.status)
// // // //         if (response.ok) {
// // // //           const data = await response.json()
// // // //           console.log("[v0] Draft data received:", data)
// // // //           const draft = data?.data?.[0] || data
// // // //           console.log("[v0] Extracted draft:", draft)
// // // //           if (draft && draft.title) {
// // // //             console.log("[v0] Restoring draft to form")
// // // //             setFormData({
// // // //               type_id: draft.type_id?.toString() || "",
// // // //               title: draft.title || "",
// // // //               short_description: draft.short_description || "",
// // // //               long_description: draft.long_description || "",
// // // //               content_url: draft.content_url || "",
// // // //               content_type: draft.content_type || "text",
// // // //               redirect_url: draft.redirect_url || "",
// // // //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // // //               category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
// // // //               latitude: draft.latitude || "",
// // // //               longitude: draft.longitude || "",
// // // //               is_active: draft.is_active ?? true,
// // // //               is_featured: draft.is_featured ?? false,
// // // //               is_breaking: draft.is_breaking ?? false,
// // // //               priority_score: draft.priority_score || 0,
// // // //               fullscreen: draft.fullscreen ?? false,
// // // //             })
// // // //             setDraftRestored(true)
// // // //             console.log("[v0] Draft restored successfully")
// // // //           } else {
// // // //             console.log("[v0] No draft to restore (empty or no title)")
// // // //           }
// // // //         }
// // // //       } catch (err) {
// // // //         console.error("[v0] Failed to load draft:", err)
// // // //       } finally {
// // // //         setIsLoadingDraft(false)
// // // //       }
// // // //     }
// // // //     loadDraft()
// // // //   }, [token, editNews])
// // // //   // Effect to handle content_type from editNews
// // // //   useEffect(() => {
// // // //     if (editNews && !initialContentTypeSet) {
// // // //       console.log("[v0] Setting content_type from editNews:", editNews.content_type)
// // // //       // Auto-select content_type based on editNews
// // // //       if (editNews.content_type) {
// // // //         setFormData(prev => ({
// // // //           ...prev,
// // // //           content_type: editNews.content_type
// // // //         }))
// // // //         setInitialContentTypeSet(true)
// // // //       }
// // // //     }
// // // //   }, [editNews, initialContentTypeSet])
// // // //   // Effect to update warnings when title or description changes
// // // //   useEffect(() => {
// // // //     const warnings = []
// // // //     if (formData.title.length > titleMaxLength) {
// // // //       warnings.push(`Title exceeds ${titleMaxLength} characters by ${formData.title.length - titleMaxLength} characters`)
// // // //     }
// // // //     if (formData.short_description.length > shortDescriptionMaxLength) {
// // // //       warnings.push(`Short description exceeds ${shortDescriptionMaxLength} characters by ${formData.short_description.length - shortDescriptionMaxLength} characters`)
// // // //     }
// // // //     if (warnings.length > 0) {
// // // //       setWarning(warnings.join(". "))
// // // //     } else {
// // // //       setWarning("")
// // // //     }
// // // //   }, [formData.title, formData.short_description, titleMaxLength, shortDescriptionMaxLength])
// // // //   const autosave = async (data: typeof formData) => {
// // // //     if (editNews) {
// // // //       console.log("[v0] Editing mode - skipping autosave")
// // // //       return
// // // //     }
// // // //     console.log("[v0] Autosave triggered")
// // // //     console.log("[v0] Current form data:", data)
// // // //     try {
// // // //       let geoPoint = null
// // // //       if (data.latitude && data.longitude) {
// // // //         const lat = Number.parseFloat(data.latitude)
// // // //         const lon = Number.parseFloat(data.longitude)
// // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // //           geoPoint = `POINT(${lon} ${lat})`
// // // //         }
// // // //       }
// // // //       const payload = {
// // // //         type_id: data.type_id ? Number.parseInt(data.type_id) : null,
// // // //         title: data.title,
// // // //         short_description: data.short_description,
// // // //         long_description: data.long_description,
// // // //         content_url: data.content_url,
// // // //         content_type: data.content_type,
// // // //         redirect_url: data.redirect_url,
// // // //         tags: data.tags
// // // //           .split(",")
// // // //           .map((t) => t.trim())
// // // //           .filter((t) => t),
// // // //         category: Array.isArray(data.category) ? data.category : data.category ? [data.category] : [],
// // // //         geo_point: geoPoint,
// // // //         is_active: data.is_active,
// // // //         is_featured: data.is_featured,
// // // //         is_breaking: data.is_breaking,
// // // //         priority_score: Number.parseFloat(data.priority_score.toString()) || 0,
// // // //         fullscreen: data.fullscreen,
// // // //       }
// // // //       console.log("[v0] Checking if draft exists...")
// // // //       const checkResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // //         headers: { Authorization: `Bearer ${token}` },
// // // //       })
// // // //       console.log("[v0] Check response status:", checkResponse.status)
// // // //       const checkData = checkResponse.ok ? await checkResponse.json() : null
// // // //       console.log("[v0] Full check data:", checkData)
// // // //       const draftRecord = checkData?.data?.[0] || checkData
// // // //       const draftExists = draftRecord?.news_id || draftRecord?.admin_id
// // // //       console.log(
// // // //         "[v0] Draft exists:",
// // // //         !!draftExists,
// // // //         "- news_id:",
// // // //         draftRecord?.news_id,
// // // //         "admin_id:",
// // // //         draftRecord?.admin_id,
// // // //       )
// // // //       const method = draftExists ? "PATCH" : "POST"
// // // //       console.log("[v0] Using method:", method)
// // // //       // Helper: decide whether a payload value is meaningful and should override the draft
// // // //       const isMeaningful = (v: any) => {
// // // //         if (v === null || v === undefined) return false
// // // //         if (typeof v === "string") return v.trim() !== ""
// // // //         if (Array.isArray(v)) return v.length > 0
// // // //         // numbers (including 0) and booleans (including false) are meaningful
// // // //         return true
// // // //       }
// // // //       // Build the final payload. For PATCH we merge draft with only the meaningful
// // // //       // values from the current payload to avoid clearing existing draft fields.
// // // //       let finalPayload: any = payload
// // // //       if (method === "PATCH" && draftRecord) {
// // // //         const payloadFiltered: any = {}
// // // //         for (const k of Object.keys(payload)) {
// // // //           if (isMeaningful((payload as any)[k])) {
// // // //             payloadFiltered[k] = (payload as any)[k]
// // // //           }
// // // //         }
// // // //         const merged = { ...draftRecord, ...payloadFiltered }
// // // //         // strip metadata fields that the autosave endpoint doesn't need/won't accept
// // // //         const { news_id, admin_id, created_at, updated_at, expires_at, relevance_expires_at, ...cleaned } = merged
// // // //         finalPayload = cleaned
// // // //         // Also check if the merged payload actually changes anything compared to draft
// // // //         const draftClean: any = {}
// // // //         for (const k of Object.keys(cleaned)) {
// // // //           draftClean[k] = (draftRecord as any)[k]
// // // //         }
// // // //         if (JSON.stringify(draftClean) === JSON.stringify(cleaned)) {
// // // //           console.log('[v0] No meaningful changes detected vs draft — skipping autosave PATCH')
// // // //           return
// // // //         }
// // // //       }
// // // //       console.log("[v0] Autosave payload:", finalPayload)
// // // //       const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // // //         method,
// // // //         headers: {
// // // //           "Content-Type": "application/json",
// // // //           Authorization: `Bearer ${token}`,
// // // //         },
// // // //         body: JSON.stringify(finalPayload),
// // // //       })
// // // //       console.log("[v0] Autosave response status:", response.status)
// // // //       if (response.ok) {
// // // //         const result = await response.json()
// // // //         console.log("[v0] Autosave successful:", result)
// // // //       } else {
// // // //         const errorText = await response.text()
// // // //         console.error("[v0] Autosave failed:", errorText)
// // // //       }
// // // //     } catch (err) {
// // // //       console.error("[v0] Autosave error:", err)
// // // //     }
// // // //   }
// // // //   useEffect(() => {
// // // //     if (isLoadingDraft || editNews) {
// // // //       console.log("[v0] Skipping autosave setup - isLoadingDraft:", isLoadingDraft, "editNews:", !!editNews)
// // // //       return
// // // //     }
// // // //     console.log("[v0] Form data changed, setting up autosave timer")
// // // //     const timer = setTimeout(() => {
// // // //       console.log("[v0] Autosave timer fired")
// // // //       autosave(formData)
// // // //     }, 1000)
// // // //     return () => {
// // // //       clearTimeout(timer)
// // // //     }
// // // //   }, [formData, isLoadingDraft, editNews])
// // // //   useEffect(() => {
// // // //     if (editNews) {
// // // //       console.log("[v0] Setting editNews data to form")
// // // //         setFormData({
// // // //         type_id: editNews.type_id.toString(),
// // // //         title: editNews.title,
// // // //         short_description: editNews.short_description,
// // // //         long_description: editNews.long_description,
// // // //         content_url: editNews.content_url,
// // // //         content_type: editNews.content_type,
// // // //         redirect_url: editNews.redirect_url,
// // // //         tags: editNews.tags.join(", "),
// // // //         category: Array.isArray(editNews.category) ? editNews.category : editNews.category ? [editNews.category] : [],
// // // //         latitude: editNews.latitude,
// // // //         longitude: editNews.longitude,
// // // //         is_active: editNews.is_active,
// // // //         is_featured: editNews.is_featured,
// // // //         is_breaking: editNews.is_breaking,
// // // //         priority_score: editNews.priority_score,
// // // //         fullscreen: editNews.fullscreen ?? false,
// // // //       })
// // // //     }
// // // //   }, [editNews])
// // // //   useEffect(() => {
// // // //     const fetchNewsTypes = async () => {
// // // //       try {
// // // //         const response = await fetch(`${API_BASE}/api/news-types`, {
// // // //           headers: { Authorization: `Bearer ${token}` },
// // // //         })
// // // //         const data = await response.json()
// // // //         setNewsTypes(Array.isArray(data) ? data : data.data || [])
// // // //       } catch (err) {
// // // //         console.error("Failed to fetch news types:", err)
// // // //       }
// // // //     }
// // // //     const fetchCategories = async () => {
// // // //       try {
// // // //         const response = await fetch(`${API_BASE}/api/categories`, {})
// // // //         const data = await response.json()
// // // //         setCategories(Array.isArray(data) ? data : data.data || [])
// // // //       } catch (err) {
// // // //         console.error("Failed to fetch categories:", err)
// // // //       }
// // // //     }
// // // //     fetchNewsTypes()
// // // //     fetchCategories()
// // // //   }, [token])
// // // //   const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// // // //     setFormData({ ...formData, title: e.target.value })
// // // //   }
// // // //   const handleShortDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
// // // //     setFormData({ ...formData, short_description: e.target.value })
// // // //   }
// // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // //     e.preventDefault()
// // // //     setError("")
// // // //     setLoading(true)
// // // //     try {
// // // //       if (!formData.type_id) {
// // // //         throw new Error("Format ID is required")
// // // //       }
// // // //       if (!formData.title.trim()) {
// // // //         throw new Error("Title is required")
// // // //       }
// // // //       // Don't block submission for length warnings, just show them
// // // //       if (formData.title.length > titleMaxLength) {
// // // //         console.warn(`Title exceeds ${titleMaxLength} characters: ${formData.title.length}`)
// // // //       }
// // // //       if (formData.short_description.length > shortDescriptionMaxLength) {
// // // //         console.warn(`Short description exceeds ${shortDescriptionMaxLength} characters: ${formData.short_description.length}`)
// // // //       }
// // // //       if ((formData.content_type === "image" || formData.content_type === "video") && !formData.content_url) {
// // // //         throw new Error("Media is required")
// // // //       }
// // // //       let geoPoint = null
// // // //       if (formData.latitude && formData.longitude) {
// // // //         const lat = Number.parseFloat(formData.latitude)
// // // //         const lon = Number.parseFloat(formData.longitude)
// // // //         if (!isNaN(lat) && !isNaN(lon)) {
// // // //           geoPoint = `POINT(${lon} ${lat})`
// // // //         }
// // // //       }
// // // //       const payload = {
// // // //         ...formData,
// // // //         type_id: Number.parseInt(formData.type_id),
// // // //         tags: formData.tags.split(",").map((t) => t.trim()),
// // // //         priority_score: Number.parseFloat(formData.priority_score.toString()),
// // // //         geo_point: geoPoint,
// // // //       }
// // // //       delete (payload as any).latitude
// // // //       delete (payload as any).longitude
// // // //       const url = editNews ? `${API_BASE}/api/news/${editNews.news_id}` : `${API_BASE}/api/news`
// // // //       const method = editNews ? "PUT" : "POST"
// // // //       console.log("[v0] Submitting news with method:", method)
// // // //       console.log("[v0] Submission payload:", payload)
// // // //       const response = await fetch(url, {
// // // //         method,
// // // //         headers: {
// // // //           "Content-Type": "application/json",
// // // //           Authorization: `Bearer ${token}`,
// // // //         },
// // // //         body: JSON.stringify(payload),
// // // //       })
// // // //       console.log("[v0] Submission response status:", response.status)
// // // //       if (!response.ok) {
// // // //         const data = await response.json()
// // // //         throw new Error(data.message || `Failed to ${editNews ? "update" : "create"} news`)
// // // //       }
// // // //       if (!editNews) {
// // // //         console.log("[v0] Deleting autosave draft...")
// // // //         try {
// // // //           const deleteResponse = await fetch(`${API_BASE}/api/autosave/news`, {
// // // //             method: "DELETE",
// // // //             headers: { Authorization: `Bearer ${token}` },
// // // //           })
// // // //           console.log("[v0] Draft delete response status:", deleteResponse.status)
// // // //         } catch (err) {
// // // //           console.error("[v0] Failed to delete draft:", err)
// // // //         }
// // // //       }
// // // //       console.log("[v0] News submission successful")
// // // //       onSuccess()
// // // //     } catch (err) {
// // // //       console.error("[v0] Submission error:", err)
// // // //       setError(err instanceof Error ? err.message : "An error occurred")
// // // //     } finally {
// // // //       setLoading(false)
// // // //     }
// // // //   }
// // // //   const titleWordCount = countWords(formData.title)
// // // //   const shortDescWordCount = countWords(formData.short_description)
// // // //   const titleCharCount = formData.title.length
// // // //   const shortDescCharCount = formData.short_description.length
// // // //   // if (isLoadingDraft) {
// // // //   //   return (
// // // //   //     <div className="flex items-center justify-center p-8">
// // // //   //       <div className="text-sm text-muted-foreground">Loading...</div>
// // // //   //     </div>
// // // //   //   )
// // // //   // }
// // // //   if (isLoadingDraft) {
// // // //     return (
// // // //       <div className="flex items-center justify-center min-h-screen bg-background">
// // // //         <div className="text-center">
// // // //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
// // // //           <p className="text-muted-foreground">Loading...</p>
// // // //         </div>
// // // //       </div>
// // // //     )
// // // //   }
// // // //   return (
// // // //     <form onSubmit={handleSubmit} className="space-y-4">
// // // //       {error && (
// // // //         <Alert variant="destructive">
// // // //           <AlertDescription>{error}</AlertDescription>
// // // //         </Alert>
// // // //       )}
// // // //       {/* {warning && (
// // // //         <Alert variant="warning" className="bg-yellow-50 border-yellow-200">
// // // //           <AlertDescription className="text-yellow-800">
// // // //             {warning}
// // // //           </AlertDescription>
// // // //         </Alert>
// // // //       )} */}
// // // //       {draftRestored && !editNews && (
// // // //         <Alert>
// // // //           <AlertDescription>Draft restored from autosave</AlertDescription>
// // // //         </Alert>
// // // //       )}
// // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">News Type *</label>
// // // //           <select
// // // //             value={formData.type_id}
// // // //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // //             required
// // // //           >
// // // //             <option value="">Select a type</option>
// // // //             {newsTypes.map((type) => (
// // // //               <option key={type.type_id} value={type.type_id}>
// // // //                 {type.name}
// // // //               </option>
// // // //             ))}
// // // //           </select>
// // // //         </div>
// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">Category *</label>
// // // //           <select
// // // //             multiple
// // // //             value={formData.category}
// // // //             onChange={(e) => {
// // // //               const vals = Array.from(e.target.selectedOptions).map((o) => o.value).filter((v) => v !== "")
// // // //               setFormData({ ...formData, category: vals })
// // // //             }}
// // // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // // //             required
// // // //           >
// // // //             {categories
// // // //               .filter((cat) => cat?.category_name)
// // // //               .map((cat) => (
// // // //                 <option key={cat.id} value={cat.category_name}>
// // // //                   {cat.category_name?.charAt(0).toUpperCase() + cat.category_name?.slice(1)}
// // // //                 </option>
// // // //               ))}
// // // //           </select>
// // // //         </div>
// // // //       </div>
// // // //       <div className="space-y-2">
// // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // //           <span>Title *</span>
// // // //           <span className={`text-xs ${titleCharCount > titleMaxLength ? 'text-yellow-600 font-semibold' : 'text-muted-foreground'} font-normal`}>
// // // //             {titleCharCount}/{titleMaxLength} characters • {titleWordCount} words
// // // //             {titleCharCount > titleMaxLength && ' (Exceeded)'}
// // // //           </span>
// // // //         </label>
// // // //         <div className="relative">
// // // //           <Input
// // // //             value={formData.title}
// // // //             onChange={handleTitleChange}
// // // //             placeholder="News headline"
// // // //             required
// // // //             className={`pr-20 ${titleCharCount > titleMaxLength ? 'border-yellow-500 focus-visible:ring-yellow-500' : ''}`}
// // // //           />
// // // //           {titleCharCount > titleMaxLength && (
// // // //             <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // //               <span className="text-xs text-yellow-600 font-semibold">⚠ Warning</span>
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       </div>
// // // //       <div className="space-y-2">
// // // //         <label className="text-sm font-medium flex items-center justify-between">
// // // //           <span>Short Description *</span>
// // // //           <span className={`text-xs ${shortDescCharCount > shortDescriptionMaxLength ? 'text-yellow-600 font-semibold' : 'text-muted-foreground'} font-normal`}>
// // // //             {shortDescCharCount}/{shortDescriptionMaxLength} characters • {shortDescWordCount} words
// // // //             {shortDescCharCount > shortDescriptionMaxLength && ' (Exceeded)'}
// // // //           </span>
// // // //         </label>
// // // //         <div className="relative">
// // // //           <Textarea
// // // //             value={formData.short_description}
// // // //             onChange={handleShortDescriptionChange}
// // // //             placeholder="Brief summary"
// // // //             rows={2}
// // // //             required
// // // //             className={`pr-20 min-h-[80px] ${shortDescCharCount > shortDescriptionMaxLength ? 'border-yellow-500 focus-visible:ring-yellow-500' : ''}`}
// // // //           />
// // // //           {shortDescCharCount > shortDescriptionMaxLength && (
// // // //             <div className="absolute right-3 top-3">
// // // //               <span className="text-xs text-yellow-600 font-semibold">⚠ Warning</span>
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       </div>
// // // //       <div className="space-y-2">
// // // //         <label className="text-sm font-medium">Long Description</label>
// // // //         <Textarea
// // // //           value={formData.long_description}
// // // //           onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
// // // //           placeholder="Detailed description (optional)"
// // // //           rows={3}
// // // //         />
// // // //       </div>
// // // //       <div className="space-y-2">
// // // //         <label className="text-sm font-medium">Content Type *</label>
// // // //         <select
// // // //           value={formData.content_type}
// // // //           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
// // // //           className="w-full px-3 py-2 border rounded-md bg-background"
// // // //           required
// // // //         >
// // // //           <option value="text">Text Only</option>
// // // //           <option value="image">Image</option>
// // // //           <option value="video">Video</option>
// // // //         </select>
// // // //         {editNews && (
// // // //           <p className="text-xs text-muted-foreground mt-1">
// // // //             Current type: {formData.content_type}
// // // //             {formData.content_type === "image" && " (Image)"}
// // // //             {formData.content_type === "video" && " (Video)"}
// // // //             {formData.content_type === "text" && " (Text Only)"}
// // // //           </p>
// // // //         )}
// // // //       </div>
// // // //       {(formData.content_type === "image" || formData.content_type === "video") && (
// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">
// // // //             {formData.content_type === "image" ? "Upload Image" : "Upload Video"} *
// // // //           </label>
// // // //           <MediaUpload
// // // //             token={token}
// // // //             mediaType={formData.content_type as "image" | "video"}
// // // //             onUploadSuccess={(url) => setFormData({ ...formData, content_url: url })}
// // // //             currentUrl={formData.content_url}
// // // //           />
// // // //         </div>
// // // //       )}
// // // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // //         {formData.content_type === "text" && (
// // // //           <div className="space-y-2">
// // // //             <label className="text-sm font-medium">Content URL</label>
// // // //             <Input
// // // //               type="url"
// // // //               value={formData.content_url}
// // // //               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
// // // //               placeholder="https://example.com"
// // // //             />
// // // //           </div>
// // // //         )}
// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">Redirect URL</label>
// // // //           <Input
// // // //             type="url"
// // // //             value={formData.redirect_url}
// // // //             onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
// // // //             placeholder="https://example.com"
// // // //           />
// // // //         </div>
// // // //       </div>
// // // //       <div className="space-y-2">
// // // //         <label className="text-sm font-medium">Tags (comma-separated)</label>
// // // //         <Input
// // // //           value={formData.tags}
// // // //           onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
// // // //           placeholder="tag1, tag2, tag3"
// // // //         />
// // // //       </div>
// // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">Latitude</label>
// // // //           <Input
// // // //             type="number"
// // // //             step="any"
// // // //             value={formData.latitude}
// // // //             onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
// // // //             placeholder="e.g., 40.7128"
// // // //           />
// // // //         </div>
// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">Longitude</label>
// // // //           <Input
// // // //             type="number"
// // // //             step="any"
// // // //             value={formData.longitude}
// // // //             onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
// // // //             placeholder="e.g., -74.0060"
// // // //           />
// // // //         </div>
// // // //       </div>
// // // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// // // //         <label className="flex items-center gap-2">
// // // //           <input
// // // //             type="checkbox"
// // // //             checked={formData.is_active}
// // // //             onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
// // // //             className="rounded"
// // // //           />
// // // //           <span className="text-sm">Active</span>
// // // //         </label>
// // // //         <label className="flex items-center gap-2">
// // // //           <input
// // // //             type="checkbox"
// // // //             checked={formData.is_featured}
// // // //             onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
// // // //             className="rounded"
// // // //           />
// // // //           <span className="text-sm">Featured</span>
// // // //         </label>
// // // //         <label className="flex items-center gap-2">
// // // //           <input
// // // //             type="checkbox"
// // // //             checked={formData.is_breaking}
// // // //             onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })}
// // // //             className="rounded"
// // // //           />
// // // //           <span className="text-sm">Breaking</span>
// // // //         </label>
// // // //         <label className="flex items-center gap-2">
// // // //           <input
// // // //             type="checkbox"
// // // //             checked={formData.fullscreen}
// // // //             onChange={(e) => setFormData({ ...formData, fullscreen: e.target.checked })}
// // // //             className="rounded"
// // // //           />
// // // //           <span className="text-sm">Fullscreen</span>
// // // //         </label>
// // // //         <div className="space-y-2">
// // // //           <label className="text-sm font-medium">Priority</label>
// // // //           <Input
// // // //             type="number"
// // // //             min="0"
// // // //             max="10"
// // // //             step="0.5"
// // // //             value={formData.priority_score}
// // // //             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
// // // //           />
// // // //         </div>
// // // //       </div>
// // // //       <div className="flex gap-2 pt-4">
// // // //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">
// // // //           Preview
// // // //         </Button>
// // // //         <Button type="submit" disabled={loading} className="flex-1">
// // // //           {loading ? (editNews ? "Updating..." : "Creating...") : editNews ? "Update News" : "Create News"}
// // // //         </Button>
// // // //       </div>
// // // //       <ContentPreviewModal
// // // //         open={showPreview}
// // // //         onClose={() => setShowPreview(false)}
// // // //         data={{
// // // //           type: "news",
// // // //           title: formData.title,
// // // //           short_description: formData.short_description,
// // // //           content_url: formData.content_url,
// // // //           content_type: formData.content_type,
// // // //           category: formData.category,
// // // //           is_breaking: formData.is_breaking,
// // // //           is_featured: formData.is_featured,
// // // //         }}
// // // //       />
// // // //     </form>
// // // //   )
// // // // }
// // // "use client"
// // // import { useEffect, useState } from "react"
// // // import type React from "react"
// // // import { Button } from "@/components/ui/button"
// // // import { Input } from "@/components/ui/input"
// // // import { Textarea } from "@/components/ui/textarea"
// // // import { Alert, AlertDescription } from "@/components/ui/alert"
// // // import MediaUpload from "./media-upload"
// // // import ContentPreviewModal from "./content-preview-modal"
// // // // Import the new components
// // // import DualCropper from "./DualCropper"
// // // import VideoThumbnailPicker from "./VideoThumbnailPicker"
// // // import { getCroppedImage } from "./cropUtils"
// // // const API_BASE = "https://api.clicknbit.in"
// // // // interface NewsFormProps {
// // // //   token: string
// // // //   onSuccess: () => void
// // // //   editNews?: {
// // // //     news_id: string
// // // //     type_id: number
// // // //     title: string
// // // //     short_description: string
// // // //     long_description: string
// // // //     content_url: string
// // // //     content_type: string
// // // //     redirect_url: string
// // // //     tags: string[]
// // // //     category: string
// // // //     latitude: string
// // // //     longitude: string
// // // //     is_active: boolean
// // // //     is_featured: boolean
// // // //     is_breaking: boolean
// // // //     priority_score: number
// // // //     fullscreen?: boolean
// // // //   } | null
// // // //   titleMaxLength?: number
// // // //   shortDescriptionMaxLength?: number
// // // // }
// // // interface NewsFormProps {
// // //   token: string
// // //   onSuccess: () => void
// // //   editNews?: {
// // //     news_id: string
// // //     type_id: number
// // //     title: string
// // //     short_description: string
// // //     long_description: string
// // //     content_url: string
// // //     content_type: string
// // //     redirect_url: string
// // //     tags: string[]
// // //     category: string
// // //     latitude: string
// // //     longitude: string
// // //     is_active: boolean
// // //     is_featured: boolean
// // //     is_breaking: boolean
// // //     priority_score: number
// // //     fullscreen?: boolean
// // //     // FIX: Add these mandatory keys
// // //     vertical_content_url?: string
// // //     square_content_url?: string
// // //     compressed_content_url?: string
// // //   } | null
// // //   titleMaxLength?: number
// // //   shortDescriptionMaxLength?: number
// // // }
// // // interface NewsType {
// // //   type_id: number
// // //   name: string
// // //   description: string
// // // }
// // // interface Category {
// // //   id: number
// // //   category_name: string
// // //   image: string
// // // }
// // // const countWords = (text: string): number => {
// // //   return text.trim().split(/\s+/).filter((word) => word.length > 0).length
// // // }
// // // export default function NewsForm({ 
// // //   token, 
// // //   onSuccess, 
// // //   editNews = null,
// // //   titleMaxLength = 70,
// // //   shortDescriptionMaxLength = 123
// // // }: NewsFormProps) {
// // //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// // //   const [categories, setCategories] = useState<Category[]>([])
// // //   const [loading, setLoading] = useState(false)
// // //   const [error, setError] = useState("")
// // //   const [warning, setWarning] = useState("")
// // //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// // //   const [draftRestored, setDraftRestored] = useState(false)
// // //   // --- NEW STATES FOR UPDATED DUAL CROPPING (Vertical & Horizontal) ---
// // //   const [showImageCrop, setShowImageCrop] = useState(false)
// // //   const [showVideoPicker, setShowVideoPicker] = useState(false)
// // //   const [tempMediaUrl, setTempMediaUrl] = useState<string | null>(null)
// // //   const [formData, setFormData] = useState({
// // //     type_id: editNews?.type_id.toString() || "",
// // //     title: editNews?.title || "",
// // //     short_description: editNews?.short_description || "",
// // //     long_description: editNews?.long_description || "",
// // //     content_url: editNews?.content_url || "",
// // //     content_type: editNews?.content_type || "text",
// // //     redirect_url: editNews?.redirect_url || "",
// // //     tags: editNews?.tags?.join(", ") || "",
// // //     category: Array.isArray(editNews?.category) ? editNews!.category : editNews?.category ? [editNews.category] : [],
// // //     latitude: editNews?.latitude || "",
// // //     longitude: editNews?.longitude || "",
// // //     is_active: editNews?.is_active ?? true,
// // //     is_featured: editNews?.is_featured ?? false,
// // //     is_breaking: editNews?.is_breaking ?? false,
// // //     priority_score: editNews?.priority_score || 0,
// // //     fullscreen: editNews?.fullscreen ?? false,
// // //    vertical_content_url: "",   // 9:16 Original
// // //     square_content_url: "",     // 1:1 Square
// // //     compressed_content_url: "", // 10x10 Compressed
// // //   })
// // //   const [showPreview, setShowPreview] = useState(false)
// // //   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)
// // //   // useEffect(() => {
// // //   //   const loadDraft = async () => {
// // //   //     if (editNews) {
// // //   //       setIsLoadingDraft(false)
// // //   //       return
// // //   //     }
// // //   //     try {
// // //   //       const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // //   //         headers: { Authorization: `Bearer ${token}` },
// // //   //       })
// // //   //       if (response.ok) {
// // //   //         const data = await response.json()
// // //   //         const draft = data?.data?.[0] || data
// // //   //         if (draft && draft.title) {
// // //   //           setFormData(prev => ({
// // //   //             ...prev,
// // //   //             ...draft,
// // //   //             type_id: draft.type_id?.toString() || "",
// // //   //             tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // //   //             category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
// // //   //           }))
// // //   //           setDraftRestored(true)
// // //   //         }
// // //   //       }
// // //   //     } catch (err) {
// // //   //       console.error("Failed to load draft:", err)
// // //   //     } finally {
// // //   //       setIsLoadingDraft(false)
// // //   //     }
// // //   //   }
// // //   //   loadDraft()
// // //   // }, [token, editNews])
// // // // Clear thumbnails if user switches back to "text" mode
// // // // Effect to auto-select "image" if type_id is "1"
// // // useEffect(() => {
// // //   if (formData.type_id === "1") {
// // //     setFormData(prev => ({ ...prev, content_type: "image" }));
// // //   }
// // // }, [formData.type_id]);
// // // useEffect(() => {
// // //     const loadData = async () => {
// // //       if (editNews) {
// // //         setFormData((prev) => ({
// // //           ...prev,
// // //           ...editNews,
// // //           type_id: editNews.type_id.toString(),
// // //           tags: editNews.tags?.join(", ") || "",
// // //           category: Array.isArray(editNews.category) ? editNews.category : editNews.category ? [editNews.category] : [],
// // //           vertical_content_url: (editNews as any).vertical_content_url || editNews.content_url || "",
// // //           square_content_url: (editNews as any).square_content_url || "",
// // //           compressed_content_url: (editNews as any).compressed_content_url || "",
// // //           vertical_thumb: (editNews as any).vertical_content_url || editNews.content_url || "",
// // //           horizontal_thumb: (editNews as any).square_content_url || ""
// // //         }));
// // //         setInitialContentTypeSet(true);
// // //         setIsLoadingDraft(false);
// // //         return;
// // //       }
// // //       try {
// // //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// // //           headers: { Authorization: `Bearer ${token}` },
// // //         });
// // //         if (response.ok) {
// // //           const data = await response.json();
// // //           const draft = data?.data?.[0] || data;
// // //           if (draft && draft.title) {
// // //             setFormData((prev) => ({
// // //               ...prev,
// // //               ...draft,
// // //               type_id: draft.type_id?.toString() || "",
// // //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// // //               category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
// // //             }));
// // //             setDraftRestored(true);
// // //           }
// // //         }
// // //       } catch (err) {
// // //         console.error("Failed to load draft:", err);
// // //       } finally {
// // //         setIsLoadingDraft(false);
// // //       }
// // //     };
// // //     loadData();
// // //   }, [token, editNews]);
// // // useEffect(() => {
// // //     if (formData.content_type === "text") {
// // //       setFormData(prev => ({
// // //         ...prev,
// // //         vertical_thumb: "",
// // //         horizontal_thumb: "",
// // //         content_url: ""
// // //       }))
// // //     }
// // //   }, [formData.content_type])
// // //   useEffect(() => {
// // //     if (editNews && !initialContentTypeSet) {
// // //       if (editNews.content_type) {
// // //         setFormData(prev => ({ ...prev, content_type: editNews.content_type }))
// // //         setInitialContentTypeSet(true)
// // //       }
// // //     }
// // //   }, [editNews, initialContentTypeSet])
// // //   useEffect(() => {
// // //     const fetchMetadata = async () => {
// // //       try {
// // //         const [typesRes, catsRes] = await Promise.all([
// // //           fetch(`${API_BASE}/api/news-types`, { headers: { Authorization: `Bearer ${token}` } }),
// // //           fetch(`${API_BASE}/api/categories`)
// // //         ])
// // //         const typesData = await typesRes.json()
// // //         const catsData = await catsRes.json()
// // //         setNewsTypes(Array.isArray(typesData) ? typesData : typesData.data || [])
// // //         setCategories(Array.isArray(catsData) ? catsData : catsData.data || [])
// // //       } catch (err) {
// // //         console.error("Metadata fetch error:", err)
// // //       }
// // //     }
// // //     fetchMetadata()
// // //   }, [token])
// // //   // // --- UPDATED DUAL MEDIA HANDLERS ---
// // //   // const handleMediaUpload = (url: string) => {
// // //   //   setTempMediaUrl(url)
// // //   //   if (formData.content_type === "image") {
// // //   //     setShowImageCrop(true)
// // //   //   } else if (formData.content_type === "video") {
// // //   //     setShowVideoPicker(true)
// // //   //   }
// // //   // }
// // //   // const onCropComplete = ({ vertical, horizontal }: any) => {
// // //   //   setFormData(prev => ({
// // //   //     ...prev,
// // //   //     content_url: tempMediaUrl || prev.content_url,
// // //   //     vertical_thumb: vertical.url,   // 9:16 URL
// // //   //     horizontal_thumb: horizontal.url // 16:9 URL
// // //   //   }))
// // //   //   setShowImageCrop(false)
// // //   //   setShowVideoPicker(false)
// // //   // }
// // //   // Inside NewsForm.tsx
// // // // const handleMediaUpload = (url: string) => {
// // // //   // url here is the local blob/preview URL from MediaUpload
// // // //   setTempMediaUrl(url);
// // // //   if (formData.content_type === "image") {
// // // //     setShowImageCrop(true);
// // // //   } else if (formData.content_type === "video") {
// // // //     setShowVideoPicker(true);
// // // //   }
// // // // };
// // // const handleMediaUpload = (url: string) => {
// // //   setTempMediaUrl(url);
// // //   // IMMEDIATELY update formData so the video URL is not lost
// // //   setFormData(prev => ({
// // //     ...prev,
// // //     content_url: url 
// // //   }));
// // //   if (formData.content_type === "image") {
// // //     setShowImageCrop(true);
// // //   } else if (formData.content_type === "video") {
// // //     setShowVideoPicker(true);
// // //   }
// // // };
// // // // const onCropComplete = async ({ vertical, horizontal }: any) => {
// // // //   setLoading(true);
// // // //   setError("");
// // // //   try {
// // // //     // Generate the 10x10px, 20% quality compressed version from the vertical crop as requested
// // // //     const compressedResult: any = await getCroppedImage(tempMediaUrl!, vertical.pixelCrop, { 
// // // //       maxWidth: 10, 
// // // //       maxHeight: 10, 
// // // //       quality: 0.2 
// // // //     });
// // // //     // Prepare 3 separate uploads with specific folder fields
// // // //     const vFormData = new FormData();
// // // //     vFormData.append("image", vertical.file);
// // // //     vFormData.append("folder", "images/original"); // For vertical
// // // //     const sFormData = new FormData();
// // // //     sFormData.append("image", horizontal.file);
// // // //     sFormData.append("folder", "images/square"); // For square
// // // //     const cFormData = new FormData();
// // // //     cFormData.append("image", compressedResult.file);
// // // //     cFormData.append("folder", "images/compressed"); // For compressed version
// // // //     // Parallel upload to the upload API
// // // //     const [vRes, sRes, cRes] = await Promise.all([
// // // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: vFormData }),
// // // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: sFormData }),
// // // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: cFormData })
// // // //     ]);
// // // //     if (!vRes.ok || !sRes.ok || !cRes.ok) throw new Error("Image upload failed");
// // // //     const [vJson, sJson, cJson] = await Promise.all([vRes.json(), sRes.json(), cRes.json()]);
// // // //     // Store the exact keys required for the news create/edit API
// // // //     setFormData(prev => ({
// // // //       ...prev,
// // // //       vertical_content_url: vJson.data?.url || vJson.url,
// // // //       square_content_url: sJson.data?.url || sJson.url,
// // // //       compressed_content_url: cJson.data?.url || cJson.url,
// // // //       // Fallback for UI previews
// // // //       vertical_thumb: vJson.data?.url || vJson.url,
// // // //       horizontal_thumb: sJson.data?.url || sJson.url,
// // // //       content_url: prev.content_type === "image" ? (vJson.data?.url || vJson.url) : prev.content_url
// // // //     }));
// // // //   } catch (err) {
// // // //     setError("Failed to process and upload images.");
// // // //   } finally {
// // // //     setLoading(false);
// // // //     setShowImageCrop(false);
// // // //   }
// // // // };
// // // // const handleSubmit = async (e: React.FormEvent) => {
// // // //   e.preventDefault();
// // // //   setLoading(true);
// // // //   try {
// // // //     const geoPoint = formData.latitude && formData.longitude 
// // // //       ? `POINT(${formData.longitude} ${formData.latitude})` 
// // // //       : null;
// // // //     const payload = {
// // // //       ...formData,
// // // //       type_id: Number.parseInt(formData.type_id),
// // // //       vertical_content_url: formData.vertical_content_url,
// // // //       square_content_url: formData.square_content_url,
// // // //       compressed_content_url: formData.compressed_content_url,
// // // //       geo_point: geoPoint,
// // // //       tags: formData.tags.split(",").map((t) => t.trim()).filter(t => t),
// // // //     };
// // // //     const response = await fetch(`${API_BASE}/api/news`, {
// // // //       method: editNews ? "PUT" : "POST",
// // // //       headers: { 
// // // //         "Content-Type": "application/json", 
// // // //         Authorization: `Bearer ${token}` 
// // // //       },
// // // //       body: JSON.stringify(payload), 
// // // //     });
// // // //     if (!response.ok) throw new Error("Submission failed");
// // // //     onSuccess();
// // // //   } catch (err: any) {
// // // //     setError(err.message);
// // // //   } finally {
// // // //     setLoading(false);
// // // //   }
// // // // };
// // // // const onCropComplete = async ({ vertical, horizontal }: any) => {
// // // //   setLoading(true);
// // // //   setError("");
// // // //   try {
// // // //     // 1. Generate the 10x10px 20% quality compressed version from the thumbnail
// // // //     const compressedResult: any = await getCroppedImage(tempMediaUrl!, vertical.pixelCrop, { 
// // // //       maxWidth: 10, 
// // // //       maxHeight: 10, 
// // // //       quality: 0.2 
// // // //     });
// // // //     // 2. Prepare folders: original (vertical), square (square), compressed (tiny)
// // // //     const vFormData = new FormData();
// // // //     vFormData.append("image", vertical.file);
// // // //     vFormData.append("folder", "images/original");
// // // //     const sFormData = new FormData();
// // // //     sFormData.append("image", horizontal.file);
// // // //     sFormData.append("folder", "images/square");
// // // //     const cFormData = new FormData();
// // // //     cFormData.append("image", compressedResult.file);
// // // //     cFormData.append("folder", "images/compressed");
// // // //     // 3. Upload all three
// // // //     const [vRes, sRes, cRes] = await Promise.all([
// // // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: vFormData }),
// // // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: sFormData }),
// // // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: cFormData })
// // // //     ]);
// // // //     const [vJson, sJson, cJson] = await Promise.all([vRes.json(), sRes.json(), cRes.json()]);
// // // //     setFormData(prev => ({
// // // //       ...prev,
// // // //       vertical_content_url: vJson.data?.url || vJson.url,
// // // //       square_content_url: sJson.data?.url || sJson.url,
// // // //       compressed_content_url: cJson.data?.url || cJson.url,
// // // //       // Ensure content_url is never empty for the "Video" type
// // // //       content_url: prev.content_type === "video" ? prev.content_url : (vJson.data?.url || vJson.url)
// // // //     }));
// // // //   } catch (err) {
// // // //     setError("Failed to process thumbnails.");
// // // //   } finally {
// // // //     setLoading(false);
// // // //     setShowImageCrop(false);
// // // //     setShowVideoPicker(false);
// // // //   }
// // // // };
// // // const onCropComplete = async ({ vertical, horizontal }: any) => {
// // //   setLoading(true);
// // //   setError("");
// // //   try {
// // //     // FIX: For videos, tempMediaUrl is a video link. 
// // //     // We must use vertical.url (the captured frame image) to generate the 10x10 version.
// // //     const sourceForCompression = formData.content_type === "video" ? vertical.url : tempMediaUrl;
// // //     if (!sourceForCompression) throw new Error("No source found for thumbnail processing");
// // //     // 1. Generate the mandatory 10x10px 20% quality compressed version
// // //     const compressedResult: any = await getCroppedImage(sourceForCompression, vertical.pixelCrop, { 
// // //       maxWidth: 10, 
// // //       maxHeight: 10, 
// // //       quality: 0.2 
// // //     });
// // //     // 2. Prepare 3 separate uploads as per senior developer's folder rules
// // //     const vFormData = new FormData();
// // //     vFormData.append("image", vertical.file);
// // //     vFormData.append("folder", "images/original");
// // //     const sFormData = new FormData();
// // //     sFormData.append("image", horizontal.file);
// // //     sFormData.append("folder", "images/square");
// // //     const cFormData = new FormData();
// // //     cFormData.append("image", compressedResult.file);
// // //     cFormData.append("folder", "images/compressed");
// // //     // 3. Parallel upload to the cloud
// // //     const [vRes, sRes, cRes] = await Promise.all([
// // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: vFormData }),
// // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: sFormData }),
// // //       fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: cFormData })
// // //     ]);
// // //     if (!vRes.ok || !sRes.ok || !cRes.ok) throw new Error("Thumbnail upload failed");
// // //     const [vJson, sJson, cJson] = await Promise.all([vRes.json(), sRes.json(), cRes.json()]);
// // //     const vUrl = vJson.data?.url || vJson.url;
// // //     const sUrl = sJson.data?.url || sJson.url;
// // //     const cUrl = cJson.data?.url || cJson.url;
// // //     // 4. Update state so thumbnails appear in the preview section
// // //     setFormData(prev => ({
// // //       ...prev,
// // //       vertical_content_url: vUrl,
// // //       square_content_url: sUrl,
// // //       compressed_content_url: cUrl,
// // //       // CRITICAL: Preserve video link in content_url; use vertical URL for images.
// // //       content_url: prev.content_type === "video" ? prev.content_url : vUrl
// // //     }));
// // //   } catch (err) {
// // //     console.error(err);
// // //     setError("Failed to process and upload thumbnails. Please try another frame.");
// // //   } finally {
// // //     setLoading(false);
// // //     setShowImageCrop(false);
// // //     setShowVideoPicker(false);
// // //   }
// // // };
// // // const handleSubmit = async (e: React.FormEvent) => {
// // //   e.preventDefault();
// // //   setLoading(true);
// // //   try {
// // //     const geoPoint = formData.latitude && formData.longitude 
// // //       ? `POINT(${formData.longitude} ${formData.latitude})` 
// // //       : null;
// // //     const payload = {
// // //       type_id: Number.parseInt(formData.type_id),
// // //       title: formData.title,
// // //       short_description: formData.short_description,
// // //       long_description: formData.long_description,
// // //       content_type: formData.content_type,
// // //       category: formData.category,
// // //       redirect_url: formData.redirect_url,
// // //       is_active: formData.is_active,
// // //       is_featured: formData.is_featured,
// // //       is_breaking: formData.is_breaking,
// // //       fullscreen: formData.fullscreen,
// // //       priority_score: Number.parseFloat(formData.priority_score.toString()),
// // //       geo_point: geoPoint,
// // //       tags: formData.tags.split(",").map((t) => t.trim()).filter(t => t),
// // //       vertical_content_url: formData.vertical_content_url,
// // //       square_content_url: formData.square_content_url,
// // //       compressed_content_url: formData.compressed_content_url,
// // //       content_url: formData.vertical_content_url || formData.content_url
// // //     };
// // //     const response = await fetch(`${API_BASE}/api/news${editNews ? `/${editNews.news_id}` : ''}`, {
// // //       method: editNews ? "PUT" : "POST",
// // //       headers: { 
// // //         "Content-Type": "application/json", 
// // //         Authorization: `Bearer ${token}` 
// // //       },
// // //       body: JSON.stringify(payload), 
// // //     });
// // //     if (!response.ok) {
// // //       const errData = await response.json();
// // //       throw new Error(errData.message || "Submission failed");
// // //     }
// // //     onSuccess();
// // //   } catch (err: any) {
// // //     setError(err.message);
// // //   } finally {
// // //     setLoading(false);
// // //   }
// // // };
// // //   const titleCharCount = formData.title.length
// // //   const shortDescCharCount = formData.short_description.length
// // //   if (isLoadingDraft) {
// // //     return (
// // //       <div className="flex items-center justify-center min-h-screen bg-background">
// // //         <div className="text-center">
// // //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
// // //           <p className="text-muted-foreground">Loading...</p>
// // //         </div>
// // //       </div>
// // //     )
// // //   }
// // //   return (
// // //     <form onSubmit={handleSubmit} className="space-y-4">
// // //       {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
// // //       {draftRestored && !editNews && <Alert><AlertDescription>Draft restored</AlertDescription></Alert>}
// // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // //         <div className="space-y-2">
// // //           <label className="text-sm font-medium">News Type *</label>
// // //           <select
// // //             value={formData.type_id}
// // //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // //             required
// // //           >
// // //             <option value="">Select type</option>
// // //             {newsTypes.map((type) => <option key={type.type_id} value={type.type_id}>{type.name}</option>)}
// // //           </select>
// // //         </div>
// // //         <div className="space-y-2">
// // //           <label className="text-sm font-medium">Category *</label>
// // //           <select
// // //             multiple
// // //             value={formData.category}
// // //             onChange={(e) => setFormData({ ...formData, category: Array.from(e.target.selectedOptions).map(o => o.value) })}
// // //             className="w-full px-3 py-2 border rounded-md bg-background"
// // //             required
// // //           >
// // //             {categories.map((cat) => <option key={cat.id} value={cat.category_name}>{cat.category_name}</option>)}
// // //           </select>
// // //         </div>
// // //       </div>
// // //       <div className="space-y-2">
// // //         <label className="text-sm font-medium flex items-center justify-between">
// // //           <span>Title *</span>
// // //           <span className={`text-xs ${titleCharCount > titleMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
// // //             {titleCharCount}/{titleMaxLength}
// // //           </span>
// // //         </label>
// // //         <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
// // //       </div>
// // //       <div className="space-y-2">
// // //         <label className="text-sm font-medium flex items-center justify-between">
// // //           <span>Short Description *</span>
// // //           <span className={`text-xs ${shortDescCharCount > shortDescriptionMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
// // //             {shortDescCharCount}/{shortDescriptionMaxLength}
// // //           </span>
// // //         </label>
// // //         <Textarea value={formData.short_description} onChange={(e) => setFormData({ ...formData, short_description: e.target.value })} required />
// // //       </div>
// // //       <div className="space-y-2">
// // //         <label className="text-sm font-medium">Content Type *</label>
// // //         <select
// // //           value={formData.content_type}
// // //           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
// // //           className="w-full px-3 py-2 border rounded-md bg-background"
// // //           required
// // //         >
// // //           <option value="text">Text Only</option>
// // //           <option value="image">Image</option>
// // //           <option value="video">Video</option>
// // //         </select>
// // //       </div>
// // // {/* 
// // //       {(formData.content_type === "image" || formData.content_type === "video") && (
// // //         <div className="space-y-2 border p-4 rounded-md bg-slate-50">
// // //           <label className="text-sm font-medium">Upload Media & Pick Thumbnails</label>
// // //           <MediaUpload
// // //             token={token}
// // //             mediaType={formData.content_type as "image" | "video"}
// // //             onUploadSuccess={handleMediaUpload}
// // //             currentUrl={formData.content_url}
// // //           />
// // //           {formData.horizontal_thumb && (
// // //             <div className="flex gap-4 mt-4 bg-white p-3 rounded border shadow-sm items-center justify-center">
// // //               <div className="text-center">
// // //                 <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">9:16 Vertical</span>
// // //                 <img src={formData.vertical_thumb} className="h-32 w-auto border rounded shadow-sm" alt="Vertical Crop" />
// // //               </div>
// // //               <div className="text-center">
// // //                 <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">16:9 Horizontal</span>
// // //                 <img src={formData.horizontal_thumb} className="w-48 h-auto object-cover border rounded shadow-sm" alt="Horizontal Crop" />
// // //               </div>
// // //             </div>
// // //           )}
// // //         </div>
// // //       )} */}
// // //       {/* Updated Preview Section to show images in Edit mode */}
// // // {(formData.content_type === "image" || formData.content_type === "video") && (
// // //   <div className="space-y-2 border p-4 rounded-md bg-slate-50">
// // //     <label className="text-sm font-medium">Upload Media & Pick Thumbnails</label>
// // //     <MediaUpload
// // //       token={token}
// // //       mediaType={formData.content_type as "image" | "video"}
// // //       onUploadSuccess={handleMediaUpload}
// // //       currentUrl={formData.vertical_content_url || formData.content_url}
// // //     />
// // //     {/* FIX: Check for the new mandatory keys vertical_content_url and square_content_url */}
// // //     {/* {(formData.vertical_content_url || formData.square_content_url) && (
// // //       <div className="flex gap-4 mt-4 bg-white p-3 rounded border shadow-sm items-center justify-center">
// // //         {formData.vertical_content_url && (
// // //           <div className="text-center">
// // //             <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">9:16 Vertical</span>
// // //             <img 
// // //               src={formData.vertical_content_url} 
// // //               className="h-32 w-auto border rounded shadow-sm" 
// // //               alt="Vertical Crop" 
// // //             />
// // //           </div>
// // //         )}
// // //         {formData.square_content_url && (
// // //           <div className="text-center">
// // //             <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">1:1 Square</span>
// // //             <img 
// // //               src={formData.square_content_url} 
// // //               className="w-48 h-auto object-cover border rounded shadow-sm" 
// // //               alt="Horizontal Crop" 
// // //             />
// // //           </div>
// // //         )}
// // //       </div>
// // //     )} */}
// // //     {/* Updated Preview Section with Edit Button */}
// // // {(formData.vertical_content_url || formData.square_content_url) && (
// // //   <div className="mt-4 bg-white p-3 rounded border shadow-sm">
// // //     <div className="flex gap-4 items-center justify-center">
// // //       {formData.vertical_content_url && (
// // //         <div className="text-center">
// // //           <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">9:16 Vertical</span>
// // //           <img 
// // //             src={formData.vertical_content_url} 
// // //             className="h-32 w-auto border rounded shadow-sm" 
// // //             alt="Vertical" 
// // //           />
// // //         </div>
// // //       )}
// // //       {formData.square_content_url && (
// // //         <div className="text-center">
// // //           <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">1:1 Square</span>
// // //           <img 
// // //             src={formData.square_content_url} 
// // //             className="w-48 h-auto object-cover border rounded shadow-sm" 
// // //             alt="Square" 
// // //           />
// // //         </div>
// // //       )}
// // //     </div>
// // //     {/* THIS IS YOUR EDIT BUTTON */}
// // //     <div className="mt-3 flex justify-center">
// // //       <Button 
// // //         type="button" 
// // //         variant="outline" 
// // //         size="sm"
// // //         onClick={() => {
// // //           setTempMediaUrl(formData.vertical_content_url || formData.content_url);
// // //           setShowImageCrop(true);
// // //         }}
// // //       >
// // //         ✎ Edit Crop / Re-crop Images
// // //       </Button>
// // //     </div>
// // //   </div>
// // // )}
// // //   </div>
// // // )}
// // //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
// // //           <label className="flex items-center gap-2 text-sm">
// // //             <input type="checkbox" checked={formData.is_active} onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })} />
// // //             Active
// // //           </label>
// // //           <label className="flex items-center gap-2 text-sm">
// // //             <input type="checkbox" checked={formData.is_featured} onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })} />
// // //             Featured
// // //           </label>
// // //           <label className="flex items-center gap-2 text-sm">
// // //             <input type="checkbox" checked={formData.is_breaking} onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })} />
// // //             Breaking
// // //           </label>
// // //           <label className="flex items-center gap-2 text-sm">
// // //             <input type="checkbox" checked={formData.fullscreen} onChange={(e) => setFormData({ ...formData, fullscreen: e.target.checked })} />
// // //             Fullscreen
// // //           </label>
// // //       </div>
// // //       <div className="flex gap-2 pt-6">
// // //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">Preview</Button>
// // //         {/* <Button type="submit" disabled={loading} className="flex-1">
// // //           {loading ? "Processing..." : editNews ? "Update News" : "Create News"}
// // //         </Button> */}
// // //         <Button type="submit" disabled={loading || !formData.content_url} className="flex-1">
// // //     {loading ? "Processing..." : editNews ? "Update News" : "Create News"}
// // // </Button>
// // //       </div>
// // //       {/* DUAL CROP MODALS */}
// // // <DualCropper 
// // //   open={showImageCrop} 
// // //   image={tempMediaUrl ?? ""} // This ensures if it's null, an empty string is passed
// // //   onClose={() => setShowImageCrop(false)} 
// // //   onDone={onCropComplete} 
// // // />
// // //       <VideoThumbnailPicker 
// // //         open={showVideoPicker} 
// // //         videoUrl={tempMediaUrl} 
// // //         onClose={() => setShowVideoPicker(false)} 
// // //         onDone={onCropComplete} 
// // //       />
// // //       {/* <ContentPreviewModal
// // //         open={showPreview}
// // //         onClose={() => setShowPreview(false)}
// // //         data={{ ...formData, type: "news" }}
// // //       /> */}
// // //       {/* <ContentPreviewModal
// // //         open={showPreview}
// // //         onClose={() => setShowPreview(false)}
// // //         data={{ 
// // //           ...formData, 
// // //           type: "news",
// // //           // Force the preview to use the cropped vertical image if it exists
// // //           content_url: formData.vertical_thumb || formData.content_url 
// // //         }}
// // //       /> */}
// // //       <ContentPreviewModal
// // //   open={showPreview}
// // //   onClose={() => setShowPreview(false)}
// // //   data={{ 
// // //     ...formData, 
// // //     type: "news",
// // //     // CHANGE THIS LINE:
// // //     content_url: formData.vertical_content_url || formData.content_url 
// // //   }}
// // // />
// // //     </form>
// // //   )
// // // }
// // "use client"
// // import { useEffect, useState } from "react"
// // import type React from "react"
// // import { Button } from "@/components/ui/button"
// // import { Input } from "@/components/ui/input"
// // import { Textarea } from "@/components/ui/textarea"
// // import { Alert, AlertDescription } from "@/components/ui/alert"
// // import MediaUpload from "./media-upload"
// // import ContentPreviewModal from "./content-preview-modal"
// // import DualCropper from "./DualCropper"
// // import VideoThumbnailPicker from "./VideoThumbnailPicker"
// // import { getCroppedImage } from "./cropUtils"
// // const API_BASE = "https://api.clicknbit.in"
// // interface NewsFormProps {
// //   token: string
// //   onSuccess: () => void
// //   editNews?: {
// //     news_id: string
// //     type_id: number
// //     title: string
// //     short_description: string
// //     long_description: string
// //     content_url: string
// //     content_type: string
// //     redirect_url: string
// //     tags: string[]
// //     category: string
// //     latitude: string
// //     longitude: string
// //     is_active: boolean
// //     is_featured: boolean
// //     is_breaking: boolean
// //     priority_score: number
// //     fullscreen?: boolean
// //     vertical_content_url?: string
// //     square_content_url?: string
// //     compressed_content_url?: string
// //   } | null
// //   titleMaxLength?: number
// //   shortDescriptionMaxLength?: number
// // }
// // interface NewsType {
// //   type_id: number
// //   name: string
// //   description: string
// // }
// // interface Category {
// //   id: number
// //   category_name: string
// //   image: string
// // }
// // export default function NewsForm({ 
// //   token, 
// //   onSuccess, 
// //   editNews = null,
// //   titleMaxLength = 70,
// //   shortDescriptionMaxLength = 123
// // }: NewsFormProps) {
// //   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
// //   const [categories, setCategories] = useState<Category[]>([])
// //   const [loading, setLoading] = useState(false)
// //   const [error, setError] = useState("")
// //   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
// //   const [draftRestored, setDraftRestored] = useState(false)
// //   const [showImageCrop, setShowImageCrop] = useState(false)
// //   const [showVideoPicker, setShowVideoPicker] = useState(false)
// //   const [tempMediaUrl, setTempMediaUrl] = useState<string | null>(null)
// //   const [formData, setFormData] = useState({
// //     type_id: editNews?.type_id.toString() || "",
// //     title: editNews?.title || "",
// //     short_description: editNews?.short_description || "",
// //     long_description: editNews?.long_description || "",
// //     content_url: editNews?.content_url || "",
// //     content_type: editNews?.content_type || "text",
// //     redirect_url: editNews?.redirect_url || "",
// //     tags: editNews?.tags?.join(", ") || "",
// //     category: Array.isArray(editNews?.category) ? editNews!.category : editNews?.category ? [editNews.category] : [],
// //     latitude: editNews?.latitude || "",
// //     longitude: editNews?.longitude || "",
// //     is_active: editNews?.is_active ?? true,
// //     is_featured: editNews?.is_featured ?? false,
// //     is_breaking: editNews?.is_breaking ?? false,
// //     priority_score: editNews?.priority_score || 0,
// //     fullscreen: editNews?.fullscreen ?? false,
// //     vertical_content_url: editNews?.vertical_content_url || "",
// //     square_content_url: editNews?.square_content_url || "",
// //     compressed_content_url: editNews?.compressed_content_url || "",
// //   })
// //   const [showPreview, setShowPreview] = useState(false)
// //   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)
// //   // useEffect(() => {
// //   //   if (formData.type_id === "1") {
// //   //     setFormData(prev => ({ ...prev, content_type: "image" }));
// //   //   }
// //   // }, [formData.type_id]);
// //   // Effect to auto-select Content Type based on News Type ID
// // useEffect(() => {
// //   if (formData.type_id === "1") {
// //     setFormData(prev => ({ ...prev, content_type: "image" }));
// //   } else if (formData.type_id === "2") {
// //     setFormData(prev => ({ ...prev, content_type: "video" }));
// //   }
// // }, [formData.type_id]);
// //   useEffect(() => {
// //     const loadData = async () => {
// //       if (editNews) {
// //         setFormData((prev) => ({
// //           ...prev,
// //           ...editNews,
// //           type_id: editNews.type_id.toString(),
// //           tags: editNews.tags?.join(", ") || "",
// //           category: Array.isArray(editNews.category) ? editNews.category : editNews.category ? [editNews.category] : [],
// //           vertical_content_url: editNews.vertical_content_url || editNews.content_url || "",
// //           square_content_url: editNews.square_content_url || "",
// //           compressed_content_url: editNews.compressed_content_url || "",
// //         }));
// //         setInitialContentTypeSet(true);
// //         setIsLoadingDraft(false);
// //         return;
// //       }
// //       try {
// //         const response = await fetch(`${API_BASE}/api/autosave/news`, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });
// //         if (response.ok) {
// //           const data = await response.json();
// //           const draft = data?.data?.[0] || data;
// //           if (draft && draft.title) {
// //             setFormData((prev) => ({
// //               ...prev,
// //               ...draft,
// //               type_id: draft.type_id?.toString() || "",
// //               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
// //               category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
// //             }));
// //             setDraftRestored(true);
// //           }
// //         }
// //       } catch (err) {
// //         console.error("Failed to load draft:", err);
// //       } finally {
// //         setIsLoadingDraft(false);
// //       }
// //     };
// //     loadData();
// //   }, [token, editNews]);
// //   useEffect(() => {
// //     const fetchMetadata = async () => {
// //       try {
// //         const [typesRes, catsRes] = await Promise.all([
// //           fetch(`${API_BASE}/api/news-types`, { headers: { Authorization: `Bearer ${token}` } }),
// //           fetch(`${API_BASE}/api/categories`)
// //         ])
// //         const typesData = await typesRes.json()
// //         const catsData = await catsRes.json()
// //         setNewsTypes(Array.isArray(typesData) ? typesData : typesData.data || [])
// //         setCategories(Array.isArray(catsData) ? catsData : catsData.data || [])
// //       } catch (err) {
// //         console.error("Metadata fetch error:", err)
// //       }
// //     }
// //     fetchMetadata()
// //   }, [token])
// //   const handleMediaUpload = (url: string) => {
// //     setTempMediaUrl(url);
// //     // CRITICAL: Preserve the original uploaded URL (especially for videos)
// //     setFormData(prev => ({ ...prev, content_url: url }));
// //     if (formData.content_type === "image") {
// //       setShowImageCrop(true);
// //     } else if (formData.content_type === "video") {
// //       setShowVideoPicker(true);
// //     }
// //   };
// //   const onCropComplete = async ({ vertical, horizontal }: any) => {
// //     setLoading(true);
// //     setError("");
// //     try {
// //       const sourceForCompression = formData.content_type === "video" ? vertical.url : tempMediaUrl;
// //       if (!sourceForCompression) throw new Error("No source found for thumbnail processing");
// //       const compressedResult: any = await getCroppedImage(sourceForCompression, vertical.pixelCrop, { 
// //         maxWidth: 10, 
// //         maxHeight: 10, 
// //         quality: 0.2 
// //       });
// //       const vFormData = new FormData();
// //       vFormData.append("image", vertical.file);
// //       vFormData.append("folder", "images/original");
// //       const sFormData = new FormData();
// //       sFormData.append("image", horizontal.file);
// //       sFormData.append("folder", "images/square");
// //       const cFormData = new FormData();
// //       cFormData.append("image", compressedResult.file);
// //       cFormData.append("folder", "images/compressed");
// //       const [vRes, sRes, cRes] = await Promise.all([
// //         fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: vFormData }),
// //         fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: sFormData }),
// //         fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: cFormData })
// //       ]);
// //       if (!vRes.ok || !sRes.ok || !cRes.ok) throw new Error("Thumbnail upload failed");
// //       const [vJson, sJson, cJson] = await Promise.all([vRes.json(), sRes.json(), cRes.json()]);
// //       const vUrl = vJson.data?.url || vJson.url;
// //       const sUrl = sJson.data?.url || sJson.url;
// //       const cUrl = cJson.data?.url || cJson.url;
// //       setFormData(prev => ({
// //         ...prev,
// //         vertical_content_url: vUrl,
// //         square_content_url: sUrl,
// //         compressed_content_url: cUrl,
// //         // FIX: If video, keep the original video URL. If image, use the vertical crop.
// //         content_url: prev.content_type === "video" ? prev.content_url : vUrl
// //       }));
// //     } catch (err) {
// //       console.error(err);
// //       setError("Failed to process and upload thumbnails.");
// //     } finally {
// //       setLoading(false);
// //       setShowImageCrop(false);
// //       setShowVideoPicker(false);
// //     }
// //   };
// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     try {
// //       const geoPoint = formData.latitude && formData.longitude 
// //         ? `POINT(${formData.longitude} ${formData.latitude})` 
// //         : null;
// //       const payload = {
// //         type_id: Number.parseInt(formData.type_id),
// //         title: formData.title,
// //         short_description: formData.short_description,
// //         long_description: formData.long_description,
// //         content_type: formData.content_type,
// //         category: formData.category,
// //         redirect_url: formData.redirect_url,
// //         is_active: formData.is_active,
// //         is_featured: formData.is_featured,
// //         is_breaking: formData.is_breaking,
// //         fullscreen: formData.fullscreen,
// //         priority_score: Number.parseFloat(formData.priority_score.toString()),
// //         geo_point: geoPoint,
// //         tags: formData.tags.split(",").map((t) => t.trim()).filter(t => t),
// //         vertical_content_url: formData.vertical_content_url,
// //         square_content_url: formData.square_content_url,
// //         compressed_content_url: formData.compressed_content_url,
// //         // FIX: Use the specific content_url stored in state (original video or cropped image)
// //         content_url: formData.content_url
// //       };
// //       const response = await fetch(`${API_BASE}/api/news${editNews ? `/${editNews.news_id}` : ''}`, {
// //         method: editNews ? "PUT" : "POST",
// //         headers: { 
// //           "Content-Type": "application/json", 
// //           Authorization: `Bearer ${token}` 
// //         },
// //         body: JSON.stringify(payload), 
// //       });
// //       if (!response.ok) {
// //         const errData = await response.json();
// //         throw new Error(errData.message || "Submission failed");
// //       }
// //       onSuccess();
// //     } catch (err: any) {
// //       setError(err.message);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };
// //   const titleCharCount = formData.title.length
// //   const shortDescCharCount = formData.short_description.length
// //   if (isLoadingDraft) {
// //     return (
// //       <div className="flex items-center justify-center min-h-screen bg-background">
// //         <div className="text-center">
// //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
// //           <p className="text-muted-foreground">Loading...</p>
// //         </div>
// //       </div>
// //     )
// //   }
// //   return (
// //     <form onSubmit={handleSubmit} className="space-y-4">
// //       {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
// //       {draftRestored && !editNews && <Alert><AlertDescription>Draft restored</AlertDescription></Alert>}
// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //         <div className="space-y-2">
// //           <label className="text-sm font-medium">News Type *</label>
// //           <select
// //             value={formData.type_id}
// //             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
// //             className="w-full px-3 py-2 border rounded-md bg-background"
// //             required
// //           >
// //             <option value="">Select type</option>
// //             {newsTypes.map((type) => <option key={type.type_id} value={type.type_id}>{type.name}</option>)}
// //           </select>
// //         </div>
// //         <div className="space-y-2">
// //           <label className="text-sm font-medium">Category *</label>
// //           <select
// //             multiple
// //             value={formData.category}
// //             onChange={(e) => setFormData({ ...formData, category: Array.from(e.target.selectedOptions).map(o => o.value) })}
// //             className="w-full px-3 py-2 border rounded-md bg-background"
// //             required
// //           >
// //             {categories.map((cat) => <option key={cat.id} value={cat.category_name}>{cat.category_name}</option>)}
// //           </select>
// //         </div>
// //       </div>
// //       <div className="space-y-2">
// //         <label className="text-sm font-medium flex items-center justify-between">
// //           <span>Title *</span>
// //           <span className={`text-xs ${titleCharCount > titleMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
// //             {titleCharCount}/{titleMaxLength}
// //           </span>
// //         </label>
// //         <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
// //       </div>
// //       <div className="space-y-2">
// //         <label className="text-sm font-medium flex items-center justify-between">
// //           <span>Short Description *</span>
// //           <span className={`text-xs ${shortDescCharCount > shortDescriptionMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
// //             {shortDescCharCount}/{shortDescriptionMaxLength}
// //           </span>
// //         </label>
// //         <Textarea value={formData.short_description} onChange={(e) => setFormData({ ...formData, short_description: e.target.value })} required />
// //       </div>
// //       <div className="space-y-2">
// //         <label className="text-sm font-medium">Content Type *</label>
// //         <select
// //           value={formData.content_type}
// //           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
// //           className="w-full px-3 py-2 border rounded-md bg-background"
// //           required
// //         >
// //           <option value="text">Text Only</option>
// //           <option value="image">Image</option>
// //           <option value="video">Video</option>
// //         </select>
// //       </div>
// //       {(formData.content_type === "image" || formData.content_type === "video") && (
// //         <div className="space-y-2 border p-4 rounded-md bg-slate-50">
// //           <label className="text-sm font-medium">Upload Media & Pick Thumbnails</label>
// //           <MediaUpload
// //             token={token}
// //             mediaType={formData.content_type as "image" | "video"}
// //             onUploadSuccess={handleMediaUpload}
// //             currentUrl={formData.content_url}
// //           />
// //           {(formData.vertical_content_url || formData.square_content_url) && (
// //             <div className="mt-4 bg-white p-3 rounded border shadow-sm">
// //               <div className="flex gap-4 items-center justify-center">
// //                 {formData.vertical_content_url && (
// //                   <div className="text-center">
// //                     <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">9:16 Vertical</span>
// //                     <img src={formData.vertical_content_url} className="h-32 w-auto border rounded shadow-sm" alt="Vertical" />
// //                   </div>
// //                 )}
// //                 {formData.square_content_url && (
// //                   <div className="text-center">
// //                     <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">1:1 Square</span>
// //                     <img src={formData.square_content_url} className="w-48 h-auto object-cover border rounded shadow-sm" alt="Square" />
// //                   </div>
// //                 )}
// //               </div>
// //               <div className="mt-3 flex justify-center">
// //                 <Button 
// //                   type="button" 
// //                   variant="outline" 
// //                   size="sm"
// //                   onClick={() => {
// //                     setTempMediaUrl(formData.vertical_content_url || formData.content_url);
// //                     setShowImageCrop(true);
// //                   }}
// //                 >
// //                   ✎ Edit Crop / Re-crop Images
// //                 </Button>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       )}
// //       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
// //           <label className="flex items-center gap-2 text-sm">
// //             <input type="checkbox" checked={formData.is_active} onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })} />
// //             Active
// //           </label>
// //           <label className="flex items-center gap-2 text-sm">
// //             <input type="checkbox" checked={formData.is_featured} onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })} />
// //             Featured
// //           </label>
// //           <label className="flex items-center gap-2 text-sm">
// //             <input type="checkbox" checked={formData.is_breaking} onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })} />
// //             Breaking
// //           </label>
// //           <label className="flex items-center gap-2 text-sm">
// //             <input type="checkbox" checked={formData.fullscreen} onChange={(e) => setFormData({ ...formData, fullscreen: e.target.checked })} />
// //             Fullscreen
// //           </label>
// //       </div>
// //       <div className="flex gap-2 pt-6">
// //         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">Preview</Button>
// //         <Button type="submit" disabled={loading || !formData.content_url} className="flex-1">
// //           {loading ? "Processing..." : editNews ? "Update News" : "Create News"}
// //         </Button>
// //       </div>
// //       <DualCropper 
// //         open={showImageCrop} 
// //         image={tempMediaUrl ?? ""} 
// //         onClose={() => setShowImageCrop(false)} 
// //         onDone={onCropComplete} 
// //       />
// //       <VideoThumbnailPicker 
// //         open={showVideoPicker} 
// //         videoUrl={tempMediaUrl} 
// //         onClose={() => setShowVideoPicker(false)} 
// //         onDone={onCropComplete} 
// //       />
// //       <ContentPreviewModal
// //         open={showPreview}
// //         onClose={() => setShowPreview(false)}
// //         data={{ 
// //           ...formData, 
// //           type: "news",
// //           content_url: formData.vertical_content_url || formData.content_url 
// //         }}
// //       />
// //     </form>
// //   )
// // }
// "use client"
// import { useEffect, useState } from "react"
// import type React from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Alert, AlertDescription } from "@/components/ui/alert"
// import MediaUpload from "./media-upload"
// import ContentPreviewModal from "./content-preview-modal"
// import DualCropper from "./DualCropper"
// import VideoThumbnailPicker from "./VideoThumbnailPicker"
// import { getCroppedImage } from "./cropUtils"
// const API_BASE = "https://api.clicknbit.in"
// interface NewsFormProps {
//   token: string
//   onSuccess: () => void
//   editNews?: {
//     news_id: string
//     type_id: number
//     title: string
//     short_description: string
//     long_description: string
//     content_url: string
//     content_type: string
//     redirect_url: string
//     tags: string[]
//     category: string
//     latitude: string
//     longitude: string
//     is_active: boolean
//     is_featured: boolean
//     is_breaking: boolean
//     priority_score: number
//     fullscreen?: boolean
//     vertical_content_url?: string
//     square_content_url?: string
//     compressed_content_url?: string
//     // New optional API fields
//     area_names?: string[] | string
//     radius_km?: number
//     is_strict_location?: boolean
//     relevance_expires_at?: string
//     expires_at?: string
//   } | null
//   titleMaxLength?: number
//   shortDescriptionMaxLength?: number
// }
// interface NewsType {
//   type_id: number
//   name: string
//   description: string
// }
// interface Category {
//   id: number
//   category_name: string
//   image: string
// }
// export default function NewsForm({
//   token,
//   onSuccess,
//   editNews = null,
//   titleMaxLength = 70,
//   shortDescriptionMaxLength = 123
// }: NewsFormProps) {
//   const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
//   const [categories, setCategories] = useState<Category[]>([])
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState("")
//   const [isLoadingDraft, setIsLoadingDraft] = useState(true)
//   const [draftRestored, setDraftRestored] = useState(false)
//   const [showImageCrop, setShowImageCrop] = useState(false)
//   const [showVideoPicker, setShowVideoPicker] = useState(false)
//   const [tempMediaUrl, setTempMediaUrl] = useState<string | null>(null)
//   // Initialize formData based on editNews
//   const initialFormData = {
//     type_id: editNews?.type_id.toString() || "",
//     title: editNews?.title || "",
//     short_description: editNews?.short_description || "",
//     long_description: editNews?.long_description || "",
//     content_url: editNews?.content_url || "",
//     // Auto-select content_type based on type_id
//     content_type: editNews?.content_type || (editNews?.type_id === 1 ? "image" : editNews?.type_id === 2 ? "video" : "text"),
//     redirect_url: editNews?.redirect_url || "",
//     tags: editNews?.tags?.join(", ") || "",
//     category: Array.isArray(editNews?.category) ? editNews!.category : editNews?.category ? [editNews.category] : [],
//     latitude: editNews?.latitude || "",
//     longitude: editNews?.longitude || "",
//       // New location / area fields for API
//       area_names: Array.isArray(editNews?.area_names) ? editNews!.area_names.join(", ") : editNews?.area_names || "",
//       radius_km: editNews?.radius_km ?? "",
//       is_strict_location: editNews?.is_strict_location ?? false,
//     is_active: editNews?.is_active ?? true,
//     is_featured: editNews?.is_featured ?? false,
//     is_breaking: editNews?.is_breaking ?? false,
//     priority_score: editNews?.priority_score || 0,
//     fullscreen: editNews?.fullscreen ?? false,
//     vertical_content_url: editNews?.vertical_content_url || "",
//     square_content_url: editNews?.square_content_url || "",
//     compressed_content_url: editNews?.compressed_content_url || "",
//       // Expiration fields
//       relevance_expires_at: editNews?.relevance_expires_at || "",
//       expires_at: editNews?.expires_at || "",
//   }
//   const [formData, setFormData] = useState(initialFormData)
//   const [showPreview, setShowPreview] = useState(false)
//   const [initialContentTypeSet, setInitialContentTypeSet] = useState(false)
//   // Effect to auto-select Content Type based on News Type ID
//   useEffect(() => {
//     const typeId = parseInt(formData.type_id)
//     let contentType = "text"
//     if (typeId === 1) {
//       contentType = "image"
//     } else if (typeId === 2) {
//       contentType = "video"
//     } else {
//       contentType = "text"
//     }
//     // Only update if content_type would change
//     if (formData.content_type !== contentType) {
//       setFormData(prev => ({
//         ...prev,
//         content_type: contentType,
//         // Reset media URLs if content type changes
//         content_url: contentType !== prev.content_type ? "" : prev.content_url,
//         vertical_content_url: contentType !== prev.content_type ? "" : prev.vertical_content_url,
//         square_content_url: contentType !== prev.content_type ? "" : prev.square_content_url,
//         compressed_content_url: contentType !== prev.content_type ? "" : prev.compressed_content_url
//       }));
//     }
//   }, [formData.type_id]);
//   useEffect(() => {
//     const loadData = async () => {
//       if (editNews) {
//         // For edit news, we already set the proper content_type in initialFormData
//         setInitialContentTypeSet(true);
//         setIsLoadingDraft(false);
//         return;
//       }
//       try {
//         const response = await fetch(`${API_BASE}/api/autosave/news`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (response.ok) {
//           const data = await response.json();
//           const draft = data?.data?.[0] || data;
//           if (draft && draft.title) {
//             // Auto-select content_type for draft based on type_id
//             const typeId = parseInt(draft.type_id?.toString() || "0")
//             let contentType = "text"
//             if (typeId === 1) {
//               contentType = "image"
//             } else if (typeId === 2) {
//               contentType = "video"
//             }
//             setFormData((prev) => ({
//               ...prev,
//               ...draft,
//               type_id: draft.type_id?.toString() || "",
//               content_type: contentType,
//               tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
//               category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
//               // restore new fields (normalize arrays -> comma string for area_names)
//               area_names: Array.isArray(draft.area_names) ? draft.area_names.join(", ") : draft.area_names || "",
//               radius_km: draft.radius_km ?? "",
//               is_strict_location: draft.is_strict_location ?? false,
//               relevance_expires_at: draft.relevance_expires_at || "",
//               expires_at: draft.expires_at || "",
//             }));
//             setDraftRestored(true);
//           }
//         }
//       } catch (err) {
//         console.error("Failed to load draft:", err);
//       } finally {
//         setIsLoadingDraft(false);
//       }
//     };
//     loadData();
//   }, [token, editNews]);
//   useEffect(() => {
//     const fetchMetadata = async () => {
//       try {
//         const [typesRes, catsRes] = await Promise.all([
//           fetch(`${API_BASE}/api/news-types`, { headers: { Authorization: `Bearer ${token}` } }),
//           fetch(`${API_BASE}/api/categories`)
//         ])
//         const typesData = await typesRes.json()
//         const catsData = await catsRes.json()
//         setNewsTypes(Array.isArray(typesData) ? typesData : typesData.data || [])
//         setCategories(Array.isArray(catsData) ? catsData : catsData.data || [])
//       } catch (err) {
//         console.error("Metadata fetch error:", err)
//       }
//     }
//     fetchMetadata()
//   }, [token])
//   // const handleMediaUpload = (url: string) => {
//   //   console.log("handleMediaUpload", url);
//   //   setTempMediaUrl(url);
//   //   // CRITICAL: Preserve the original uploaded URL (especially for videos)
//   //   setFormData(prev => ({ ...prev, content_url: url }));
//   //   if (formData.content_type === "image") {
//   //     setShowImageCrop(true);
//   //   } else if (formData.content_type === "video") {
//   //     setShowVideoPicker(true);
//   //   }
//   // };
//   // const handleMediaUpload = async (
//   //   url: string,
//   //   blobUrl?: File
//   // ) => {
//   //   console.log("blobUrl", blobUrl);
//   //   // Always store original URL (DB-safe)
//   //   setTempMediaUrl(url);
//   //   setFormData(prev => ({ ...prev, content_url: url }));
//   //   // IMAGE FLOW
//   //   if (formData.content_type === "image") {
//   //     let safeImageUrl = blobUrl;
//   //     // If blob not provided, try to create one
//   //     if (!safeImageUrl) {
//   //       const reader = new FileReader();
//   //       reader.onload = (event) => {
//   //         if (event.target?.result) {
//   //           setTempMediaUrl(event.target.result as string);
//   //           setShowImageCrop(true);
//   //         }
//   //       };
//   //       reader.readAsDataURL(safeImageUrl as unknown as File);
//   //     }
//   //     return;
//   //   }
//   //   // VIDEO FLOW (unchanged)
//   //   if (formData.content_type === "video") {
//   //     setShowVideoPicker(true);
//   //   }
//   // };
//   const handleMediaUpload = async (
//     url: string,
//     blobFile?: File
//   ) => {
//     console.log("blobFile", blobFile);
//     // Always store original URL (DB-safe)
//     setFormData(prev => ({ ...prev, content_url: url }));
//     // IMAGE FLOW
//     if (formData.content_type === "image") {
//       // CASE 1: We received a File (best case)
//       if (blobFile instanceof File) {
//         const reader = new FileReader();
//         reader.onload = (event) => {
//           if (event.target?.result) {
//             setTempMediaUrl(event.target.result as string);
//             setShowImageCrop(true);
//           }
//         };
//         reader.readAsDataURL(blobFile);
//         return;
//       }
//       // CASE 2: No file provided → fetch remote image
//       try {
//         const res = await fetch(url);
//         const blob = await res.blob();
//         const blobUrl = URL.createObjectURL(blob);
//         setTempMediaUrl(blobUrl);
//         setShowImageCrop(true);
//       } catch (err) {
//         console.error("Image blob conversion failed:", err);
//         // Fallback (may fail if CORS)
//         setTempMediaUrl(url);
//         setShowImageCrop(true);
//       }
//       return;
//     }
//     // VIDEO FLOW (unchanged)
//     if (formData.content_type === "video") {
//       setTempMediaUrl(url);
//       setShowVideoPicker(true);
//     }
//   };
//   const onCropComplete = async ({ vertical, horizontal }: any) => {
//     setLoading(true);
//     setError("");
//     try {
//       const sourceForCompression = formData.content_type === "video" ? vertical.url : tempMediaUrl;
//       if (!sourceForCompression) throw new Error("No source found for thumbnail processing");
//       const compressedResult: any = await getCroppedImage(sourceForCompression, vertical.pixelCrop, {
//         maxWidth: 10,
//         maxHeight: 10,
//         quality: 0.2
//       });
//       const vFormData = new FormData();
//       vFormData.append("image", vertical.file);
//       vFormData.append("folder", "images/original");
//       const sFormData = new FormData();
//       sFormData.append("image", horizontal.file);
//       sFormData.append("folder", "images/square");
//       const cFormData = new FormData();
//       cFormData.append("image", compressedResult.file);
//       cFormData.append("folder", "images/compressed");
//       const [vRes, sRes, cRes] = await Promise.all([
//         fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: vFormData }),
//         fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: sFormData }),
//         fetch(`${API_BASE}/api/upload/image`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: cFormData })
//       ]);
//       if (!vRes.ok || !sRes.ok || !cRes.ok) throw new Error("Thumbnail upload failed");
//       const [vJson, sJson, cJson] = await Promise.all([vRes.json(), sRes.json(), cRes.json()]);
//       const vUrl = vJson.data?.url || vJson.url;
//       const sUrl = sJson.data?.url || sJson.url;
//       const cUrl = cJson.data?.url || cJson.url;
//       setFormData(prev => ({
//         ...prev,
//         vertical_content_url: vUrl,
//         square_content_url: sUrl,
//         compressed_content_url: cUrl,
//         // FIX: If video, keep the original video URL. If image, use the vertical crop.
//         content_url: prev.content_type === "video" ? prev.content_url : vUrl
//       }));
//     } catch (err) {
//       console.error(err);
//       setError("Failed to process and upload thumbnails.");
//     } finally {
//       setLoading(false);
//       setShowImageCrop(false);
//       setShowVideoPicker(false);
//     }
//   };
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const geoPoint = formData.latitude && formData.longitude
//         ? `POINT(${formData.longitude} ${formData.latitude})`
//         : null;
//       const payload = {
//         type_id: Number.parseInt(formData.type_id),
//         title: formData.title,
//         short_description: formData.short_description,
//         long_description: formData.long_description,
//         content_type: formData.content_type,
//         category: formData.category,
//         redirect_url: formData.redirect_url,
//         is_active: formData.is_active,
//         is_featured: formData.is_featured,
//         is_breaking: formData.is_breaking,
//         fullscreen: formData.fullscreen,
//         priority_score: Number.parseFloat(formData.priority_score.toString()),
//         geo_point: geoPoint,
//         tags: formData.tags.split(",").map((t) => t.trim()).filter(t => t),
//         // Location / area fields for API
//         area_names: formData.area_names ? formData.area_names.split(",").map((a: string) => a.trim()).filter((a: string) => a) : [],
//         radius_km: formData.radius_km !== "" && formData.radius_km !== null ? Number.parseFloat(formData.radius_km.toString()) : null,
//         is_strict_location: !!formData.is_strict_location,
//         relevance_expires_at: formData.relevance_expires_at || null,
//         expires_at: formData.expires_at || null,
//         vertical_content_url: formData.vertical_content_url,
//         square_content_url: formData.square_content_url,
//         compressed_content_url: formData.compressed_content_url,
//         // FIX: Use the specific content_url stored in state (original video or cropped image)
//         content_url: formData.content_url
//       };
//       const response = await fetch(`${API_BASE}/api/news${editNews ? `/${editNews.news_id}` : ''}`, {
//         method: editNews ? "PUT" : "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`
//         },
//         body: JSON.stringify(payload),
//       });
//       if (!response.ok) {
//         const errData = await response.json();
//         throw new Error(errData.message || "Submission failed");
//       }
//       onSuccess();
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };
//   const titleCharCount = formData.title.length
//   const shortDescCharCount = formData.short_description.length
//   if (isLoadingDraft) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-background">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
//           <p className="text-muted-foreground">Loading...</p>
//         </div>
//       </div>
//     )
//   }
//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
//       {draftRestored && !editNews && <Alert><AlertDescription>Draft restored</AlertDescription></Alert>}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div className="space-y-2">
//           <label className="text-sm font-medium">News Type *</label>
//           <select
//             value={formData.type_id}
//             onChange={(e) => setFormData({ ...formData, type_id: e.target.value })}
//             className="w-full px-3 py-2 border rounded-md bg-background"
//             required
//           >
//             <option value="">Select type</option>
//             {newsTypes.map((type) => <option key={type.type_id} value={type.type_id}>{type.name}</option>)}
//           </select>
//           {/* <p className="text-xs text-muted-foreground">
//             {formData.type_id === "1" ? "Image news type - will auto-select Image content type" : 
//              formData.type_id === "2" ? "Video news type - will auto-select Video content type" : 
//              "Other types - will auto-select Text content type"}
//           </p> */}
//         </div>
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Category *</label>
//           <select
//             multiple
//             value={formData.category}
//             onChange={(e) => setFormData({ ...formData, category: Array.from(e.target.selectedOptions).map(o => o.value) })}
//             className="w-full px-3 py-2 border rounded-md bg-background"
//             required
//           >
//             {categories.map((cat) => <option key={cat.id} value={cat.category_name}>{cat.category_name}</option>)}
//           </select>
//         </div>
//       </div>
//       <div className="space-y-2">
//         <label className="text-sm font-medium flex items-center justify-between">
//           <span>Title *</span>
//           <span className={`text-xs ${titleCharCount > titleMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
//             {titleCharCount}/{titleMaxLength}
//           </span>
//         </label>
//         <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
//       </div>
//       <div className="space-y-2">
//         <label className="text-sm font-medium flex items-center justify-between">
//           <span>Short Description *</span>
//           <span className={`text-xs ${shortDescCharCount > shortDescriptionMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`}>
//             {shortDescCharCount}/{shortDescriptionMaxLength}
//           </span>
//         </label>
//         <Textarea value={formData.short_description} onChange={(e) => setFormData({ ...formData, short_description: e.target.value })} required />
//       </div>
//       <div className="space-y-2">
//         <label className="text-sm font-medium">Content Type *</label>
//         <select
//           value={formData.content_type}
//           onChange={(e) => setFormData({ ...formData, content_type: e.target.value })}
//           className="w-full px-3 py-2 border rounded-md bg-background"
//           required
//         >
//           <option value="text">Text Only</option>
//           <option value="image">Image</option>
//           <option value="video">Video</option>
//         </select>
//         {/* <p className="text-xs text-muted-foreground">
//           {formData.type_id === "1" ? "Auto-selected 'Image' based on News Type" : 
//            formData.type_id === "2" ? "Auto-selected 'Video' based on News Type" : 
//            "Auto-selected 'Text Only' based on News Type"}
//         </p> */}
//       </div>
//       {(formData.content_type === "image" || formData.content_type === "video") && (
//         <div className="space-y-2 border p-4 rounded-md bg-slate-50">
//           <label className="text-sm font-medium">Upload Media & Pick Thumbnails</label>
//           <MediaUpload
//             token={token}
//             mediaType={formData.content_type as "image" | "video"}
//             onUploadSuccess={handleMediaUpload}
//             currentUrl={formData.content_url}
//           />
//           {(formData.vertical_content_url || formData.square_content_url) && (
//             <div className="mt-4 bg-white p-3 rounded border shadow-sm">
//               <div className="flex gap-4 items-center justify-center">
//                 {formData.vertical_content_url && (
//                   <div className="text-center">
//                     <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">9:16 Vertical</span>
//                     <img src={formData.vertical_content_url} className="h-32 w-auto border rounded shadow-sm" alt="Vertical" />
//                   </div>
//                 )}
//                 {formData.square_content_url && (
//                   <div className="text-center">
//                     <span className="text-[10px] block font-bold uppercase text-slate-500 mb-1">1:1 Square</span>
//                     <img src={formData.square_content_url} className="w-48 h-auto object-cover border rounded shadow-sm" alt="Square" />
//                   </div>
//                 )}
//               </div>
//               <div className="mt-3 flex justify-center">
//                 <Button
//                   type="button"
//                   variant="outline"
//                   size="sm"
//                   onClick={() => {
//                     setTempMediaUrl(formData.vertical_content_url || formData.content_url);
//                     setShowImageCrop(true);
//                   }}
//                 >
//                   ✎ Edit Crop / Re-crop Images
//                 </Button>
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//          {formData.content_type === "text" && (
//           <div className="space-y-2">
//             <label className="text-sm font-medium">Content URL</label>
//             <Input
//               type="url"
//               value={formData.content_url}
//               onChange={(e) => setFormData({ ...formData, content_url: e.target.value })}
//               placeholder="https://example.com/image.png"
//             />
//           </div>
//         )}
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Redirect URL</label>
//           <Input
//             type="url"
//             value={formData.redirect_url}
//             onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
//             placeholder="https://example.com"
//           />
//         </div>
//       </div>
//       <div className="space-y-2">
//         <label className="text-sm font-medium">Tags (comma-separated)</label>
//         <Input
//           value={formData.tags}
//           onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
//           placeholder="tag1, tag2, tag3"
//         />
//       </div>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Area Names (comma-separated)</label>
//           <Input
//             value={formData.area_names}
//             onChange={(e) => setFormData({ ...formData, area_names: e.target.value })}
//             placeholder="Neighborhood A, Neighborhood B"
//           />
//         </div>
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Radius (km)</label>
//           <Input
//             type="number"
//             step="any"
//             value={formData.radius_km}
//             onChange={(e) => setFormData({ ...formData, radius_km: e.target.value })}
//             placeholder="e.g., 5"
//           />
//         </div>
//       </div>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Relevance Expires At</label>
//           <Input
//             type="datetime-local"
//             value={formData.relevance_expires_at}
//             onChange={(e) => setFormData({ ...formData, relevance_expires_at: e.target.value })}
//           />
//         </div>
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Expires At</label>
//           <Input
//             type="datetime-local"
//             value={formData.expires_at}
//             onChange={(e) => setFormData({ ...formData, expires_at: e.target.value })}
//           />
//         </div>
//       </div>
//    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//       <div className="space-y-2">
//         <label className="text-sm font-medium">Latitude</label>
//          <Input
//             type="number"
//             step="any"
//             value={formData.latitude}
//             onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
//             placeholder="e.g., 40.7128"
//           />
//         </div>
//         <div className="space-y-2">
//           <label className="text-sm font-medium">Longitude</label>
//           <Input
//             type="number"
//             step="any"
//             value={formData.longitude}
//             onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
//             placeholder="e.g., -74.0060"
//           />
//         </div>
//       </div>
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
//         <label className="flex items-center gap-2 text-sm">
//           <input type="checkbox" checked={formData.is_active} onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })} />
//           Active
//         </label>
//         <label className="flex items-center gap-2 text-sm">
//           <input type="checkbox" checked={formData.is_featured} onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })} />
//           Featured
//         </label>
//         <label className="flex items-center gap-2 text-sm">
//           <input type="checkbox" checked={formData.is_breaking} onChange={(e) => setFormData({ ...formData, is_breaking: e.target.checked })} />
//           Breaking
//         </label>
//         <label className="flex items-center gap-2 text-sm">
//           <input type="checkbox" checked={formData.fullscreen} onChange={(e) => setFormData({ ...formData, fullscreen: e.target.checked })} />
//           Fullscreen
//         </label>
//         <label className="flex items-center gap-2 text-sm">
//           <input type="checkbox" checked={formData.is_strict_location} onChange={(e) => setFormData({ ...formData, is_strict_location: e.target.checked })} />
//           Strict Location
//         </label>
//         <div className="space-y-2">
// <label className="text-sm font-medium">Priority</label>
//        <Input
//             type="number"
//             min="0"
//             max="1"
//             step="0.1"
//             value={formData.priority_score}
//             onChange={(e) => setFormData({ ...formData, priority_score: Number.parseFloat(e.target.value) })}
//           />
//         </div>
//       </div>
//       <div className="flex gap-2 pt-6">
//         <Button type="button" variant="outline" onClick={() => setShowPreview(true)} className="flex-1">Preview</Button>
//         <Button type="submit" disabled={loading || !formData.content_url} className="flex-1">
//           {loading ? "Processing..." : editNews ? "Update News" : "Create News"}
//         </Button>
//       </div>
//       <DualCropper
//         open={showImageCrop}
//         image={tempMediaUrl ?? ""}
//         onClose={() => setShowImageCrop(false)}
//         onDone={onCropComplete}
//       />
//       <VideoThumbnailPicker
//         open={showVideoPicker}
//         videoUrl={tempMediaUrl}
//         onClose={() => setShowVideoPicker(false)}
//         onDone={onCropComplete}
//       />
//       <ContentPreviewModal
//         open={showPreview}
//         onClose={() => setShowPreview(false)}
//         data={{
//           ...formData,
//           type: "news",
//           content_url: formData.vertical_content_url || formData.content_url
//         }}
//       />
//     </form>
//   )
// }
__turbopack_context__.s([
    "default",
    ()=>NewsForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/textarea.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/alert.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$media$2d$upload$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/media-upload.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$content$2d$preview$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/content-preview-modal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$DualCropper$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/DualCropper.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$VideoThumbnailPicker$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/VideoThumbnailPicker.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$cropUtils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/cropUtils.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
;
const WEST_BENGAL_DISTRICTS = [
    {
        name: "Alipurduar",
        lat: "26.4919",
        lng: "89.5271"
    },
    {
        name: "Bankura",
        lat: "23.2324",
        lng: "87.0633"
    },
    {
        name: "Birbhum",
        lat: "23.9037",
        lng: "87.5246"
    },
    {
        name: "Cooch Behar",
        lat: "26.3452",
        lng: "89.4484"
    },
    {
        name: "Dakshin Dinajpur",
        lat: "25.2281",
        lng: "88.7616"
    },
    {
        name: "Darjeeling",
        lat: "27.0360",
        lng: "88.2627"
    },
    {
        name: "Hooghly",
        lat: "22.9023",
        lng: "88.3844"
    },
    {
        name: "Howrah",
        lat: "22.5958",
        lng: "88.2636"
    },
    {
        name: "Jalpaiguri",
        lat: "26.5404",
        lng: "88.7193"
    },
    {
        name: "Jhargram",
        lat: "22.4550",
        lng: "86.9820"
    },
    {
        name: "Kalimpong",
        lat: "27.0594",
        lng: "88.4689"
    },
    {
        name: "Kolkata",
        lat: "22.5726",
        lng: "88.3639"
    },
    {
        name: "Malda",
        lat: "25.0108",
        lng: "88.1411"
    },
    {
        name: "Murshidabad",
        lat: "24.1750",
        lng: "88.2810"
    },
    {
        name: "Nadia",
        lat: "23.4735",
        lng: "88.5565"
    },
    {
        name: "North 24 Parganas",
        lat: "22.7209",
        lng: "88.4873"
    },
    {
        name: "Paschim Bardhaman",
        lat: "23.6889",
        lng: "86.9661"
    },
    {
        name: "Paschim Medinipur",
        lat: "22.4257",
        lng: "87.3199"
    },
    {
        name: "Purba Bardhaman",
        lat: "23.2324",
        lng: "87.8615"
    },
    {
        name: "Purba Medinipur",
        lat: "22.2911",
        lng: "87.7731"
    },
    {
        name: "Purulia",
        lat: "23.3321",
        lng: "86.3652"
    },
    {
        name: "South 24 Parganas",
        lat: "22.1352",
        lng: "88.4016"
    },
    {
        name: "Uttar Dinajpur",
        lat: "26.2974",
        lng: "88.1691"
    }
];
const parseHexWKB = (hex)=>{
    if (!hex || typeof hex !== "string") return null;
    // Clean hex string
    const cleanHex = hex.replace(/^SRID=\d+;/, "").replace(/[^0-9a-fA-F]/g, "");
    // Needs at least 21 bytes (standard WKB) or 25 (EWKB)
    if (cleanHex.length < 42) return null;
    try {
        let offset = 0;
        // Check for Little Endian PostGIS EWKB header explicitly: 0101000020
        if (cleanHex.startsWith("0101000020")) {
            offset = 9;
        } else if (cleanHex.startsWith("0101000000")) {
            offset = 5;
        } else {
            // Unknown header
            return null;
        }
        // Extract hex chunks for matches
        const lonHex = cleanHex.slice(offset * 2, offset * 2 + 16);
        const latHex = cleanHex.slice(offset * 2 + 16, offset * 2 + 32);
        if (lonHex.length !== 16 || latHex.length !== 16) return null;
        // Helper to parse double from hex LE
        const hexToFloat64 = (h)=>{
            const b = new Uint8Array(h.match(/[\da-f]{2}/gi).map((s)=>parseInt(s, 16)));
            return new DataView(b.buffer).getFloat64(0, true);
        };
        const lon = hexToFloat64(lonHex);
        const lat = hexToFloat64(latHex);
        // Sanity check coordinates
        if (isNaN(lon) || isNaN(lat) || Math.abs(lon) > 180 || Math.abs(lat) > 90) {
            return null;
        }
        return {
            lat: lat.toString(),
            lng: lon.toString()
        };
    } catch (e) {
        return null;
    }
};
const getDistrictFromCoords = (lat, lng, geoPoint)=>{
    let fLat = parseFloat(lat);
    let fLng = parseFloat(lng);
    if (isNaN(fLat) || isNaN(fLng)) {
        const parsed = parseHexWKB(geoPoint || "");
        if (parsed) {
            fLat = parseFloat(parsed.lat);
            fLng = parseFloat(parsed.lng);
        }
    }
    // If still no coordinates, return placeholder or Other
    if (isNaN(fLat) || isNaN(fLng)) {
        return lat === "" || lng === "" ? "" : "Other";
    }
    // Basic validation - if outside logical range, it's Other
    if (Math.abs(fLat) > 90 || Math.abs(fLng) > 180) return "Other";
    // Check West Bengal bounds (approx Lat 21-27, Lng 85-90)
    // If reversed (Lng around 25, Lat around 88), swap them
    if (fLng > 20 && fLng < 30 && fLat > 80 && fLat < 95) {
        const temp = fLat;
        fLat = fLng;
        fLng = temp;
    }
    const matched = WEST_BENGAL_DISTRICTS.find((d)=>Math.abs(parseFloat(d.lat) - fLat) < 0.1 && Math.abs(parseFloat(d.lng) - fLng) < 0.1);
    return matched ? matched.name : "Other";
};
// const API_BASE = "https://api.clicknbit.in"
const API_BASE = "";
function NewsForm({ token, onSuccess, editNews = null, titleMaxLength = 70, shortDescriptionMaxLength = 123 }) {
    const [newsTypes, setNewsTypes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [isLoadingDraft, setIsLoadingDraft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [draftRestored, setDraftRestored] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showImageCrop, setShowImageCrop] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showVideoPicker, setShowVideoPicker] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [tempMediaUrl, setTempMediaUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Initialize formData based on editNews
    // const initialFormData = {
    //   type_id: editNews?.type_id.toString() || "",
    //   title: editNews?.title || "",
    //   short_description: editNews?.short_description || "",
    //   long_description: editNews?.long_description || "",
    //   content_url: editNews?.content_url || "",
    //   // Auto-select content_type based on type_id
    //   content_type: editNews?.content_type || (editNews?.type_id === 1 ? "image" : editNews?.type_id === 2 ? "video" : "text"),
    //   redirect_url: editNews?.redirect_url || "",
    //   tags: editNews?.tags?.join(", ") || "",
    //   category: Array.isArray(editNews?.category) ? editNews!.category : editNews?.category ? [editNews.category] : [],
    //   latitude: editNews?.latitude || "",
    //   longitude: editNews?.longitude || "",
    //   // New location / area fields for API
    //   area_names: editNews?.area_names ? 
    //     (Array.isArray(editNews.area_names) ? editNews.area_names.join(", ") : editNews.area_names) 
    //     : "",
    //   radius_km: editNews?.radius_km ?? "",
    //   is_strict_location: editNews?.is_strict_location ?? false,
    //   is_active: editNews?.is_active ?? true,
    //   is_featured: editNews?.is_featured ?? false,
    //   is_breaking: editNews?.is_breaking ?? false,
    //   priority_score: editNews?.priority_score || 0.5,
    //   fullscreen: editNews?.fullscreen ?? false,
    //   vertical_content_url: editNews?.vertical_content_url || "",
    //   square_content_url: editNews?.square_content_url || "",
    //   compressed_content_url: editNews?.compressed_content_url || "",
    //   // Expiration fields
    //   relevance_expires_at: editNews?.relevance_expires_at || "",
    //   expires_at: editNews?.expires_at || "",
    // }
    // Initialize formData based on editNews
    const initialFormData = {
        type_id: editNews?.type_id.toString() || "",
        title: editNews?.title || "",
        short_description: editNews?.short_description || "",
        long_description: editNews?.long_description || "",
        content_url: editNews?.content_url || "",
        // Auto-select content_type based on type_id
        content_type: editNews?.content_type || (editNews?.type_id === 1 ? "image" : editNews?.type_id === 2 ? "video" : "text"),
        redirect_url: editNews?.redirect_url || "",
        tags: editNews?.tags?.join(", ") || "",
        category: Array.isArray(editNews?.category) ? editNews.category : editNews?.category ? [
            editNews.category
        ] : [],
        // Parse coordinates from geo_point if latitude/longitude are missing (standard for EWKB/PostGIS)
        latitude: editNews?.latitude || parseHexWKB(editNews?.geo_point)?.lat || "",
        longitude: editNews?.longitude || parseHexWKB(editNews?.geo_point)?.lng || "",
        // New location / area fields for API
        area_names: editNews?.area_names ? Array.isArray(editNews.area_names) ? editNews.area_names.join(", ") : editNews.area_names : "",
        radius_km: editNews?.radius_km?.toString() || "",
        is_strict_location: editNews?.is_strict_location ?? false,
        is_active: editNews?.is_active ?? true,
        is_featured: editNews?.is_featured ?? false,
        is_breaking: editNews?.is_breaking ?? false,
        priority_score: editNews?.priority_score || 0.5,
        fullscreen: editNews?.fullscreen ?? false,
        vertical_content_url: editNews?.vertical_content_url || "",
        square_content_url: editNews?.square_content_url || "",
        compressed_content_url: editNews?.compressed_content_url || "",
        // Expiration fields
        relevance_expires_at: editNews?.relevance_expires_at || "",
        expires_at: editNews?.expires_at || "",
        // Derived district from lat/lng or geo_point
        district: getDistrictFromCoords(editNews?.latitude, editNews?.longitude, editNews?.geo_point)
    };
    const [formData, setFormData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialFormData);
    const [showPreview, setShowPreview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [initialContentTypeSet, setInitialContentTypeSet] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Sync form when editNews prop arrives or changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (editNews) {
            setFormData({
                type_id: editNews.type_id.toString() || "",
                title: editNews.title || "",
                short_description: editNews.short_description || "",
                long_description: editNews.long_description || "",
                content_url: editNews.content_url || "",
                content_type: editNews.content_type || (editNews.type_id === 1 ? "image" : editNews.type_id === 2 ? "video" : "text"),
                redirect_url: editNews.redirect_url || "",
                tags: editNews.tags?.join(", ") || "",
                category: Array.isArray(editNews.category) ? editNews.category : editNews.category ? [
                    editNews.category
                ] : [],
                latitude: editNews.latitude || parseHexWKB(editNews.geo_point || "")?.lat || "",
                longitude: editNews.longitude || parseHexWKB(editNews.geo_point || "")?.lng || "",
                area_names: editNews.area_names ? Array.isArray(editNews.area_names) ? editNews.area_names.join(", ") : editNews.area_names : "",
                radius_km: editNews.radius_km?.toString() || "",
                is_strict_location: editNews.is_strict_location ?? false,
                is_active: editNews.is_active ?? true,
                is_featured: editNews.is_featured ?? false,
                is_breaking: editNews.is_breaking ?? false,
                priority_score: editNews.priority_score || 0.5,
                fullscreen: editNews.fullscreen ?? false,
                vertical_content_url: editNews.vertical_content_url || "",
                square_content_url: editNews.square_content_url || "",
                compressed_content_url: editNews.compressed_content_url || "",
                relevance_expires_at: editNews.relevance_expires_at || "",
                expires_at: editNews.expires_at || "",
                district: getDistrictFromCoords(editNews.latitude, editNews.longitude, editNews.geo_point)
            });
        }
    }, [
        editNews
    ]);
    // Effect to auto-select Content Type based on News Type ID
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const typeId = parseInt(formData.type_id);
        let contentType = "text";
        if (typeId === 1) {
            contentType = "image";
        } else if (typeId === 2) {
            contentType = "video";
        } else {
            contentType = "text";
        }
        // Only update if content_type would change
        if (formData.content_type !== contentType) {
            setFormData((prev)=>({
                    ...prev,
                    content_type: contentType,
                    // Reset media URLs if content type changes
                    content_url: contentType !== prev.content_type ? "" : prev.content_url,
                    vertical_content_url: contentType !== prev.content_type ? "" : prev.vertical_content_url,
                    square_content_url: contentType !== prev.content_type ? "" : prev.square_content_url,
                    compressed_content_url: contentType !== prev.content_type ? "" : prev.compressed_content_url
                }));
        }
    }, [
        formData.type_id
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const loadData = async ()=>{
            if (editNews) {
                // For edit news, we already set the proper content_type in initialFormData
                setInitialContentTypeSet(true);
                setIsLoadingDraft(false);
                return;
            }
            try {
                const response = await fetch(`${API_BASE}/api/autosave/news`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                // if (response.ok) {
                //   const data = await response.json();
                //   const draft = data?.data?.[0] || data;
                //   if (draft && draft.title) {
                //     // Auto-select content_type for draft based on type_id
                //     const typeId = parseInt(draft.type_id?.toString() || "0")
                //     let contentType = "text"
                //     if (typeId === 1) {
                //       contentType = "image"
                //     } else if (typeId === 2) {
                //       contentType = "video"
                //     }
                //     setFormData((prev) => ({
                //       ...prev,
                //       ...draft,
                //       type_id: draft.type_id?.toString() || "",
                //       content_type: contentType,
                //       tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
                //       category: Array.isArray(draft.category) ? draft.category : draft.category ? [draft.category] : [],
                //       // restore new fields (normalize arrays -> comma string for area_names)
                //       area_names: draft.area_names ? 
                //         (Array.isArray(draft.area_names) ? draft.area_names.join(", ") : draft.area_names) 
                //         : "",
                //       radius_km: draft.radius_km ?? "",
                //       is_strict_location: draft.is_strict_location ?? false,
                //       relevance_expires_at: draft.relevance_expires_at || "",
                //       expires_at: draft.expires_at || "",
                //     }));
                //     setDraftRestored(true);
                //   }
                // }
                if (response.ok) {
                    const data = await response.json();
                    const draft = data?.data?.[0] || data;
                    if (draft && draft.title) {
                        // Auto-select content_type for draft based on type_id
                        const typeId = parseInt(draft.type_id?.toString() || "0");
                        let contentType = "text";
                        if (typeId === 1) {
                            contentType = "image";
                        } else if (typeId === 2) {
                            contentType = "video";
                        }
                        setFormData((prev)=>({
                                ...prev,
                                ...draft,
                                type_id: draft.type_id?.toString() || "",
                                content_type: contentType,
                                tags: Array.isArray(draft.tags) ? draft.tags.join(", ") : "",
                                category: Array.isArray(draft.category) ? draft.category : draft.category ? [
                                    draft.category
                                ] : [],
                                // restore new fields
                                area_names: draft.area_names ? Array.isArray(draft.area_names) ? draft.area_names.join(", ") : draft.area_names : "",
                                radius_km: draft.radius_km?.toString() || "",
                                is_strict_location: draft.is_strict_location ?? false,
                                relevance_expires_at: draft.relevance_expires_at || "",
                                expires_at: draft.expires_at || "",
                                district: getDistrictFromCoords(draft.latitude, draft.longitude, draft.geo_point),
                                // Also ensure coordinates are extracted into form state if available in geo_point
                                ...parseHexWKB(draft.geo_point) || {}
                            }));
                        setDraftRestored(true);
                    }
                }
            } catch (err) {
                console.error("Failed to load draft:", err);
            } finally{
                setIsLoadingDraft(false);
            }
        };
        loadData();
    }, [
        token,
        editNews
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchMetadata = async ()=>{
            try {
                const [catsRes] = await Promise.all([
                    fetch(`${API_BASE}/api/categories`)
                ]);
                const catsData = await catsRes.json();
                setCategories(Array.isArray(catsData) ? catsData : catsData.data || []);
            } catch (err) {
                console.error("Metadata fetch error:", err);
            }
        };
        fetchMetadata();
    }, [
        token
    ]);
    const handleMediaUpload = async (url, blobFile)=>{
        console.log("blobFile", blobFile);
        // Always store original URL (DB-safe)
        setFormData((prev)=>({
                ...prev,
                content_url: url
            }));
        // IMAGE FLOW
        if (formData.content_type === "image") {
            // CASE 1: We received a File (best case)
            if (blobFile instanceof File) {
                const reader = new FileReader();
                reader.onload = (event)=>{
                    if (event.target?.result) {
                        setTempMediaUrl(event.target.result);
                        setShowImageCrop(true);
                    }
                };
                reader.readAsDataURL(blobFile);
                return;
            }
            // CASE 2: No file provided → fetch remote image
            try {
                const res = await fetch(url);
                const blob = await res.blob();
                const blobUrl = URL.createObjectURL(blob);
                setTempMediaUrl(blobUrl);
                setShowImageCrop(true);
            } catch (err) {
                console.error("Image blob conversion failed:", err);
                // Fallback (may fail if CORS)
                setTempMediaUrl(url);
                setShowImageCrop(true);
            }
            return;
        }
        // VIDEO FLOW (unchanged)
        if (formData.content_type === "video") {
            setTempMediaUrl(url);
            setShowVideoPicker(true);
        }
    };
    const onCropComplete = async ({ vertical, horizontal })=>{
        setLoading(true);
        setError("");
        try {
            const sourceForCompression = formData.content_type === "video" ? vertical.url : tempMediaUrl;
            if (!sourceForCompression) throw new Error("No source found for thumbnail processing");
            const compressedResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$cropUtils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getCroppedImage"])(sourceForCompression, vertical.pixelCrop, {
                maxWidth: 10,
                maxHeight: 10,
                quality: 0.2
            });
            const vFormData = new FormData();
            vFormData.append("image", vertical.file);
            vFormData.append("folder", "images/original");
            const sFormData = new FormData();
            sFormData.append("image", horizontal.file);
            sFormData.append("folder", "images/square");
            const cFormData = new FormData();
            cFormData.append("image", compressedResult.file);
            cFormData.append("folder", "images/compressed");
            const [vRes, sRes, cRes] = await Promise.all([
                fetch(`${API_BASE}/api/upload/image`, {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: vFormData
                }),
                fetch(`${API_BASE}/api/upload/image`, {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: sFormData
                }),
                fetch(`${API_BASE}/api/upload/image`, {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: cFormData
                })
            ]);
            if (!vRes.ok || !sRes.ok || !cRes.ok) throw new Error("Thumbnail upload failed");
            const [vJson, sJson, cJson] = await Promise.all([
                vRes.json(),
                sRes.json(),
                cRes.json()
            ]);
            const vUrl = vJson.data?.url || vJson.url;
            const sUrl = sJson.data?.url || sJson.url;
            const cUrl = cJson.data?.url || cJson.url;
            setFormData((prev)=>({
                    ...prev,
                    vertical_content_url: vUrl,
                    square_content_url: sUrl,
                    compressed_content_url: cUrl,
                    // FIX: If video, keep the original video URL. If image, use the vertical crop.
                    content_url: prev.content_type === "video" ? prev.content_url : vUrl
                }));
        } catch (err) {
            console.error(err);
            setError("Failed to process and upload thumbnails.");
        } finally{
            setLoading(false);
            setShowImageCrop(false);
            setShowVideoPicker(false);
        }
    };
    // const handleSubmit = async (e: React.FormEvent) => {
    //   e.preventDefault();
    //   setLoading(true);
    //   setError("");
    //   try {
    //     // Build payload matching backend expectations
    //     const payload: any = {
    //       type_id: parseInt(formData.type_id),
    //       title: formData.title,
    //       short_description: formData.short_description,
    //       long_description: formData.long_description,
    //       content_type: formData.content_type,
    //       content_url: formData.content_url,
    //       redirect_url: formData.redirect_url,
    //       is_active: formData.is_active,
    //       is_featured: formData.is_featured,
    //       is_breaking: formData.is_breaking,
    //       fullscreen: formData.fullscreen,
    //       priority_score: parseFloat(formData.priority_score.toString()),
    //       tags: formData.tags ? formData.tags.split(",").map((t) => t.trim()).filter(t => t) : [],
    //       category: formData.category,
    //       // Add latitude/longitude separately for backend to convert to geo_point
    //       latitude: formData.latitude ? parseFloat(formData.latitude) : null,
    //       longitude: formData.longitude ? parseFloat(formData.longitude) : null,
    //       // Location / area fields
    //       area_names: formData.area_names ? formData.area_names.split(",").map((a: string) => a.trim()).filter((a: string) => a) : [],
    //       // radius_km: formData.radius_km !== "" ? parseFloat(formData.radius_km.toString()) : null,
    //         radius_km: formData.radius_km !== "" && formData.radius_km !== "0" ? 
    // parseFloat(formData.radius_km.toString()) : 
    // null,
    //       is_strict_location: formData.is_strict_location,
    //       // Expiration dates
    //       relevance_expires_at: formData.relevance_expires_at || null,
    //       expires_at: formData.expires_at || null,
    //       // Image thumbnails
    //       vertical_content_url: formData.vertical_content_url,
    //       square_content_url: formData.square_content_url,
    //       compressed_content_url: formData.compressed_content_url,
    //     };
    //     // Add conditional validation based on content_type
    //     if (formData.content_type !== 'text' && !formData.content_url) {
    //       setError("Content URL is required for image/video types");
    //       setLoading(false);
    //       return;
    //     }
    //     if ((formData.content_type === 'image' || formData.content_type === 'video') && 
    //         (!formData.vertical_content_url || !formData.square_content_url || !formData.compressed_content_url)) {
    //       setError("Vertical, square, and compressed thumbnails are required for image/video content");
    //       setLoading(false);
    //       return;
    //     }
    //     // Validate priority score
    //     const priorityScore = parseFloat(formData.priority_score.toString());
    //     if (priorityScore < 0 || priorityScore > 1) {
    //       setError("Priority score must be between 0 and 1");
    //       setLoading(false);
    //       return;
    //     }
    //     // Remove empty values
    //     Object.keys(payload).forEach(key => {
    //       if (payload[key] === null || payload[key] === undefined || payload[key] === "") {
    //         delete payload[key];
    //       }
    //     });
    //     const response = await fetch(`${API_BASE}/api/news${editNews ? `/${editNews.news_id}` : ''}`, {
    //       method: editNews ? "PUT" : "POST",
    //       headers: {
    //         "Content-Type": "application/json",
    //         Authorization: `Bearer ${token}`
    //       },
    //       body: JSON.stringify(payload),
    //     });
    //     if (!response.ok) {
    //       const errData = await response.json();
    //       throw new Error(errData.message || "Submission failed");
    //     }
    //     onSuccess();
    //   } catch (err: any) {
    //     setError(err.message);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            // Create geo_point string from latitude/longitude
            let geoPoint = null;
            if (formData.latitude && formData.longitude) {
                // Backend expects: POINT(longitude latitude)
                geoPoint = `POINT(${formData.longitude} ${formData.latitude})`;
            }
            // Build payload matching backend expectations
            const payload = {
                type_id: parseInt(formData.type_id),
                title: formData.title,
                short_description: formData.short_description,
                long_description: formData.long_description,
                content_type: formData.content_type,
                content_url: formData.content_url,
                redirect_url: formData.redirect_url,
                tags: formData.tags ? formData.tags.split(",").map((t)=>t.trim()).filter((t)=>t) : [],
                category: formData.category,
                area_names: formData.area_names ? formData.area_names.split(",").map((a)=>a.trim()).filter((a)=>a) : [],
                radius_km: formData.radius_km !== "" && formData.radius_km !== "0" ? parseFloat(formData.radius_km.toString()) : null,
                is_strict_location: formData.is_strict_location,
                is_active: formData.is_active,
                is_featured: formData.is_featured,
                is_breaking: formData.is_breaking,
                priority_score: parseFloat(formData.priority_score.toString()),
                relevance_expires_at: formData.relevance_expires_at || null,
                expires_at: formData.expires_at || null,
                fullscreen: formData.fullscreen,
                vertical_content_url: formData.vertical_content_url,
                square_content_url: formData.square_content_url,
                compressed_content_url: formData.compressed_content_url,
                geo_point: geoPoint // ADD THIS LINE - send geo_point instead of latitude/longitude
            };
            // Add conditional validation based on content_type
            if (formData.content_type !== 'text' && !formData.content_url) {
                setError("Content URL is required for image/video types");
                setLoading(false);
                return;
            }
            if ((formData.content_type === 'image' || formData.content_type === 'video') && (!formData.vertical_content_url || !formData.square_content_url || !formData.compressed_content_url)) {
                setError("Vertical, square, and compressed thumbnails are required for image/video content");
                setLoading(false);
                return;
            }
            // Validate priority score
            const priorityScore = parseFloat(formData.priority_score.toString());
            if (priorityScore < 0 || priorityScore > 1) {
                setError("Priority score must be between 0 and 1");
                setLoading(false);
                return;
            }
            // Remove empty values
            Object.keys(payload).forEach((key)=>{
                // Keep null for geo_point so backend can reset it if "Other" is selected
                if (key === 'geo_point' && payload[key] === null) return;
                if (payload[key] === null || payload[key] === undefined || payload[key] === "") {
                    delete payload[key];
                }
            });
            const response = await fetch(`${API_BASE}/api/news${editNews ? `/${editNews.news_id}` : ''}`, {
                method: editNews ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });
            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.message || "Submission failed");
            }
            onSuccess();
        } catch (err) {
            setError(err.message);
        } finally{
            setLoading(false);
        }
    };
    const titleCharCount = formData.title.length;
    const shortDescCharCount = formData.short_description.length;
    const priorityScore = parseFloat(formData.priority_score.toString());
    if (isLoadingDraft) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-center min-h-screen bg-background",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5625,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground",
                        children: "Loading..."
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5626,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5624,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/admin/news-form.tsx",
            lineNumber: 5623,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: handleSubmit,
        className: "space-y-4",
        children: [
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                variant: "destructive",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                    children: error
                }, void 0, false, {
                    fileName: "[project]/components/admin/news-form.tsx",
                    lineNumber: 5635,
                    columnNumber: 46
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5635,
                columnNumber: 17
            }, this),
            draftRestored && !editNews && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                    children: "Draft restored"
                }, void 0, false, {
                    fileName: "[project]/components/admin/news-form.tsx",
                    lineNumber: 5636,
                    columnNumber: 45
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5636,
                columnNumber: 38
            }, this),
            formData.content_type !== 'text' && !formData.content_url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                variant: "destructive",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                    children: [
                        "Content URL is required for ",
                        formData.content_type,
                        " content type"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/news-form.tsx",
                    lineNumber: 5641,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5640,
                columnNumber: 9
            }, this),
            (formData.content_type === 'image' || formData.content_type === 'video') && (!formData.vertical_content_url || !formData.square_content_url || !formData.compressed_content_url) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                variant: "destructive",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                    children: [
                        "Please upload and crop thumbnails (vertical, square, and compressed) for ",
                        formData.content_type,
                        " content"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/news-form.tsx",
                    lineNumber: 5650,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5649,
                columnNumber: 11
            }, this),
            priorityScore < 0 || priorityScore > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                variant: "destructive",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                    children: "Priority score must be between 0 and 1"
                }, void 0, false, {
                    fileName: "[project]/components/admin/news-form.tsx",
                    lineNumber: 5658,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5657,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-sm font-medium",
                                children: "News Type *"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5666,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: formData.type_id,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        type_id: e.target.value
                                    }),
                                className: "w-full px-3 py-2 border rounded-md bg-background",
                                required: true,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "",
                                        children: "Select type"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/news-form.tsx",
                                        lineNumber: 5673,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "1",
                                        children: "Image"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/news-form.tsx",
                                        lineNumber: 5674,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "2",
                                        children: "Video"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/news-form.tsx",
                                        lineNumber: 5675,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "3",
                                        children: "Text"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/news-form.tsx",
                                        lineNumber: 5676,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5667,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5665,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-sm font-medium",
                                children: "Category *"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5681,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                multiple: true,
                                value: formData.category,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        category: Array.from(e.target.selectedOptions).map((o)=>o.value)
                                    }),
                                className: "w-full px-3 py-2 border rounded-md bg-background",
                                required: true,
                                children: categories.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: cat.category_name,
                                        children: cat.category_name
                                    }, cat.id, false, {
                                        fileName: "[project]/components/admin/news-form.tsx",
                                        lineNumber: 5689,
                                        columnNumber: 38
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5682,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5680,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5664,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "text-sm font-medium flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Title *"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5696,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `text-xs ${titleCharCount > titleMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`,
                                children: [
                                    titleCharCount,
                                    "/",
                                    titleMaxLength
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5697,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5695,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                        value: formData.title,
                        onChange: (e)=>setFormData({
                                ...formData,
                                title: e.target.value
                            }),
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5701,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5694,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "text-sm font-medium flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Short Description *"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5706,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `text-xs ${shortDescCharCount > shortDescriptionMaxLength ? 'text-yellow-600' : 'text-muted-foreground'}`,
                                children: [
                                    shortDescCharCount,
                                    "/",
                                    shortDescriptionMaxLength
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5707,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5705,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Textarea"], {
                        value: formData.short_description,
                        onChange: (e)=>setFormData({
                                ...formData,
                                short_description: e.target.value
                            }),
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5711,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5704,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "text-sm font-medium",
                        children: "Content Type *"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5715,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: formData.content_type,
                        onChange: (e)=>setFormData({
                                ...formData,
                                content_type: e.target.value
                            }),
                        className: "w-full px-3 py-2 border rounded-md bg-background",
                        required: true,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "text",
                                children: "Text Only"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5722,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "image",
                                children: "Image"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5723,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "video",
                                children: "Video"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5724,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5716,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5714,
                columnNumber: 7
            }, this),
            (formData.content_type === "image" || formData.content_type === "video") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2 border p-4 rounded-md bg-slate-50",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "text-sm font-medium",
                        children: "Upload Media & Pick Thumbnails"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5730,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$media$2d$upload$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        token: token,
                        mediaType: formData.content_type,
                        onUploadSuccess: handleMediaUpload,
                        currentUrl: formData.content_url
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5731,
                        columnNumber: 11
                    }, this),
                    (formData.vertical_content_url || formData.square_content_url) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4 bg-white p-3 rounded border shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-4 items-center justify-center",
                                children: [
                                    formData.vertical_content_url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[10px] block font-bold uppercase text-slate-500 mb-1",
                                                children: "9:16 Vertical"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/news-form.tsx",
                                                lineNumber: 5743,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: formData.vertical_content_url,
                                                className: "h-32 w-auto border rounded shadow-sm",
                                                alt: "Vertical"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/news-form.tsx",
                                                lineNumber: 5744,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/news-form.tsx",
                                        lineNumber: 5742,
                                        columnNumber: 19
                                    }, this),
                                    formData.square_content_url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[10px] block font-bold uppercase text-slate-500 mb-1",
                                                children: "1:1 Square"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/news-form.tsx",
                                                lineNumber: 5749,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: formData.square_content_url,
                                                className: "w-48 h-auto object-cover border rounded shadow-sm",
                                                alt: "Square"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/news-form.tsx",
                                                lineNumber: 5750,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/news-form.tsx",
                                        lineNumber: 5748,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5740,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 flex justify-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "button",
                                    variant: "outline",
                                    size: "sm",
                                    onClick: ()=>{
                                        setTempMediaUrl(formData.vertical_content_url || formData.content_url);
                                        setShowImageCrop(true);
                                    },
                                    children: "✎ Edit Crop / Re-crop Images"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/news-form.tsx",
                                    lineNumber: 5756,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5755,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5739,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5729,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                children: [
                    formData.content_type === "text" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-sm font-medium",
                                children: "Content URL"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5776,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                type: "url",
                                value: formData.content_url,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        content_url: e.target.value
                                    }),
                                placeholder: "https://example.com/image.png"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5777,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5775,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-sm font-medium",
                                children: "Redirect URL"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5787,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                type: "url",
                                value: formData.redirect_url,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        redirect_url: e.target.value
                                    }),
                                placeholder: "https://example.com"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5788,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5786,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5773,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "text-sm font-medium",
                        children: "Tags (comma-separated)"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5798,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                        value: formData.tags,
                        onChange: (e)=>setFormData({
                                ...formData,
                                tags: e.target.value
                            }),
                        placeholder: "tag1, tag2, tag3"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5799,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5797,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-sm font-medium",
                                children: "Area Names (comma-separated)"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5808,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                value: formData.area_names,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        area_names: e.target.value
                                    }),
                                placeholder: "Neighborhood A, Neighborhood B"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5809,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5807,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-sm font-medium",
                                children: "Radius (km)"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5816,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                type: "number",
                                step: "any",
                                value: formData.radius_km,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        radius_km: e.target.value
                                    }),
                                placeholder: "e.g., 5"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5817,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5815,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5806,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-4 mt-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-sm font-medium",
                                children: "Relevance Expires At"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5829,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                type: "datetime-local",
                                value: formData.relevance_expires_at,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        relevance_expires_at: e.target.value
                                    })
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5830,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5828,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-sm font-medium",
                                children: "Expires At"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5837,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                type: "datetime-local",
                                value: formData.expires_at,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        expires_at: e.target.value
                                    })
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5838,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5836,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5827,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "text-sm font-medium",
                        children: "District (West Bengal) *"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5847,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: formData.district,
                        onChange: (e)=>{
                            const districtName = e.target.value;
                            if (districtName === "Other") {
                                setFormData({
                                    ...formData,
                                    district: "Other",
                                    latitude: "",
                                    longitude: ""
                                });
                                return;
                            }
                            const district = WEST_BENGAL_DISTRICTS.find((d)=>d.name === districtName);
                            if (district) {
                                setFormData({
                                    ...formData,
                                    district: districtName,
                                    latitude: district.lat,
                                    longitude: district.lng
                                });
                            } else {
                                setFormData({
                                    ...formData,
                                    district: "",
                                    latitude: "",
                                    longitude: ""
                                });
                            }
                        },
                        className: "w-full px-3 py-2 border rounded-md bg-background",
                        required: true,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Select a district"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5881,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "Other",
                                children: "Other (No Location)"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5882,
                                columnNumber: 11
                            }, this),
                            WEST_BENGAL_DISTRICTS.map((district)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: district.name,
                                    children: district.name
                                }, district.name, false, {
                                    fileName: "[project]/components/admin/news-form.tsx",
                                    lineNumber: 5884,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5848,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-muted-foreground",
                        children: [
                            "Coordinates will be automatically sent: ",
                            formData.latitude && formData.longitude ? `${parseFloat(formData.latitude).toFixed(4)}, ${parseFloat(formData.longitude).toFixed(4)}` : "None"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5889,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5846,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-2 md:grid-cols-4 gap-4 mt-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "flex items-center gap-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                checked: formData.is_active,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        is_active: e.target.checked
                                    })
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5898,
                                columnNumber: 11
                            }, this),
                            "Active"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5897,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "flex items-center gap-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                checked: formData.is_featured,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        is_featured: e.target.checked
                                    })
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5902,
                                columnNumber: 11
                            }, this),
                            "Featured"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5901,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "flex items-center gap-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                checked: formData.is_breaking,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        is_breaking: e.target.checked
                                    })
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5906,
                                columnNumber: 11
                            }, this),
                            "Breaking"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5905,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "flex items-center gap-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                checked: formData.fullscreen,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        fullscreen: e.target.checked
                                    })
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5910,
                                columnNumber: 11
                            }, this),
                            "Fullscreen"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5909,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "flex items-center gap-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                checked: formData.is_strict_location,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        is_strict_location: e.target.checked
                                    })
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5914,
                                columnNumber: 11
                            }, this),
                            "Strict Location"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5913,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-sm font-medium",
                                children: "Priority"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5918,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                type: "number",
                                min: "0",
                                max: "1",
                                step: "0.1",
                                value: formData.priority_score,
                                onChange: (e)=>setFormData({
                                        ...formData,
                                        priority_score: parseFloat(e.target.value) || 0.5
                                    })
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-form.tsx",
                                lineNumber: 5919,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5917,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5896,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2 pt-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "outline",
                        onClick: ()=>setShowPreview(true),
                        className: "flex-1",
                        children: "Preview"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5931,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "submit",
                        disabled: loading || !formData.content_url || formData.content_type !== 'text' && (!formData.vertical_content_url || !formData.square_content_url || !formData.compressed_content_url) || priorityScore < 0 || priorityScore > 1,
                        className: "flex-1",
                        children: loading ? "Processing..." : editNews ? "Update News" : "Create News"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-form.tsx",
                        lineNumber: 5932,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5930,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$DualCropper$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                open: showImageCrop,
                image: tempMediaUrl ?? "",
                onClose: ()=>setShowImageCrop(false),
                onDone: onCropComplete
            }, void 0, false, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5950,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$VideoThumbnailPicker$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                open: showVideoPicker,
                videoUrl: tempMediaUrl,
                onClose: ()=>setShowVideoPicker(false),
                onDone: onCropComplete
            }, void 0, false, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5957,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$content$2d$preview$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                open: showPreview,
                onClose: ()=>setShowPreview(false),
                data: {
                    ...formData,
                    type: "news",
                    content_url: formData.vertical_content_url || formData.content_url
                }
            }, void 0, false, {
                fileName: "[project]/components/admin/news-form.tsx",
                lineNumber: 5964,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/news-form.tsx",
        lineNumber: 5633,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ui/badge.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Badge",
    ()=>Badge,
    "badgeVariants",
    ()=>badgeVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$slot$40$1$2e$2$2e$4_$40$types$2b$react$40$18$2e$0$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@radix-ui+react-slot@1.2.4_@types+react@18.0.0_react@18.3.1/node_modules/@radix-ui/react-slot/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
;
const badgeVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])('inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden', {
    variants: {
        variant: {
            default: 'border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90',
            secondary: 'border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90',
            destructive: 'border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
            outline: 'text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground'
        }
    },
    defaultVariants: {
        variant: 'default'
    }
});
function Badge({ className, variant, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$slot$40$1$2e$2$2e$4_$40$types$2b$react$40$18$2e$0$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Slot"] : 'span';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "badge",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(badgeVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/badge.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/ui/label.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Label",
    ()=>Label
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$label$40$2$2e$1$2e$8_$40$types$2b$react$2d$dom$40$18$2e$0$2e$0_$40$types$2b$react$40$18$2e$0$2e$0_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@radix-ui+react-label@2.1.8_@types+react-dom@18.0.0_@types+react@18.0.0_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/@radix-ui/react-label/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function Label({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$label$40$2$2e$1$2e$8_$40$types$2b$react$2d$dom$40$18$2e$0$2e$0_$40$types$2b$react$40$18$2e$0$2e$0_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "label",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/label.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/components/admin/news-detail-modal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>NewsDetailModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/alert.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/badge.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/square-pen.js [app-ssr] (ecmascript) <export default as Edit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
"use client";
;
;
;
;
;
;
;
// const API_BASE = "https://api.clicknbit.in"
const API_BASE = "";
function NewsDetailModal({ newsId, token, onClose, onEdit, onDelete }) {
    const [news, setNews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [deleting, setDeleting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchNewsDetail = async ()=>{
            try {
                setLoading(true);
                const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                if (!response.ok) throw new Error("Failed to fetch news details");
                const data = await response.json();
                setNews(data.data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load news details");
            } finally{
                setLoading(false);
            }
        };
        fetchNewsDetail();
    }, [
        newsId,
        token
    ]);
    const handleDelete = async ()=>{
        if (!confirm("Are you sure you want to delete this news article? This action cannot be undone.")) {
            return;
        }
        try {
            setDeleting(true);
            setError("");
            const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            if (!response.ok) {
                throw new Error("Failed to delete news article");
            }
            if (onDelete) {
                onDelete();
            }
            onClose();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to delete news");
        } finally{
            setDeleting(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
            className: "w-full max-w-2xl max-h-[90vh] overflow-y-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                    className: "flex flex-row items-start justify-between space-y-0 pb-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                    children: "News Details"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 115,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                                    children: "Full analytics and information"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 116,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                            lineNumber: 114,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "destructive",
                                    size: "sm",
                                    onClick: handleDelete,
                                    disabled: deleting,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                            className: "h-4 w-4 mr-1"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 120,
                                            columnNumber: 15
                                        }, this),
                                        deleting ? "Deleting..." : "Delete"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 119,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    size: "sm",
                                    onClick: ()=>{
                                        onEdit(newsId);
                                        onClose();
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__["Edit"], {
                                            className: "h-4 w-4 mr-1"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 131,
                                            columnNumber: 15
                                        }, this),
                                        "Edit"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 123,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "ghost",
                                    size: "sm",
                                    onClick: onClose,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/news-detail-modal.tsx",
                                        lineNumber: 135,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 134,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                            lineNumber: 118,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                    lineNumber: 113,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                    className: "space-y-6",
                    children: [
                        error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                            variant: "destructive",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                                children: error
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-detail-modal.tsx",
                                lineNumber: 143,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                            lineNumber: 142,
                            columnNumber: 13
                        }, this),
                        loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-center py-12",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/news-detail-modal.tsx",
                                        lineNumber: 150,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-muted-foreground",
                                        children: "Loading details..."
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/news-detail-modal.tsx",
                                        lineNumber: 151,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/news-detail-modal.tsx",
                                lineNumber: 149,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                            lineNumber: 148,
                            columnNumber: 13
                        }, this) : news ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                news.content_type === "image" && news.content_url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full rounded-lg overflow-hidden",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: news.content_url || "/placeholder.svg",
                                        alt: news.title,
                                        className: "w-full h-64 object-cover",
                                        onError: (e)=>{
                                            e.currentTarget.src = "/news-image.jpg";
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/news-detail-modal.tsx",
                                        lineNumber: 158,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 157,
                                    columnNumber: 17
                                }, this),
                                news.content_type === "video" && news.content_url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full rounded-lg overflow-hidden bg-black",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                                        src: news.content_url,
                                        controls: true,
                                        className: "w-full h-64 object-contain",
                                        style: {
                                            aspectRatio: "16/9"
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/news-detail-modal.tsx",
                                        lineNumber: 171,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 170,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-2xl font-bold",
                                            children: news.title
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 182,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-muted-foreground",
                                            children: news.short_description
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 183,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-2",
                                            children: [
                                                Array.isArray(news.category) ? news.category.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                        variant: "outline",
                                                        children: c
                                                    }, c, false, {
                                                        fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                        lineNumber: 187,
                                                        columnNumber: 23
                                                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                    variant: "outline",
                                                    children: news.category
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 192,
                                                    columnNumber: 21
                                                }, this),
                                                news.content_type && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                    variant: "outline",
                                                    children: news.content_type.toUpperCase()
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 194,
                                                    columnNumber: 41
                                                }, this),
                                                news.is_featured && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                    className: "bg-purple-500",
                                                    children: "Featured"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 195,
                                                    columnNumber: 40
                                                }, this),
                                                news.is_breaking && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                    className: "bg-red-500",
                                                    children: "Breaking"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 196,
                                                    columnNumber: 40
                                                }, this),
                                                news.is_active && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                    className: "bg-green-500",
                                                    children: "Active"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 197,
                                                    columnNumber: 38
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 184,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 181,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-3 gap-4 p-4 bg-muted rounded-lg",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-muted-foreground",
                                                    children: "Views"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 204,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-2xl font-bold",
                                                    children: news.metrics.view_count
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 205,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 203,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-muted-foreground",
                                                    children: "Likes"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 208,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-2xl font-bold",
                                                    children: news.metrics.like_count
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 209,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 207,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-muted-foreground",
                                                    children: "Comments"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 212,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-2xl font-bold",
                                                    children: news.metrics.comment_count
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 213,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 211,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 202,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold",
                                            children: "Full Description"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 219,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-muted-foreground",
                                            children: news.long_description
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 220,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 218,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 gap-4",
                                    children: [
                                        news.content_type === "text" && news.content_url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm font-medium mb-1",
                                                    children: "Content URL"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 227,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: news.content_url,
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                    className: "text-sm text-blue-500 hover:underline truncate",
                                                    children: news.content_url
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 228,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 226,
                                            columnNumber: 19
                                        }, this),
                                        news.redirect_url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm font-medium mb-1",
                                                    children: "Redirect URL"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 240,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: news.redirect_url,
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                    className: "text-sm text-blue-500 hover:underline truncate",
                                                    children: news.redirect_url
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 241,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 239,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 224,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 gap-4 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-muted-foreground",
                                                    children: "Author"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 256,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-medium",
                                                    children: news.author_name
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 257,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 255,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-muted-foreground",
                                                    children: "Priority Score"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 260,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-medium",
                                                    children: news.priority_score
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 261,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 259,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-muted-foreground",
                                                    children: "Created"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 264,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-medium",
                                                    children: new Date(news.created_at).toLocaleString()
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 265,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 263,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-muted-foreground",
                                                    children: "Tags"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 268,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap gap-1 mt-1",
                                                    children: news.tags.map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                            variant: "secondary",
                                                            className: "text-xs",
                                                            children: tag
                                                        }, tag, false, {
                                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                            lineNumber: 271,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 269,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 267,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 254,
                                    columnNumber: 15
                                }, this),
                                news.comments && news.comments.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-3 border-t pt-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold",
                                            children: [
                                                "Comments (",
                                                news.comments.length,
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 282,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-2 max-h-64 overflow-y-auto",
                                            children: news.comments.map((comment)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "p-3 bg-muted rounded-lg text-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between items-start mb-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "font-medium",
                                                                    children: comment.user_name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                                    lineNumber: 287,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs text-muted-foreground",
                                                                    children: new Date(comment.created_at).toLocaleString()
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                                    lineNumber: 288,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                            lineNumber: 286,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-muted-foreground",
                                                            children: comment.text
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                            lineNumber: 292,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, comment.id, true, {
                                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                                    lineNumber: 285,
                                                    columnNumber: 23
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/news-detail-modal.tsx",
                                            lineNumber: 283,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                                    lineNumber: 281,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/news-detail-modal.tsx",
                    lineNumber: 140,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/admin/news-detail-modal.tsx",
            lineNumber: 112,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/admin/news-detail-modal.tsx",
        lineNumber: 111,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/admin/news-list.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>NewsList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/alert.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/badge.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/label.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/bell.js [app-ssr] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/circle-x.js [app-ssr] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$news$2d$detail$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/news-detail-modal.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
// const API_BASE = "https://api.clicknbit.in"
const API_BASE = "";
function NewsList({ token, searchQuery, refreshTrigger, onEdit }) {
    const [news, setNews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [total, setTotal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [selectedNewsId, setSelectedNewsId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // --- Notification State ---
    const [isNotifyOpen, setIsNotifyOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [sendingNotify, setSendingNotify] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [notifyData, setNotifyData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        news_id: "",
        title: ""
    });
    const limit = 10;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchNews = async ()=>{
            try {
                setLoading(true);
                const query = new URLSearchParams({
                    page: page.toString(),
                    limit: limit.toString(),
                    ...searchQuery && {
                        search: searchQuery
                    }
                });
                const response = await fetch(`${API_BASE}/api/news?${query}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                if (!response.ok) {
                    throw new Error("Failed to fetch news");
                }
                const data = await response.json();
                setNews(Array.isArray(data.data) ? data.data : []);
                setTotal(data.pagination?.total_items || 0);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load news");
            } finally{
                setLoading(false);
            }
        };
        fetchNews();
    }, [
        token,
        page,
        searchQuery,
        refreshTrigger
    ]);
    const handleNewsClick = (newsId)=>{
        setSelectedNewsId(newsId);
    };
    // --- Notification Handlers ---
    const handleNotifyClick = (e, item)=>{
        e.stopPropagation();
        setNotifyData({
            news_id: item.id,
            title: item.title
        });
        setIsNotifyOpen(true);
    };
    const closeNotifyModal = ()=>{
        setIsNotifyOpen(false);
        setSendingNotify(false);
        setNotifyData({
            news_id: "",
            title: ""
        });
    };
    const sendNotification = async ()=>{
        // Validation check removed for description
        if (!notifyData.title) return;
        try {
            setSendingNotify(true);
            const response = await fetch(`${API_BASE}/api/news/send-notification`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(notifyData) // Only sends news_id and title now
            });
            if (!response.ok) {
                const errorData = await response.json().catch(()=>({}));
                throw new Error(errorData.message || "Failed to send notification");
            }
            // Success
            alert("Notification sent successfully!");
            // Update local state to reflect that this item is now notified (showing green tick immediately)
            setNews((prevNews)=>prevNews.map((item)=>item.id === notifyData.news_id ? {
                        ...item,
                        is_notified: true
                    } : item));
            closeNotifyModal();
        } catch (err) {
            alert(err instanceof Error ? err.message : "Failed to send notification");
        } finally{
            setSendingNotify(false);
        }
    };
    const handleDelete = ()=>{
        // Re-fetch logic
        const fetchNews = async ()=>{
            try {
                setLoading(true);
                const query = new URLSearchParams({
                    page: page.toString(),
                    limit: limit.toString(),
                    ...searchQuery && {
                        search: searchQuery
                    }
                });
                const response = await fetch(`${API_BASE}/api/news?${query}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                if (!response.ok) throw new Error("Failed to fetch news");
                const data = await response.json();
                setNews(Array.isArray(data.data) ? data.data : []);
                setTotal(data.pagination?.total_items || 0);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load news");
            } finally{
                setLoading(false);
            }
        };
        fetchNews();
    };
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-center py-12",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-list.tsx",
                        lineNumber: 179,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground",
                        children: "Loading news..."
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-list.tsx",
                        lineNumber: 180,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-list.tsx",
                lineNumber: 178,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/admin/news-list.tsx",
            lineNumber: 177,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4 relative",
        children: [
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                variant: "destructive",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                    children: error
                }, void 0, false, {
                    fileName: "[project]/components/admin/news-list.tsx",
                    lineNumber: 190,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/news-list.tsx",
                lineNumber: 189,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                children: "News Articles"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-list.tsx",
                                lineNumber: 196,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                                children: [
                                    "Total: ",
                                    total,
                                    " articles"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/news-list.tsx",
                                lineNumber: 197,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-list.tsx",
                        lineNumber: 195,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                        children: [
                            news.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center py-8",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-muted-foreground",
                                    children: "No news articles found"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/news-list.tsx",
                                    lineNumber: 202,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-list.tsx",
                                lineNumber: 201,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: news.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border rounded-lg p-4 hover:bg-muted/50 transition-colors cursor-pointer",
                                        onClick: ()=>handleNewsClick(item.id),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "font-semibold text-sm",
                                                            children: item.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                            lineNumber: 214,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-muted-foreground mt-1",
                                                            children: item.short_description
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                            lineNumber: 215,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex flex-wrap gap-2 mt-2",
                                                            children: [
                                                                Array.isArray(item.category) ? item.category.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                                        variant: "outline",
                                                                        className: "text-xs",
                                                                        children: c
                                                                    }, c, false, {
                                                                        fileName: "[project]/components/admin/news-list.tsx",
                                                                        lineNumber: 219,
                                                                        columnNumber: 29
                                                                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                                    variant: "outline",
                                                                    className: "text-xs",
                                                                    children: item.category
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/admin/news-list.tsx",
                                                                    lineNumber: 224,
                                                                    columnNumber: 27
                                                                }, this),
                                                                item.is_featured && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                                    className: "text-xs bg-purple-500",
                                                                    children: "Featured"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/admin/news-list.tsx",
                                                                    lineNumber: 228,
                                                                    columnNumber: 46
                                                                }, this),
                                                                item.is_breaking && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                                    className: "text-xs bg-red-500",
                                                                    children: "Breaking"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/admin/news-list.tsx",
                                                                    lineNumber: 229,
                                                                    columnNumber: 46
                                                                }, this),
                                                                item.is_active && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                                    className: "text-xs bg-green-500",
                                                                    children: "Active"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/admin/news-list.tsx",
                                                                    lineNumber: 230,
                                                                    columnNumber: 44
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                            lineNumber: 216,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/admin/news-list.tsx",
                                                    lineNumber: 213,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-right space-y-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-end items-center gap-2 mb-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                    variant: "outline",
                                                                    size: "sm",
                                                                    className: "h-7 px-2 text-xs gap-1",
                                                                    onClick: (e)=>handleNotifyClick(e, item),
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
                                                                            className: "h-3 w-3"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                                            lineNumber: 243,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        " Notify"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/admin/news-list.tsx",
                                                                    lineNumber: 237,
                                                                    columnNumber: 25
                                                                }, this),
                                                                item.is_notified ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    title: "Notification Sent",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                        className: "h-5 w-5 text-green-600"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/admin/news-list.tsx",
                                                                        lineNumber: 248,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/admin/news-list.tsx",
                                                                    lineNumber: 247,
                                                                    columnNumber: 27
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    title: "Not Notified",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                                                        className: "h-5 w-5 text-red-500 opacity-60"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/admin/news-list.tsx",
                                                                        lineNumber: 252,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/admin/news-list.tsx",
                                                                    lineNumber: 251,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                            lineNumber: 236,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex gap-4 justify-end text-xs",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-muted-foreground",
                                                                            children: "Views"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                                            lineNumber: 259,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "font-semibold",
                                                                            children: item.view_count
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                                            lineNumber: 260,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/admin/news-list.tsx",
                                                                    lineNumber: 258,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-muted-foreground",
                                                                            children: "Likes"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                                            lineNumber: 263,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "font-semibold",
                                                                            children: item.like_count
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                                            lineNumber: 264,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/admin/news-list.tsx",
                                                                    lineNumber: 262,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-muted-foreground",
                                                                            children: "Comments"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                                            lineNumber: 267,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "font-semibold",
                                                                            children: item.comment_count
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                                            lineNumber: 268,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/admin/news-list.tsx",
                                                                    lineNumber: 266,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                            lineNumber: 257,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-muted-foreground",
                                                            children: [
                                                                "Priority: ",
                                                                item.priority_score
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                            lineNumber: 271,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-muted-foreground",
                                                            children: new Date(item.created_at).toLocaleDateString()
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/admin/news-list.tsx",
                                                            lineNumber: 272,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/admin/news-list.tsx",
                                                    lineNumber: 233,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/news-list.tsx",
                                            lineNumber: 212,
                                            columnNumber: 19
                                        }, this)
                                    }, item.id, false, {
                                        fileName: "[project]/components/admin/news-list.tsx",
                                        lineNumber: 207,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-list.tsx",
                                lineNumber: 205,
                                columnNumber: 13
                            }, this),
                            total > limit && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between mt-6 pt-4 border-t",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground",
                                        children: [
                                            "Page ",
                                            page,
                                            " of ",
                                            Math.ceil(total / limit)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/news-list.tsx",
                                        lineNumber: 282,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                variant: "outline",
                                                size: "sm",
                                                onClick: ()=>setPage((p)=>Math.max(1, p - 1)),
                                                disabled: page === 1,
                                                children: "Previous"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/news-list.tsx",
                                                lineNumber: 286,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                variant: "outline",
                                                size: "sm",
                                                onClick: ()=>setPage((p)=>p + 1),
                                                disabled: page >= Math.ceil(total / limit),
                                                children: "Next"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/news-list.tsx",
                                                lineNumber: 294,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/news-list.tsx",
                                        lineNumber: 285,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/news-list.tsx",
                                lineNumber: 281,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-list.tsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-list.tsx",
                lineNumber: 194,
                columnNumber: 7
            }, this),
            selectedNewsId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$news$2d$detail$2d$modal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                newsId: selectedNewsId,
                token: token,
                onClose: ()=>setSelectedNewsId(null),
                onEdit: onEdit,
                onDelete: handleDelete
            }, void 0, false, {
                fileName: "[project]/components/admin/news-list.tsx",
                lineNumber: 309,
                columnNumber: 9
            }, this),
            isNotifyOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                    className: "w-full max-w-md bg-background shadow-lg relative",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                    children: "Send Notification"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/news-list.tsx",
                                    lineNumber: 323,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                                    children: "Confirm the title for the push notification."
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/news-list.tsx",
                                    lineNumber: 324,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/news-list.tsx",
                            lineNumber: 322,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                            htmlFor: "notify-title",
                                            children: "Title"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/news-list.tsx",
                                            lineNumber: 330,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                            id: "notify-title",
                                            value: notifyData.title,
                                            onChange: (e)=>setNotifyData({
                                                    ...notifyData,
                                                    title: e.target.value
                                                }),
                                            placeholder: "Notification Title"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/news-list.tsx",
                                            lineNumber: 331,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/news-list.tsx",
                                    lineNumber: 329,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-end gap-3 mt-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            onClick: closeNotifyModal,
                                            disabled: sendingNotify,
                                            children: "Cancel"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/news-list.tsx",
                                            lineNumber: 342,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            onClick: sendNotification,
                                            disabled: sendingNotify || !notifyData.title,
                                            children: sendingNotify ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                        className: "mr-2 h-4 w-4 animate-spin"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/admin/news-list.tsx",
                                                        lineNumber: 355,
                                                        columnNumber: 23
                                                    }, this),
                                                    " Sending..."
                                                ]
                                            }, void 0, true) : "Send"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/news-list.tsx",
                                            lineNumber: 349,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/news-list.tsx",
                                    lineNumber: 341,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/news-list.tsx",
                            lineNumber: 328,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/news-list.tsx",
                    lineNumber: 321,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/news-list.tsx",
                lineNumber: 320,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/news-list.tsx",
        lineNumber: 187,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/admin/top-10-management.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Top10Management
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/alert.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pin$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.454.0_react@18.3.1/node_modules/lucide-react/dist/esm/icons/pin.js [app-ssr] (ecmascript) <export default as Pin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/badge.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
const API_BASE = "";
function Top10Management({ token }) {
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [manualSlots, setManualSlots] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    // Search Modal State
    const [showSearch, setShowSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [targetRank, setTargetRank] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [searchResults, setSearchResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [recentNews, setRecentNews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [searching, setSearching] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loadingRecent, setLoadingRecent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const slots = Array.from({
        length: 10
    }, (_, i)=>i + 1);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        fetchManualSlots();
    }, [
        token
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (showSearch) {
            fetchRecentNews();
        }
    }, [
        showSearch
    ]);
    const fetchManualSlots = async ()=>{
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/api/news/manual-top10`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            const data = await res.json();
            if (data.success) {
                const map = {};
                data.data.forEach((item)=>{
                    map[item.rank] = item;
                });
                setManualSlots(map);
            }
        } catch (err) {
            setError("Failed to load top 10 configuration");
        } finally{
            setLoading(false);
        }
    };
    const fetchRecentNews = async ()=>{
        setLoadingRecent(true);
        try {
            const res = await fetch(`${API_BASE}/api/news?limit=20`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            const data = await res.json();
            if (data.success) {
                setRecentNews(data.data);
            }
        } catch (err) {
            console.error("Failed to load recent news", err);
        } finally{
            setLoadingRecent(false);
        }
    };
    const handleSearch = async (query)=>{
        setSearchQuery(query);
        if (query.length < 2) {
            setSearchResults([]);
            return;
        }
        setSearching(true);
        try {
            const res = await fetch(`${API_BASE}/api/news/search-news?q=${encodeURIComponent(query)}&limit=10`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            const data = await res.json();
            if (data.success) {
                setSearchResults(data.data);
            }
        } catch (err) {
            console.error("Search failed", err);
        } finally{
            setSearching(false);
        }
    };
    const assignSlot = async (news)=>{
        if (!targetRank) return;
        try {
            const res = await fetch(`${API_BASE}/api/news/manual-top10`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    rank: targetRank,
                    news_id: news.news_id
                })
            });
            if (res.ok) {
                setManualSlots((prev)=>({
                        ...prev,
                        [targetRank]: {
                            rank: targetRank,
                            news_id: news.news_id,
                            title: news.title,
                            short_description: news.short_description,
                            content_url: news.content_url
                        }
                    }));
                closeSearch();
            } else {
                setError("Failed to update slot");
            }
        } catch (err) {
            setError("Failed to update slot");
        }
    };
    const clearSlot = async (rank)=>{
        try {
            const res = await fetch(`${API_BASE}/api/news/manual-top10/${rank}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            if (res.ok) {
                setManualSlots((prev)=>{
                    const next = {
                        ...prev
                    };
                    delete next[rank];
                    return next;
                });
            }
        } catch (err) {
            setError("Failed to clear slot");
        }
    };
    const openSearch = (rank)=>{
        setTargetRank(rank);
        setShowSearch(true);
        setSearchQuery("");
        setSearchResults([]);
    };
    const closeSearch = ()=>{
        setShowSearch(false);
        setTargetRank(null);
    };
    // Determine which list to show
    const displayList = searchQuery.length >= 2 ? searchResults : recentNews;
    const isListLoading = searchQuery.length >= 2 ? searching : loadingRecent;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                variant: "destructive",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                    children: error
                }, void 0, false, {
                    fileName: "[project]/components/admin/top-10-management.tsx",
                    lineNumber: 190,
                    columnNumber: 52
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/top-10-management.tsx",
                lineNumber: 190,
                columnNumber: 23
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                children: slots.map((rank)=>{
                    const entry = manualSlots[rank];
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                        className: `border-2 ${entry ? 'border-primary/20 bg-primary/5' : 'border-dashed'}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                            className: "p-4 flex items-center gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-lg text-slate-500",
                                    children: rank
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/top-10-management.tsx",
                                    lineNumber: 198,
                                    columnNumber: 33
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-grow min-w-0",
                                    children: entry ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                        variant: "default",
                                                        className: "text-[10px] h-5",
                                                        children: "PINNED"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/admin/top-10-management.tsx",
                                                        lineNumber: 206,
                                                        columnNumber: 49
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        className: "font-medium truncate text-sm",
                                                        children: entry.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/admin/top-10-management.tsx",
                                                        lineNumber: 207,
                                                        columnNumber: 49
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/admin/top-10-management.tsx",
                                                lineNumber: 205,
                                                columnNumber: 45
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground truncate",
                                                children: entry.short_description
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/top-10-management.tsx",
                                                lineNumber: 209,
                                                columnNumber: 45
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/top-10-management.tsx",
                                        lineNumber: 204,
                                        columnNumber: 41
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-muted-foreground text-sm italic",
                                        children: "Auto-filled by algorithm"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/top-10-management.tsx",
                                        lineNumber: 212,
                                        columnNumber: 41
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/top-10-management.tsx",
                                    lineNumber: 202,
                                    columnNumber: 33
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-shrink-0 flex gap-1",
                                    children: entry ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                variant: "outline",
                                                size: "sm",
                                                onClick: ()=>openSearch(rank),
                                                children: "Change"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/top-10-management.tsx",
                                                lineNumber: 221,
                                                columnNumber: 45
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                variant: "ghost",
                                                size: "icon",
                                                onClick: ()=>clearSlot(rank),
                                                className: "text-destructive hover:text-destructive/80",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/top-10-management.tsx",
                                                    lineNumber: 225,
                                                    columnNumber: 49
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/top-10-management.tsx",
                                                lineNumber: 224,
                                                columnNumber: 45
                                            }, this)
                                        ]
                                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        size: "sm",
                                        onClick: ()=>openSearch(rank),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pin$3e$__["Pin"], {
                                                className: "h-3 w-3 mr-2"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/top-10-management.tsx",
                                                lineNumber: 230,
                                                columnNumber: 45
                                            }, this),
                                            "Select Story"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/top-10-management.tsx",
                                        lineNumber: 229,
                                        columnNumber: 41
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/top-10-management.tsx",
                                    lineNumber: 218,
                                    columnNumber: 33
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/top-10-management.tsx",
                            lineNumber: 197,
                            columnNumber: 29
                        }, this)
                    }, rank, false, {
                        fileName: "[project]/components/admin/top-10-management.tsx",
                        lineNumber: 196,
                        columnNumber: 25
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/components/admin/top-10-management.tsx",
                lineNumber: 192,
                columnNumber: 13
            }, this),
            showSearch && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                    className: "w-full max-w-md shadow-lg animate-in fade-in zoom-in duration-200 flex flex-col max-h-[80vh]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                            className: "pb-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        children: [
                                            "Select Article for Rank #",
                                            targetRank
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/top-10-management.tsx",
                                        lineNumber: 247,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "ghost",
                                        size: "icon",
                                        onClick: closeSearch,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/top-10-management.tsx",
                                            lineNumber: 248,
                                            columnNumber: 91
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/top-10-management.tsx",
                                        lineNumber: 248,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/top-10-management.tsx",
                                lineNumber: 246,
                                columnNumber: 29
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/admin/top-10-management.tsx",
                            lineNumber: 245,
                            columnNumber: 25
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                            className: "flex-1 overflow-hidden flex flex-col",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative mb-4 flex-shrink-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                            className: "absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/top-10-management.tsx",
                                            lineNumber: 253,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                            placeholder: "Search articles...",
                                            className: "pl-9",
                                            value: searchQuery,
                                            onChange: (e)=>handleSearch(e.target.value),
                                            autoFocus: true
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/top-10-management.tsx",
                                            lineNumber: 254,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/top-10-management.tsx",
                                    lineNumber: 252,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "overflow-y-auto space-y-2 flex-1 pr-1",
                                    children: [
                                        isListLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-center py-4",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$454$2e$0_react$40$18$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                className: "h-6 w-6 animate-spin mx-auto"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/top-10-management.tsx",
                                                lineNumber: 264,
                                                columnNumber: 85
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/top-10-management.tsx",
                                            lineNumber: 264,
                                            columnNumber: 51
                                        }, this),
                                        !isListLoading && displayList.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-center text-muted-foreground py-4",
                                            children: searchQuery.length >= 2 ? "No results found." : "No recent news found."
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/top-10-management.tsx",
                                            lineNumber: 267,
                                            columnNumber: 37
                                        }, this),
                                        !isListLoading && displayList.map((news, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3 p-2 hover:bg-slate-100 rounded cursor-pointer border transition-colors",
                                                onClick: ()=>assignSlot(news),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: news.content_url,
                                                        className: "w-12 h-12 object-cover rounded bg-slate-200 flex-shrink-0",
                                                        alt: ""
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/admin/top-10-management.tsx",
                                                        lineNumber: 278,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "overflow-hidden",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-medium text-sm truncate",
                                                                children: news.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/admin/top-10-management.tsx",
                                                                lineNumber: 284,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs text-muted-foreground truncate",
                                                                children: news.short_description
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/admin/top-10-management.tsx",
                                                                lineNumber: 285,
                                                                columnNumber: 45
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/admin/top-10-management.tsx",
                                                        lineNumber: 283,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, `${news.news_id}-${index}`, true, {
                                                fileName: "[project]/components/admin/top-10-management.tsx",
                                                lineNumber: 273,
                                                columnNumber: 37
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/top-10-management.tsx",
                                    lineNumber: 263,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/top-10-management.tsx",
                            lineNumber: 251,
                            columnNumber: 25
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/top-10-management.tsx",
                    lineNumber: 244,
                    columnNumber: 21
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/top-10-management.tsx",
                lineNumber: 243,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/top-10-management.tsx",
        lineNumber: 189,
        columnNumber: 9
    }, this);
}
}),
"[project]/components/admin/news-management.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "use client"
// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription } from "@/components/ui/alert"
// import NewsForm from "./news-form"
// import NewsList from "./news-list"
// const API_BASE = "https://api.clicknbit.in"
// interface NewsManagementProps {
//   token: string
// }
// export default function NewsManagement({ token }: NewsManagementProps) {
//   const [showForm, setShowForm] = useState(false)
//   const [searchQuery, setSearchQuery] = useState("")
//   const [refreshTrigger, setRefreshTrigger] = useState(0)
//   const [error, setError] = useState("")
//   const [editingNews, setEditingNews] = useState<any>(null)
//   const handleNewsCreated = () => {
//     setShowForm(false)
//     setEditingNews(null)
//     setRefreshTrigger((prev) => prev + 1)
//     setError("")
//   }
//   const handleEditNews = async (newsId: string) => {
//     try {
//       const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       if (!response.ok) throw new Error("Failed to fetch news details")
//       const result = await response.json()
//       const newsData = result.data
//       // Transform the data to match NewsForm expected format
//       setEditingNews({
//         news_id: newsData.news_id,
//         type_id: newsData.type_id,
//         title: newsData.title,
//         short_description: newsData.short_description,
//         long_description: newsData.long_description,
//         content_url: newsData.content_url,
//         content_type: newsData.content_type,
//         redirect_url: newsData.redirect_url,
//         tags: newsData.tags,
//         category: newsData.category,
//         is_active: newsData.is_active,
//         is_featured: newsData.is_featured,
//         is_breaking: newsData.is_breaking,
//         priority_score: Number.parseFloat(newsData.priority_score),
//       })
//       setShowForm(true)
//       setError("")
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Failed to load news for editing")
//     }
//   }
//   return (
//     <div className="space-y-6">
//       {error && (
//         <Alert variant="destructive">
//           <AlertDescription>{error}</AlertDescription>
//         </Alert>
//       )}
//       <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
//         <div className="flex-1 w-full sm:w-auto">
//           <Input
//             placeholder="Search news by title..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="w-full"
//           />
//         </div>
//         <Button
//           onClick={() => {
//             if (showForm) {
//               setEditingNews(null)
//             }
//             setShowForm(!showForm)
//           }}
//           className="w-full sm:w-auto"
//         >
//           {showForm ? "Cancel" : "+ Add News"}
//         </Button>
//       </div>
//       {showForm && (
//         <Card>
//           <CardHeader>
//             <CardTitle>{editingNews ? "Edit Article" : "Create New Article"}</CardTitle>
//             <CardDescription>
//               {editingNews ? "Update the news article details" : "Add a new news article to your platform"}
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <NewsForm token={token} onSuccess={handleNewsCreated} editNews={editingNews} />
//           </CardContent>
//         </Card>
//       )}
//       <NewsList token={token} searchQuery={searchQuery} refreshTrigger={refreshTrigger} onEdit={handleEditNews} />
//     </div>
//   )
// }
__turbopack_context__.s([
    "default",
    ()=>NewsManagement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/alert.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$news$2d$form$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/news-form.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$news$2d$list$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/news-list.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$top$2d$10$2d$management$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/top-10-management.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
// const API_BASE = "https://api.clicknbit.in"
const API_BASE = "";
function NewsManagement({ token }) {
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("news");
    const [showForm, setShowForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [refreshTrigger, setRefreshTrigger] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [editingNews, setEditingNews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // WKB Parser for PostGIS Point data
    const parseWKBPoint = (wkbHex)=>{
        try {
            console.log("Parsing WKB:", wkbHex);
            if (!wkbHex || typeof wkbHex !== 'string') {
                console.log("Invalid WKB input");
                return null;
            }
            // Check if it's a valid WKB Point with SRID 4326
            if (!wkbHex.startsWith('0101000020E6100000')) {
                console.log("Not a standard Point WKB with SRID 4326");
                return null;
            }
            // Skip the header (9 bytes = 18 hex chars):
            // 01 (byte order) + 01000020 (WKB type for Point) + E6100000 (SRID 4326)
            const coordHex = wkbHex.substring(18); // Get coordinates part
            if (coordHex.length < 32) {
                console.log("Invalid coordinate length");
                return null;
            }
            // Coordinates are stored as 2 doubles (8 bytes each = 16 hex chars each)
            // Longitude comes first, then latitude
            const lonHex = coordHex.substring(0, 16);
            const latHex = coordHex.substring(16, 32);
            console.log("Longitude hex:", lonHex);
            console.log("Latitude hex:", latHex);
            // Helper to convert hex to double (little-endian)
            const hexToDouble = (hex)=>{
                // Ensure we have exactly 16 characters
                const paddedHex = hex.padStart(16, '0');
                // Convert hex string to bytes (little-endian)
                const bytes = [];
                for(let i = 0; i < 16; i += 2){
                    bytes.push(parseInt(paddedHex.substring(i, i + 2), 16));
                }
                // Reverse for little-endian (PostGIS uses little-endian in WKB)
                const reversedBytes = bytes.reverse();
                // Create ArrayBuffer and DataView
                const buffer = new ArrayBuffer(8);
                const view = new DataView(buffer);
                // Fill buffer with bytes
                reversedBytes.forEach((byte, index)=>{
                    view.setUint8(index, byte);
                });
                // Read as double (little-endian)
                return view.getFloat64(0, true);
            };
            const longitude = hexToDouble(lonHex);
            const latitude = hexToDouble(latHex);
            console.log("Parsed coordinates:", {
                longitude,
                latitude
            });
            return {
                latitude,
                longitude
            };
        } catch (err) {
            console.error("WKB parsing error:", err);
            return null;
        }
    };
    const handleNewsCreated = ()=>{
        setShowForm(false);
        setEditingNews(null);
        setRefreshTrigger((prev)=>prev + 1);
        setError("");
    };
    // const handleEditNews = async (newsId: string) => {
    //   try {
    //     const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
    //       headers: { Authorization: `Bearer ${token}` },
    //     })
    //     if (!response.ok) throw new Error("Failed to fetch news details")
    //     const result = await response.json()
    //     const newsData = result.data
    //     // Transform the data to match NewsForm expected format
    //     setEditingNews({
    //       news_id: newsData.news_id,
    //       type_id: newsData.type_id,
    //       title: newsData.title,
    //       short_description: newsData.short_description,
    //       long_description: newsData.long_description,
    //       content_url: newsData.content_url,
    //       content_type: newsData.content_type,
    //       redirect_url: newsData.redirect_url,
    //       tags: newsData.tags,
    //       category: newsData.category,
    //       is_active: newsData.is_active,
    //       is_featured: newsData.is_featured,
    //       is_breaking: newsData.is_breaking,
    //       priority_score: Number.parseFloat(newsData.priority_score),
    //       fullscreen: newsData.fullscreen ?? false,
    //     })
    //     setShowForm(true)
    //     setError("")
    //   } catch (err) {
    //     setError(err instanceof Error ? err.message : "Failed to load news for editing")
    //   }
    // }
    // const handleEditNews = async (newsId: string) => {
    //     try {
    //       const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
    //         headers: { Authorization: `Bearer ${token}` },
    //       })
    //       if (!response.ok) throw new Error("Failed to fetch news details")
    //       const result = await response.json()
    //       const newsData = result.data
    //       // Transform the data to match NewsForm expected format including new image keys
    //       setEditingNews({
    //         news_id: newsData.news_id,
    //         type_id: newsData.type_id,
    //         title: newsData.title,
    //         short_description: newsData.short_description,
    //         long_description: newsData.long_description,
    //         content_url: newsData.content_url,
    //         content_type: newsData.content_type,
    //         redirect_url: newsData.redirect_url,
    //         tags: newsData.tags,
    //         category: newsData.category,
    //         is_active: newsData.is_active,
    //         is_featured: newsData.is_featured,
    //         is_breaking: newsData.is_breaking,
    //         priority_score: Number.parseFloat(newsData.priority_score),
    //         fullscreen: newsData.fullscreen ?? false,
    //         // MANDATORY: Map the new keys from the API response
    //         vertical_content_url: newsData.vertical_content_url,
    //         square_content_url: newsData.square_content_url,
    //         compressed_content_url: newsData.compressed_content_url,
    //       })
    //       setShowForm(true)
    //       setError("")
    //     } catch (err) {
    //       setError(err instanceof Error ? err.message : "Failed to load news for editing")
    //     }
    //   }
    const handleEditNews = async (newsId)=>{
        try {
            const response = await fetch(`${API_BASE}/api/news/${newsId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            if (!response.ok) throw new Error("Failed to fetch news details");
            const result = await response.json();
            const newsData = result.data;
            // Format dates for datetime-local inputs
            const formatDateForInput = (dateString)=>{
                if (!dateString) return "";
                try {
                    const date = new Date(dateString);
                    // Convert to local timezone and format as YYYY-MM-DDTHH:mm
                    const year = date.getFullYear();
                    const month = String(date.getMonth() + 1).padStart(2, '0');
                    const day = String(date.getDate()).padStart(2, '0');
                    const hours = String(date.getHours()).padStart(2, '0');
                    const minutes = String(date.getMinutes()).padStart(2, '0');
                    return `${year}-${month}-${day}T${hours}:${minutes}`;
                } catch (e) {
                    return "";
                }
            };
            // Extract latitude/longitude from geo_point
            let latitude = "";
            let longitude = "";
            if (newsData.geo_point && typeof newsData.geo_point === 'string') {
                console.log("Original geo_point:", newsData.geo_point);
                // Try to parse WKB format
                const coords = parseWKBPoint(newsData.geo_point);
                if (coords) {
                    latitude = coords.latitude.toString();
                    longitude = coords.longitude.toString();
                    console.log("Successfully parsed coordinates:", {
                        latitude,
                        longitude
                    });
                } else {
                    console.log("Could not parse coordinates from geo_point");
                }
            } else {
                console.log("No geo_point found or invalid format");
            }
            // Transform the data to match NewsForm expected format
            const editingNewsData = {
                news_id: newsData.news_id,
                type_id: newsData.type_id,
                title: newsData.title,
                short_description: newsData.short_description,
                long_description: newsData.long_description || "",
                content_url: newsData.content_url,
                content_type: newsData.content_type || (newsData.type_id === 1 ? "image" : newsData.type_id === 2 ? "video" : "text"),
                redirect_url: newsData.redirect_url || "",
                tags: newsData.tags || [],
                category: newsData.category || [],
                latitude: latitude,
                longitude: longitude,
                area_names: newsData.area_names || [],
                radius_km: newsData.radius_km || "",
                is_strict_location: newsData.is_strict_location || false,
                is_active: newsData.is_active,
                is_featured: newsData.is_featured,
                is_breaking: newsData.is_breaking,
                priority_score: parseFloat(newsData.priority_score) || 0.5,
                fullscreen: newsData.fullscreen || false,
                vertical_content_url: newsData.vertical_content_url || "",
                square_content_url: newsData.square_content_url || "",
                compressed_content_url: newsData.compressed_content_url || "",
                relevance_expires_at: formatDateForInput(newsData.relevance_expires_at),
                expires_at: formatDateForInput(newsData.expires_at)
            };
            console.log("Setting editing news data:", editingNewsData);
            setEditingNews(editingNewsData);
            setShowForm(true);
            setError("");
        } catch (err) {
            console.error("Edit news error:", err);
            setError(err instanceof Error ? err.message : "Failed to load news for editing");
        }
    };
    const handleSearchInput = (e)=>{
        const value = e.target.value;
        if (value.length <= 70) {
            setSearchQuery(value);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 border-b pb-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        variant: activeTab === "news" ? "default" : "outline",
                        onClick: ()=>setActiveTab("news"),
                        size: "sm",
                        children: "News Articles"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-management.tsx",
                        lineNumber: 390,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        variant: activeTab === "top10" ? "default" : "outline",
                        onClick: ()=>setActiveTab("top10"),
                        size: "sm",
                        children: "Top 10 Manager"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-management.tsx",
                        lineNumber: 397,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/news-management.tsx",
                lineNumber: 389,
                columnNumber: 7
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                variant: "destructive",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                    children: error
                }, void 0, false, {
                    fileName: "[project]/components/admin/news-management.tsx",
                    lineNumber: 408,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/news-management.tsx",
                lineNumber: 407,
                columnNumber: 9
            }, this),
            activeTab === "news" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 w-full sm:w-auto relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                        placeholder: "Search news by title...",
                                        value: searchQuery,
                                        onChange: handleSearchInput,
                                        className: "w-full pr-16",
                                        maxLength: 70
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/news-management.tsx",
                                        lineNumber: 416,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-muted-foreground",
                                        children: [
                                            searchQuery.length,
                                            "/70"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/news-management.tsx",
                                        lineNumber: 423,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/news-management.tsx",
                                lineNumber: 415,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: ()=>{
                                    if (showForm) {
                                        setEditingNews(null);
                                    }
                                    setShowForm(!showForm);
                                },
                                className: "w-full sm:w-auto",
                                children: showForm ? "Cancel" : "+ Add News"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-management.tsx",
                                lineNumber: 427,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-management.tsx",
                        lineNumber: 414,
                        columnNumber: 11
                    }, this),
                    showForm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        children: editingNews ? "Edit Article" : "Create New Article"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/news-management.tsx",
                                        lineNumber: 443,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                                        children: editingNews ? "Update the news article details" : "Add a new news article to your platform"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/news-management.tsx",
                                        lineNumber: 444,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/news-management.tsx",
                                lineNumber: 442,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$news$2d$form$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    token: token,
                                    onSuccess: handleNewsCreated,
                                    editNews: editingNews,
                                    titleMaxLength: 70,
                                    shortDescriptionMaxLength: 123
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/news-management.tsx",
                                    lineNumber: 449,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/admin/news-management.tsx",
                                lineNumber: 448,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/news-management.tsx",
                        lineNumber: 441,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$news$2d$list$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        token: token,
                        searchQuery: searchQuery,
                        refreshTrigger: refreshTrigger,
                        onEdit: handleEditNews
                    }, void 0, false, {
                        fileName: "[project]/components/admin/news-management.tsx",
                        lineNumber: 460,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$top$2d$10$2d$management$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                token: token
            }, void 0, false, {
                fileName: "[project]/components/admin/news-management.tsx",
                lineNumber: 463,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/news-management.tsx",
        lineNumber: 388,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/admin/settings-management.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SettingsManagement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/alert.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
// const API_BASE = "https://api.clicknbit.in"
const API_BASE = "";
function SettingsManagement({ token }) {
    const [newsTypes, setNewsTypes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [adFormats, setAdFormats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [success, setSuccess] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [newNewsType, setNewNewsType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        name: "",
        description: ""
    });
    const [newAdFormat, setNewAdFormat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        name: "",
        description: ""
    });
    const [creatingNewsType, setCreatingNewsType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [creatingAdFormat, setCreatingAdFormat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchSettings = async ()=>{
            try {
                setLoading(true);
                const [typesRes, formatsRes] = await Promise.all([
                    fetch(`${API_BASE}/api/news-types`, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }),
                    fetch(`${API_BASE}/api/ad-formats`, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    })
                ]);
                const typesData = await typesRes.json();
                const formatsData = await formatsRes.json();
                setNewsTypes(Array.isArray(typesData) ? typesData : typesData.data || []);
                setAdFormats(Array.isArray(formatsData) ? formatsData : formatsData.data || []);
            } catch (err) {
                setError("Failed to load settings");
                console.error(err);
            } finally{
                setLoading(false);
            }
        };
        fetchSettings();
    }, [
        token
    ]);
    const handleCreateNewsType = async (e)=>{
        e.preventDefault();
        setError("");
        setSuccess("");
        setCreatingNewsType(true);
        try {
            const response = await fetch(`${API_BASE}/api/news-types`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(newNewsType)
            });
            if (!response.ok) throw new Error("Failed to create news type");
            const data = await response.json();
            setNewsTypes([
                ...newsTypes,
                data
            ]);
            setNewNewsType({
                name: "",
                description: ""
            });
            setSuccess("News type created successfully");
        } catch (err) {
            setError(err instanceof Error ? err.message : "An error occurred");
        } finally{
            setCreatingNewsType(false);
        }
    };
    const handleCreateAdFormat = async (e)=>{
        e.preventDefault();
        setError("");
        setSuccess("");
        setCreatingAdFormat(true);
        try {
            const response = await fetch(`${API_BASE}/api/ad-formats`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(newAdFormat)
            });
            if (!response.ok) throw new Error("Failed to create ad format");
            const data = await response.json();
            setAdFormats([
                ...adFormats,
                data
            ]);
            setNewAdFormat({
                name: "",
                description: ""
            });
            setSuccess("Ad format created successfully");
        } catch (err) {
            setError(err instanceof Error ? err.message : "An error occurred");
        } finally{
            setCreatingAdFormat(false);
        }
    };
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-center py-12",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/settings-management.tsx",
                        lineNumber: 132,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground",
                        children: "Loading settings..."
                    }, void 0, false, {
                        fileName: "[project]/components/admin/settings-management.tsx",
                        lineNumber: 133,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/settings-management.tsx",
                lineNumber: 131,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/admin/settings-management.tsx",
            lineNumber: 130,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                variant: "destructive",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                    children: error
                }, void 0, false, {
                    fileName: "[project]/components/admin/settings-management.tsx",
                    lineNumber: 143,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/settings-management.tsx",
                lineNumber: 142,
                columnNumber: 9
            }, this),
            success && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                className: "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                    className: "text-green-800 dark:text-green-200",
                    children: success
                }, void 0, false, {
                    fileName: "[project]/components/admin/settings-management.tsx",
                    lineNumber: 149,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/settings-management.tsx",
                lineNumber: 148,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        children: "News Types"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/settings-management.tsx",
                                        lineNumber: 157,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                                        children: [
                                            "Total: ",
                                            newsTypes.length
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/settings-management.tsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/settings-management.tsx",
                                lineNumber: 156,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2 max-h-64 overflow-y-auto",
                                        children: newsTypes.map((type)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "border rounded-lg p-3 bg-muted/50",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "font-medium text-sm",
                                                        children: type.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/admin/settings-management.tsx",
                                                        lineNumber: 164,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-muted-foreground",
                                                        children: type.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/admin/settings-management.tsx",
                                                        lineNumber: 165,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, type.id, true, {
                                                fileName: "[project]/components/admin/settings-management.tsx",
                                                lineNumber: 163,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/settings-management.tsx",
                                        lineNumber: 161,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                        onSubmit: handleCreateNewsType,
                                        className: "space-y-3 pt-4 border-t",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "font-medium text-sm",
                                                children: "Add New News Type"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/settings-management.tsx",
                                                lineNumber: 171,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                placeholder: "Type name",
                                                value: newNewsType.name,
                                                onChange: (e)=>setNewNewsType({
                                                        ...newNewsType,
                                                        name: e.target.value
                                                    }),
                                                required: true
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/settings-management.tsx",
                                                lineNumber: 172,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                placeholder: "Description",
                                                value: newNewsType.description,
                                                onChange: (e)=>setNewNewsType({
                                                        ...newNewsType,
                                                        description: e.target.value
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/settings-management.tsx",
                                                lineNumber: 178,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "submit",
                                                disabled: creatingNewsType,
                                                className: "w-full",
                                                children: creatingNewsType ? "Creating..." : "Add News Type"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/settings-management.tsx",
                                                lineNumber: 183,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/settings-management.tsx",
                                        lineNumber: 170,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/settings-management.tsx",
                                lineNumber: 160,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/settings-management.tsx",
                        lineNumber: 155,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        children: "Ad Formats"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/settings-management.tsx",
                                        lineNumber: 193,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                                        children: [
                                            "Total: ",
                                            adFormats.length
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/settings-management.tsx",
                                        lineNumber: 194,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/settings-management.tsx",
                                lineNumber: 192,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2 max-h-64 overflow-y-auto",
                                        children: adFormats.map((format)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "border rounded-lg p-3 bg-muted/50",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "font-medium text-sm",
                                                        children: format.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/admin/settings-management.tsx",
                                                        lineNumber: 200,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-muted-foreground",
                                                        children: format.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/admin/settings-management.tsx",
                                                        lineNumber: 201,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, format.id, true, {
                                                fileName: "[project]/components/admin/settings-management.tsx",
                                                lineNumber: 199,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/settings-management.tsx",
                                        lineNumber: 197,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                        onSubmit: handleCreateAdFormat,
                                        className: "space-y-3 pt-4 border-t",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "font-medium text-sm",
                                                children: "Add New Ad Format"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/settings-management.tsx",
                                                lineNumber: 207,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                placeholder: "Format name",
                                                value: newAdFormat.name,
                                                onChange: (e)=>setNewAdFormat({
                                                        ...newAdFormat,
                                                        name: e.target.value
                                                    }),
                                                required: true
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/settings-management.tsx",
                                                lineNumber: 208,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                                placeholder: "Description",
                                                value: newAdFormat.description,
                                                onChange: (e)=>setNewAdFormat({
                                                        ...newAdFormat,
                                                        description: e.target.value
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/settings-management.tsx",
                                                lineNumber: 214,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "submit",
                                                disabled: creatingAdFormat,
                                                className: "w-full",
                                                children: creatingAdFormat ? "Creating..." : "Add Ad Format"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/settings-management.tsx",
                                                lineNumber: 219,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/settings-management.tsx",
                                        lineNumber: 206,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/settings-management.tsx",
                                lineNumber: 196,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/settings-management.tsx",
                        lineNumber: 191,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/settings-management.tsx",
                lineNumber: 153,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/settings-management.tsx",
        lineNumber: 140,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/admin/dashboard-overview.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DashboardOverview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/alert.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
// const API_BASE = "https://api.clicknbit.in"
const API_BASE = "";
function DashboardOverview({ token }) {
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        totalNews: 0,
        totalAds: 0,
        activeNews: 0,
        activeAds: 0,
        featuredNews: 0
    });
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchStats = async ()=>{
            try {
                setLoading(true);
                const [newsRes, adsRes] = await Promise.all([
                    fetch(`${API_BASE}/api/news?page=1&limit=1`, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }),
                    fetch(`${API_BASE}/api/advertisements?page=1&limit=1`, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    })
                ]);
                const newsData = await newsRes.json();
                const adsData = await adsRes.json();
                setStats({
                    totalNews: newsData.total || 0,
                    totalAds: adsData.total || 0,
                    activeNews: newsData.data?.filter((n)=>n.is_active).length || 0,
                    activeAds: adsData.data?.filter((a)=>a.is_active).length || 0,
                    featuredNews: newsData.data?.filter((n)=>n.is_featured).length || 0
                });
            } catch (err) {
                setError("Failed to load statistics");
                console.error(err);
            } finally{
                setLoading(false);
            }
        };
        fetchStats();
    }, [
        token
    ]);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-center py-12",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/dashboard-overview.tsx",
                        lineNumber: 71,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground",
                        children: "Loading statistics..."
                    }, void 0, false, {
                        fileName: "[project]/components/admin/dashboard-overview.tsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/dashboard-overview.tsx",
                lineNumber: 70,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/admin/dashboard-overview.tsx",
            lineNumber: 69,
            columnNumber: 7
        }, this);
    }
    const statCards = [
        {
            label: "Total News",
            value: stats.totalNews,
            color: "bg-blue-50 dark:bg-blue-950"
        },
        {
            label: "Active News",
            value: stats.activeNews,
            color: "bg-green-50 dark:bg-green-950"
        },
        {
            label: "Featured News",
            value: stats.featuredNews,
            color: "bg-purple-50 dark:bg-purple-950"
        },
        {
            label: "Total Ads",
            value: stats.totalAds,
            color: "bg-orange-50 dark:bg-orange-950"
        },
        {
            label: "Active Ads",
            value: stats.activeAds,
            color: "bg-red-50 dark:bg-red-950"
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Alert"], {
                variant: "destructive",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$alert$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AlertDescription"], {
                    children: error
                }, void 0, false, {
                    fileName: "[project]/components/admin/dashboard-overview.tsx",
                    lineNumber: 90,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/dashboard-overview.tsx",
                lineNumber: 89,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4",
                children: statCards.map((stat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                        className: stat.color,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                            className: "pt-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-3xl font-bold",
                                        children: stat.value
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/dashboard-overview.tsx",
                                        lineNumber: 99,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground mt-1",
                                        children: stat.label
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/dashboard-overview.tsx",
                                        lineNumber: 100,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/dashboard-overview.tsx",
                                lineNumber: 98,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/admin/dashboard-overview.tsx",
                            lineNumber: 97,
                            columnNumber: 13
                        }, this)
                    }, stat.label, false, {
                        fileName: "[project]/components/admin/dashboard-overview.tsx",
                        lineNumber: 96,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/admin/dashboard-overview.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                children: "Quick Stats"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/dashboard-overview.tsx",
                                lineNumber: 109,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                                children: "Overview of your content"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/dashboard-overview.tsx",
                                lineNumber: 110,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/dashboard-overview.tsx",
                        lineNumber: 108,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between items-center pb-3 border-b",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm",
                                            children: "News Coverage"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/dashboard-overview.tsx",
                                            lineNumber: 115,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-32 bg-muted rounded-full h-2",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bg-blue-500 h-2 rounded-full",
                                                        style: {
                                                            width: `${stats.totalNews > 0 ? stats.activeNews / stats.totalNews * 100 : 0}%`
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/admin/dashboard-overview.tsx",
                                                        lineNumber: 118,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/dashboard-overview.tsx",
                                                    lineNumber: 117,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-sm font-medium",
                                                    children: [
                                                        stats.activeNews,
                                                        "/",
                                                        stats.totalNews
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/admin/dashboard-overview.tsx",
                                                    lineNumber: 123,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/dashboard-overview.tsx",
                                            lineNumber: 116,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/dashboard-overview.tsx",
                                    lineNumber: 114,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm",
                                            children: "Ads Coverage"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/dashboard-overview.tsx",
                                            lineNumber: 129,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-32 bg-muted rounded-full h-2",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bg-orange-500 h-2 rounded-full",
                                                        style: {
                                                            width: `${stats.totalAds > 0 ? stats.activeAds / stats.totalAds * 100 : 0}%`
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/admin/dashboard-overview.tsx",
                                                        lineNumber: 132,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/admin/dashboard-overview.tsx",
                                                    lineNumber: 131,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-sm font-medium",
                                                    children: [
                                                        stats.activeAds,
                                                        "/",
                                                        stats.totalAds
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/admin/dashboard-overview.tsx",
                                                    lineNumber: 137,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/admin/dashboard-overview.tsx",
                                            lineNumber: 130,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/admin/dashboard-overview.tsx",
                                    lineNumber: 128,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/dashboard-overview.tsx",
                            lineNumber: 113,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/admin/dashboard-overview.tsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/dashboard-overview.tsx",
                lineNumber: 107,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/dashboard-overview.tsx",
        lineNumber: 87,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/admin/dashboard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$news$2d$management$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/news-management.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$settings$2d$management$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/settings-management.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$dashboard$2d$overview$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/dashboard-overview.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function AdminDashboard({ token, onLogout }) {
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("overview");
    const tabs = [
        {
            id: "overview",
            label: "Overview"
        },
        {
            id: "news",
            label: "News"
        },
        {
            id: "settings",
            label: "Settings"
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-background",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "border-b bg-card",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 py-4 flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-2xl font-bold",
                                    children: "News Editor Panel"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/dashboard.tsx",
                                    lineNumber: 31,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground",
                                    children: "Manage your news"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/dashboard.tsx",
                                    lineNumber: 32,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/dashboard.tsx",
                            lineNumber: 30,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            onClick: onLogout,
                            children: "Logout"
                        }, void 0, false, {
                            fileName: "[project]/components/admin/dashboard.tsx",
                            lineNumber: 34,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/admin/dashboard.tsx",
                    lineNumber: 29,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/dashboard.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b bg-card",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 flex gap-2",
                    children: tabs.map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setActiveTab(tab.id),
                            className: `px-4 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === tab.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`,
                            children: tab.label
                        }, tab.id, false, {
                            fileName: "[project]/components/admin/dashboard.tsx",
                            lineNumber: 44,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/admin/dashboard.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/admin/dashboard.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "max-w-7xl mx-auto px-4 py-8",
                children: [
                    activeTab === "overview" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$dashboard$2d$overview$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        token: token
                    }, void 0, false, {
                        fileName: "[project]/components/admin/dashboard.tsx",
                        lineNumber: 61,
                        columnNumber: 38
                    }, this),
                    activeTab === "news" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$news$2d$management$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        token: token
                    }, void 0, false, {
                        fileName: "[project]/components/admin/dashboard.tsx",
                        lineNumber: 62,
                        columnNumber: 34
                    }, this),
                    activeTab === "settings" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$settings$2d$management$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        token: token
                    }, void 0, false, {
                        fileName: "[project]/components/admin/dashboard.tsx",
                        lineNumber: 63,
                        columnNumber: 38
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/dashboard.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/dashboard.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.7_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$auth$2f$login$2d$form$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/auth/login-form.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$dashboard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/dashboard.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function Home() {
    const [token, setToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const savedToken = localStorage.getItem("adminToken");
        if (savedToken) {
            setToken(savedToken);
        }
        setLoading(false);
    }, []);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-center min-h-screen bg-background",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 25,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground",
                        children: "Loading..."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 26,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 24,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 23,
            columnNumber: 7
        }, this);
    }
    return token ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$dashboard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        token: token,
        onLogout: ()=>{
            localStorage.removeItem("adminToken");
            setToken(null);
        }
    }, void 0, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$7_react$2d$dom$40$18$2e$3$2e$1_react$40$18$2e$3$2e$1_$5f$react$40$18$2e$3$2e$1$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$auth$2f$login$2d$form$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        onLoginSuccess: (newToken)=>{
            localStorage.setItem("adminToken", newToken);
            setToken(newToken);
        }
    }, void 0, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_a50e3b53._.js.map