import { NavLink, useLocation } from "react-router-dom";

export const TabularNavBar = ({ navList, state = {} }) => {
  const location = useLocation();
  return (
    <div className="flex items-end justify-start border-b-2 border-[#E9E9EB] box-border">
      {navList.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={
            location.pathname.includes(item.to)
              ? "text-sm font-normal leading-5 px-3 py-3.5 border-b-2 border-blue-600 h-full box-border"
              : "text-sm font-normal leading-5 text-[#494D57] px-3 py-3.5"
          }
          state={state}
        >
          {item.header}
        </NavLink>
      ))}
    </div>
  );
};
