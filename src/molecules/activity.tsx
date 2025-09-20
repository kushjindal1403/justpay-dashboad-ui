import Img1 from "./../assets/3D05.png";
import Img2 from "./../assets/3D08.png";
import Img3 from "./../assets/Female05.png";
import Img4 from "./../assets/Male07.png";
import Img5 from "./../assets/Male11.png";
import { useTheme } from "@mui/material";

const activities = [
    {
        avatar: Img1,
        title: "You have a bug that needs...",
        time: "Just now",
    },
    {
        avatar: Img2,
        title: "Released a new version",
        time: "59 minutes ago",
    },
    {
        avatar: Img3,
        title: "Submitted a bug",
        time: "12 hours ago",
    },
    {
        avatar: Img4,
        title: "Modified A data in Page X",
        time: "Today, 11:59AM",
    },
    {
        avatar: Img5,
        title: "Deleted a page in project X",
        time: "Feb 2, 2023",
    },
];

const Activity = () => {
    const theme = useTheme();
    const mode = theme.palette.mode;

    return (
        <div className="max-w-[240px] h-[306px]">
            <div
                className={`text-sm font-medium text-left h-[36px] mb-2 ${mode === "dark" ? "text-gray-300" : "text-gray-800"
                    }`}
            >
                Activities
            </div>

            <div className="max-w-[232px] flex flex-col gap-1 overflow-y-auto">
                {activities.map((item, index) => (
                    <div
                        key={index}
                        className="h-[46px] flex gap-2 p-1 rounded-lg w-full box-border"
                    >
                        <div className="w-6 h-6 rounded-full bg-[#E3F5FF] flex items-center justify-center overflow-hidden">
                            <img
                                src={item.avatar}
                                alt="avatar"
                                className="w-full h-full object-cover rounded-full"
                            />
                        </div>
                        <div className="flex flex-col flex-1 justify-center">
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

export default Activity;
