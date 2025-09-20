import React from "react";
import { useTheme } from "@mui/material";
import Img6 from "./../assets/contact/IconSet (1).png";
import Img7 from "./../assets/contact/IconSet (2).png";
import Img8 from "./../assets/contact/IconSet (3).png";
import Img9 from "./../assets/contact/IconSet (4).png";
import Img10 from "./../assets/contact/IconSet (5).png";
import Img11 from "./../assets/contact/IconSet (6).png";

// Contact data array
const contactData = [
    { name: "Natali Craig", img: Img6 },
    { name: "Drew Cano", img: Img7 },
    { name: "Orlando Diggs", img: Img8 },
    { name: "Andi Lane", img: Img9 },
    { name: "Kate Morrison", img: Img10 },
    { name: "Koray Okumus", img: Img11 },
];

const Contact = () => {
    const theme = useTheme();
    const mode = theme.palette.mode;
    const isDark = mode === "dark";

    return (
        <div className="max-w-[240px] h-[276px]">
            <h2
                className={`text-sm h-[36px] font-medium mb-2 text-left ${isDark ? "text-white" : "text-black"
                    }`}
            >
                Contact
            </h2>
                    
            <div className="flex flex-col gap-2">
            {contactData.map((contact, index) => (
                <div
                    key={index}
                    className="flex items-center gap-2 max-w-[232px] h-[32px] w-full box-border"
                >
                    <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${isDark ? "bg-gray-700" : "bg-blue-100"
                            }`}
                    >
                        <img
                            src={contact.img}
                            alt={`${contact.name} icon`}
                            className="w-full h-full object-cover rounded-full"
                        />
                    </div>
                    <div className="flex flex-col justify-center flex-1">
                        <span
                            className={`text-xs font-medium text-left ${isDark ? "text-white" : "text-black"
                                }`}
                        >
                            {contact.name}
                        </span>
                    </div>
                </div>
            ))}
            </div>
        </div>
    );
};

export default Contact;
