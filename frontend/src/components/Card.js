import { jsx as _jsx } from "react/jsx-runtime";
const Card = ({ children, className = '' }) => {
    return (_jsx("div", { className: `bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 ${className}`, children: children }));
};
export default Card;
