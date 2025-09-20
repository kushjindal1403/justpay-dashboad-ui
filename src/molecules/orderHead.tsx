import ChromeReaderModeTwoToneIcon from "@mui/icons-material/ChromeReaderModeTwoTone";
import GradeTwoToneIcon from "@mui/icons-material/GradeTwoTone";
import LightModeTwoToneIcon from "@mui/icons-material/LightModeTwoTone";
import DarkModeTwoToneIcon from "@mui/icons-material/DarkModeTwoTone";
import HistoryTwoToneIcon from "@mui/icons-material/HistoryTwoTone";
import NotificationsNoneTwoToneIcon from "@mui/icons-material/NotificationsNoneTwoTone";
import Breadcrumbs from "../util/breadcrumbs";
import SearchBar from "../util/search";

interface OrderHeadProps {
    toggleTheme: () => void;
    mode: "light" | "dark";
}

const OrderHead = ({ toggleTheme, mode }: OrderHeadProps) => {
    return (
        <div
            className={`absolute top-0 left-[245px] right-0 h-[60px] border-b px-7 flex items-center justify-between z-10 ${mode === "dark"
                    ? "bg-[#1C1C1C] text-white border-white/10"
                    : "bg-white text-[#1C1C1C] border-black/10"
                }`}
        >
            <div className="flex items-center gap-4">
                <ChromeReaderModeTwoToneIcon />
                <GradeTwoToneIcon />
                
            </div>

            <div className="mr-[250px]">
                <Breadcrumbs />
            </div>

            <SearchBar />

            <div className="flex items-center gap-4">
           
                <div onClick={toggleTheme} className="cursor-pointer">
                    {mode === "light" ? <LightModeTwoToneIcon /> : <DarkModeTwoToneIcon />}
                </div>
                <HistoryTwoToneIcon />
                <NotificationsNoneTwoToneIcon />
                <ChromeReaderModeTwoToneIcon className="mr-2" />
            </div>
        </div>
    );
};

export default OrderHead;
