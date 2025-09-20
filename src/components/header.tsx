
import ChromeReaderModeTwoToneIcon from "@mui/icons-material/ChromeReaderModeTwoTone";
import GradeTwoToneIcon from "@mui/icons-material/GradeTwoTone";
import LightModeTwoToneIcon from "@mui/icons-material/LightModeTwoTone";
import DarkModeTwoToneIcon from "@mui/icons-material/DarkModeTwoTone";
import HistoryTwoToneIcon from "@mui/icons-material/HistoryTwoTone";
import NotificationsNoneTwoToneIcon from "@mui/icons-material/NotificationsNoneTwoTone";

import Breadcrumbs from "../util/breadcrumbs";
import Search from "../util/search";


const Header = ({ toggleTheme, mode }: { toggleTheme: () => void; mode: "light" | "dark" }) => {
    return (
        <div
            className={`fixed top-0 z-50 h-[60px] flex my-auto items-center justify-between px-7 border-b ${mode === "dark"
                    ? "bg-[#1C1C1C] border-white/10 text-white"
                    : "bg-white border-black/10 text-black"
                } 
      left-[245px] right-[300px] 
      max-w-[948px]
      mx-auto
      max-h-[68px]
      md:left-0 md:right-0 md:px-4 md:flex md:items-start md:h-auto md:py-2
      sm:px-2 sm:h-auto `}
        >
            <div className="flex items-center gap-4 ">
                <ChromeReaderModeTwoToneIcon fontSize="small" />
                <GradeTwoToneIcon fontSize="small" />
            </div>
            <div className="hidden md:block md:w-full ">
                <Breadcrumbs />
            </div>
            <div className="flex-1 flex justify-center md:w-full md:mr-3">
                <Search />
            </div>
            <div className="flex items-center gap-4 md:self-end ">
                <div onClick={toggleTheme} className="cursor-pointer">
                    {mode === "light" ? (
                        <LightModeTwoToneIcon fontSize="small" />
                    ) : (
                        <DarkModeTwoToneIcon fontSize="small" />
                    )}
                </div>
                <HistoryTwoToneIcon fontSize="small" />
                <NotificationsNoneTwoToneIcon fontSize="small" />
                <ChromeReaderModeTwoToneIcon fontSize="small" />
            </div>
        </div>
    );
};

export default Header;
