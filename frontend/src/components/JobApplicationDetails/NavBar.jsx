import { NavLink, useLocation } from "react-router-dom";

const NavBar = ({ navList,job }) => {
    const location = useLocation();
    
    return (
        <div className="flex items-end justify-start border-b-2 border-[#E9E9EB] box-border overflow-auto">
            {navList.map(item => (
                <NavLink
                    key={item.to}
                    to={item.to}
                    className={
                        location.pathname.split("/").pop()===item.to ? "text-sm font-normal leading-5 px-3 py-3.5 border-b-2 border-[#2164E8] h-full box-border"
                            : "text-sm font-normal leading-5 text-[#494D57] px-3 py-3.5"}
                    >
                    {item.header}
                </NavLink>
            ))}
        </div>
    );
}

export default NavBar