import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navbar, Footer } from '@/components';
import LandingPage from '@/pages/LandingPage';
function App() {
    return (_jsxs("div", { className: "flex flex-col min-h-screen bg-white", children: [_jsx(Navbar, {}), _jsx(LandingPage, {}), _jsx(Footer, {})] }));
}
export default App;
