import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { FEATURED_PROFILES } from '@/constants';
import ProfileCard from './ProfileCard';
const FeaturedProfiles = () => {
    return (_jsx("section", { className: "py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-neutral", children: _jsxs("div", { className: "max-w-7xl mx-auto", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs("h2", { className: "text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4", children: ["Featured ", _jsx("span", { className: "text-primary", children: "Profiles" })] }), _jsx("p", { className: "text-text-secondary text-lg max-w-2xl mx-auto", children: "Meet verified members from our community looking for their perfect match" })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: FEATURED_PROFILES.map((profile) => (_jsx(ProfileCard, { profile: profile }, profile.id))) }), _jsx("div", { className: "text-center mt-12", children: _jsx("button", { className: "inline-block px-10 py-3 text-primary font-semibold border-2 border-primary rounded-lg hover:bg-primary-light transition-colors", children: "View All Profiles" }) })] }) }));
};
export default FeaturedProfiles;
