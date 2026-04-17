import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { VERIFICATION_BADGES } from '@/constants';
const VerificationBadges = () => {
    return (_jsx("div", { className: "flex flex-wrap justify-center gap-4 sm:gap-6", children: VERIFICATION_BADGES.map((badge, index) => (_jsxs("div", { className: "flex items-center gap-2 bg-white px-4 py-3 rounded-full shadow-md hover:shadow-lg transition-shadow", children: [_jsx("span", { className: "text-primary text-xl", children: "\u2713" }), _jsx("span", { className: "text-sm sm:text-base font-semibold text-text-primary", children: badge })] }, index))) }));
};
export default VerificationBadges;
