import { NavLink, useLocation } from "react-router-dom";

export const MenuItem = ({ linkURL, iconPage, pageName, color, labelPageName }) => {
    const { pathname } = useLocation();
    const page = pathname.replace("/", "");
    return (
        <NavLink to={linkURL}>
            <div>
                <div
                    className="icon"
                    style={{
                        background: page === pageName ? color : "",
                    }}
                >
                    {iconPage}
                </div>
            </div>
            <div
                className="label"
                style={{
                    color: page === pageName ? color : ""
                }}>
                {labelPageName}
            </div>
        </NavLink>
    );
}