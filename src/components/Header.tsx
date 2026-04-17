import { AiOutlinePlus } from "react-icons/ai";
import { BiX } from "react-icons/bi";
import { FaYoutube } from "react-icons/fa";
import { GoBell } from "react-icons/go";
import { IoMicOutline, IoSearchOutline } from "react-icons/io5";
import { PiListLight } from "react-icons/pi";
import { RxKeyboard } from "react-icons/rx";

const Header = () => {
  return (
    <div className="fixed top-0 w-full px-5 py-2 z-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-center gap-2">
          <div className="button-hover p-2">
            <PiListLight size={24} color="white" />
          </div>

          <div className="flex flex-row items-center gap-1">
            <FaYoutube color="red" size={32} />
            <p className="white-text">
              Youtube <span className="text-xs">BR</span>
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex items-center justify-between w-full max-w-[600px]">
          <div className="flex items-center border border-[var(--border-color)] rounded-full w-full">
            <input
              placeholder="Pesquisar"
              className="flex-1 text-gray-100 px-4 py-1 outline-none focus:border-none focus:outline-none"
            />
            <div className="flex gap-2">
              <button className="flex items-center justify-center">
                <BiX size={24} color="white" />
              </button>

              <button className="flex items-center justify-center">
                <RxKeyboard size={24} color="white" />
              </button>

              <button className="px-5 py-2 bg-[var(--element-color)] rounded-r-full flex items-center justify-center ">
                <IoSearchOutline size={24} color="white" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center bg-[var(--element-color)] rounded-full ml-4 p-2 button-hover">
            <IoMicOutline size={24} color="white" />
          </div>
        </div>

        {/* Channel Option*/}
        <div className="flex flex-row items-center gap-5 text-white font-semibold">
          <div className="flex items-center gap-2 button-hover">
            <AiOutlinePlus size={24} />
            <p className="text-sm">Criar</p>
          </div>

          <div className="button-hover">
            <GoBell size={24} />
          </div>

          <div className="">
            <img
              alt="perfil"
              src="/profile.jpg"
              className="h-8 w-8 rounded-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
