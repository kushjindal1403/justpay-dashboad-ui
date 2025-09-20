import React, { useState } from "react";
import KeyboardArrowRightTwoToneIcon from "@mui/icons-material/KeyboardArrowRightTwoTone";
import RememberMeTwoToneIcon from "@mui/icons-material/RememberMeTwoTone";
import BadgeTwoToneIcon from "@mui/icons-material/BadgeTwoTone";
import GroupsTwoToneIcon from "@mui/icons-material/GroupsTwoTone";
import WebTwoToneIcon from "@mui/icons-material/WebTwoTone";
import QuestionAnswerTwoToneIcon from "@mui/icons-material/QuestionAnswerTwoTone";
import { useTheme } from "@mui/material/styles";

type ActiveItemType =
    | null
    | "courses"
    | "subitem1"
    | "subitem2"
    | "subitem3"
    | "subitem4"
    | "subitem5"
    | "default"
    | "ecommerce"
    | "project"
    | "social";

const SidebarFrame3 = () => {
    const [activeItem, setActiveItem] = useState<ActiveItemType>(null);
    const [submenuOpen, setSubmenuOpen] = useState(false);
    const theme = useTheme();

    const toggleSubMenu = () => setSubmenuOpen((prev) => !prev);

    const isDark = theme.palette.mode === "dark";

    const isActiveClass = (isActive: boolean) =>
        isActive
            ? "bg-gray-100 dark:bg-gray-300"
            : "hover:bg-gray-100 dark:hover:bg-gray-400";

    const textColorClass = isDark ? "text-white" : "text-black";
    const titleColorClass = isDark ? "text-white" : "text-gray-500";

    return (
        <div className="w-44 flex flex-col gap-2 p-2">
            {/* Sidebar title */}
            <div

                className={`h-[28px] w-full  text-left font-bold text-lg font-mono bg-transparent opacity-[0.4] border-none cursor-pointer  ${titleColorClass
                    }`}
            >
                Pages
            </div>

            {/* Navigation List */}
            <div className="flex flex-col gap-1">
                {/* User Profile + Submenu */}
                <div
                    className={`flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer ${isActiveClass(
                        activeItem === "courses"
                    )}`}
                    onClick={() => {
                        setActiveItem("courses");
                        toggleSubMenu();
                    }}
                >
                    <KeyboardArrowRightTwoToneIcon fontSize="small" />
                    <RememberMeTwoToneIcon fontSize="small" />
                    <span className={`text-sm font-medium ${textColorClass}`}>
                        User Profile
                    </span>
                </div>

                {/* Submenu */}
                {submenuOpen && (
                    <div className="flex flex-col space-y-1 pl-7">
                        {[
                            { key: "subitem1", label: "Overview" },
                            { key: "subitem2", label: "Projects" },
                            { key: "subitem3", label: "Campaigns" },
                            { key: "subitem4", label: "Documents" },
                            { key: "subitem5", label: "Followers" },
                        ].map(({ key, label }) => (
                            <div
                                key={key}
                                className={`text-sm px-2 py-1 rounded-md cursor-pointer transition-colors ${activeItem === key
                                    ? "bg-gray-200 dark:bg-gray-700"
                                    : "hover:bg-gray-100 dark:hover:bg-gray-400"
                                    }`}
                                onClick={() => setActiveItem(key as ActiveItemType)}
                            >
                                <span className={`${textColorClass} font-normal`}>{label}</span>
                            </div>
                        ))}
                    </div>
                )}

                {/* Other menu items */}
                <SidebarItem
                    icon={<BadgeTwoToneIcon fontSize="small" />}
                    label="Account"
                    isActive={activeItem === "default"}
                    onClick={() => setActiveItem("default")}
                    isDark={isDark}
                />

                <SidebarItem
                    icon={<GroupsTwoToneIcon fontSize="small" />}
                    label="Corporate"
                    isActive={activeItem === "ecommerce"}
                    onClick={() => setActiveItem("ecommerce")}
                    isDark={isDark}
                />

                <SidebarItem
                    icon={<WebTwoToneIcon fontSize="small" />}
                    label="Blog"
                    isActive={activeItem === "project"}
                    onClick={() => setActiveItem("project")}
                    isDark={isDark}
                />

                <SidebarItem
                    icon={<QuestionAnswerTwoToneIcon fontSize="small" />}
                    label="Social"
                    isActive={activeItem === "social"}
                    onClick={() => setActiveItem("social")}
                    isDark={isDark}
                />
            </div>
        </div>
    );
};

// Reusable sidebar item
const SidebarItem = ({
    icon,
    label,
    isActive,
    onClick,
    isDark,
}: {
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
    isDark: boolean;
}) => {
    return (
        <div
            className={`flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer transition-colors ${isActive
                ? "bg-gray-200 dark:bg-gray-700"
                : "hover:bg-gray-100 dark:hover:bg-gray-400"
                }`}
            onClick={onClick}
        >
            <KeyboardArrowRightTwoToneIcon fontSize="small" />
            {icon}
            <span className={`text-sm font-medium ${isDark ? "text-white" : "text-black"}`}>
                {label}
            </span>
        </div>
    );
};

export default SidebarFrame3;
