
import BugReportIcon from "@mui/icons-material/BugReport";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import SensorsIcon from "@mui/icons-material/Sensors";
import { useTheme } from "@mui/material";

const notifications = [
    {
        icon: <BugReportIcon className="text-[14px] text-[#555]" />,
        title: "You have a bug that needs...",
        time: "Just now",
        bg: "#E3F5FF",
    },
    {
        icon: <PersonOutlineIcon className="text-[14px] text-[#555]" />,
        title: "New user registered",
        time: "59 minutes ago",
        bg: "#E3F5FF",
    },
    {
        icon: <BugReportIcon className="text-[14px] text-[#555]" />,
        title: "You have a bug that needs...",
        time: "12 hours ago",
        bg: "#E3F5FF",
    },
    {
        icon: <SensorsIcon className="text-[14px] text-[#555]" />,
        title: "Andi Lane subscribed to you",
        time: "Today, 11:59AM",
        bg: "#E3F5FF",
    },
];

const Notification = () => {
    const theme = useTheme();
    const mode = theme.palette.mode;

    return (
        <div className="max-w-[240px] h-[252px]">
            <div className={`text-sm text-left h-[36px] mb-2 font-medium ${mode === "dark" ? "text-gray-300" : "text-gray-800"}`}>
                Notification
            </div>
            <div className="max-w-[232px] flex flex-col gap-1">
            {notifications.map((item, index) => (
                <div
                    key={index}
                    className="h-[46px] flex gap-2 p-1 rounded-2 w-full box-border"
                >
                    <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[14px] bg-[#E3F5FF]"
                    >
                        {item.icon}
                    </div>

                    <div className="flex flex-col flex-1">
                        <div
                            className={`text-[12px] font-medium text-left ${mode === "dark" ? "text-white" : "text-black"
                                }`}
                        >
                            {item.title}
                        </div>
                        <div className="text-[10px] font-light text-[#888] text-left">
                            {item.time}
                        </div>
                    </div>
                </div>
            ))}
        </div>
        </div>
    );
};

export default Notification;
