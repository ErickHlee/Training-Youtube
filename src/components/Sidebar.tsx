import { main } from "../constants/SidebarConstant";

const Sidebar: React.FC = () => {
  return (
    <div className="ml-2 fixed left-0 top-14 h-screen w-[72px]">
      <div className="flex flex-col items-center p-1">
        {main.map((e) => (
          <div className="flex flex-col items-center justify-center w-full h-20 text-white hover:bg-[var(--hover-color)] rounded-md transition ease-in-out duration-75">
            {e.icon}
            <p className="text-xs">{e.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
