import React from "react";
import DonutSmallTwoToneIcon from "@mui/icons-material/DonutSmallTwoTone";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import FolderOpenOutlinedIcon from "@mui/icons-material/FolderOpenOutlined";
import ImportContactsTwoToneIcon from "@mui/icons-material/ImportContactsTwoTone";
import KeyboardArrowRightTwoToneIcon from "@mui/icons-material/KeyboardArrowRightTwoTone";
import { useTheme } from "@mui/material/styles";

const items = [
    {
        label: "Default",
        icon: <DonutSmallTwoToneIcon fontSize="small" />,
        active: true,
    },
    {
        label: "e-commerce",
        icon: <LocalMallOutlinedIcon fontSize="small" />,
    },
    {
        label: "Project",
        icon: <FolderOpenOutlinedIcon fontSize="small" />,
    },
    {
        label: "Online course",
        icon: <ImportContactsTwoToneIcon fontSize="small" />,
    },
];

const SideBarFrame2 = () => {
    const theme = useTheme();
    const textColor = theme.palette.mode === "dark" ? "text-white" : "text-black";
    const inactiveTextColor = theme.palette.mode === "dark" ? "text-gray-400" : "text-gray-600";
    const hoverBg = theme.palette.mode === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-100";
    const activeBg = theme.palette.mode === "dark" ? "bg-gray-800" : "bg-gray-200";
    const borderColor = theme.palette.mode === "dark" ? "bg-gray-900" : "bg-gray-300";

    return (
        <div className="w-44 flex flex-col gap-2 ">
       
            <div
       
                className={`h-[28px] w-full  text-left font-bold text-lg font-mono bg-transparent opacity-[0.4] border-none cursor-pointer  ${theme.palette.mode === "dark" ? "text-white" : "text-gray-500"
                    }`}
            >
                Dashboard
            </div>
            <div className="flex flex-col gap-2">
                {items.map(({ label, icon, active }, idx) => (
                    <div
                        key={idx}
                        className={` h-[28px] flex items-center gap-2 rounded-lg cursor-pointer px-2 relative transition-colors duration-200
              ${active ? activeBg : ""}
              ${hoverBg}
            `}
                    >
                        {active && (
                            <span
                                className={`absolute left-0 top-0 h-full w-1 rounded-l-lg ${borderColor}`}
                                aria-hidden="true"
                            />
                        )}

                        {/* Icons */}
                        <span className="flex items-center justify-start gap-2 ml-3">
                            {active ? (
                                icon
                            ) : (
                                <>
                                    <KeyboardArrowRightTwoToneIcon fontSize="small" />
                                    {icon}
                                </>
                            )}
                        </span>

                        {/* Text */}
                        <span className={`${active ? textColor : inactiveTextColor} text-sm font-medium text-center`}>
                            {label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SideBarFrame2;
