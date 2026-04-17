import { FaHouse, FaRegCircleUser } from "react-icons/fa6";
import { SiYoutubeshorts } from "react-icons/si";
import { MdOutlineSubscriptions } from "react-icons/md";

export type mainMenu = {
  title: string;
  icon: React.ReactNode;
};

export const main: mainMenu[] = [
  {
    title: "Início",
    icon: <FaHouse size={20} />,
  },
  {
    title: "Shorts",
    icon: <SiYoutubeshorts size={20} />,
  },
  {
    title: "Incrições",
    icon: <MdOutlineSubscriptions size={20} />,
  },
  { title: "Você", icon: <FaRegCircleUser size={20} /> },
];
