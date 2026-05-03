import { Outlet } from "react-router-dom";
import Nav from "./Nav";

const Layout = () => {
    return (
        <div className="layout">
            <Nav />
                <div className="content">
                <Outlet />
            </div>
        </div>
);
};
export default Layout;