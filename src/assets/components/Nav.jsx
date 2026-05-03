import { Link } from "react-router-dom";


const Nav = () => {
return (
<nav class="p-4 bg-[#333] text-white">
        <ul class="flex justify-center content-center gap-10 list-none">
            <li>
                <Link to="/" class="text-white hover:text-blue-400 transition">Mentor</Link>
            </li>
            <li>
                <Link to="/js-app" class="text-white hover:text-blue-400 transition">JsPage</Link>
            </li>
            <li>
                <Link to="/python-app" class="text-white hover:text-blue-400 transition">PythonPage</Link>
            </li>
        </ul>
    </nav>
);
};
export default Nav;