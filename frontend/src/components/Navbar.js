import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import Button from './Button';
const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return (_jsx("nav", { className: `sticky top-0 z-50 transition-all duration-300 ${isScrolled
            ? 'bg-white shadow-md border-b border-gray-100'
            : 'bg-gradient-to-b from-background to-white'}`, children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "flex justify-between items-center h-16", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg", children: "\uD83D\uDC8D" }), _jsx("h1", { className: "hidden sm:block text-xl font-bold text-text-primary", children: "Konkan Matrimony" })] }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsx("button", { className: "text-sm font-semibold text-text-primary hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-primary-light", children: "\u092E\u0930\u093E\u0920\u0940" }), _jsx(Button, { variant: "outline", size: "sm", onClick: () => { }, children: "Login" })] })] }) }) }));
};
export default Navbar;
