import { useNavigate } from "react-router-dom";
import { useTheme } from "@mui/material";
import SideBarFrame2 from "../atoms/sideBar-Frame2";
import SidebarFrame3 from "../atoms/sideBar-Frame3";

const Sidebar = () => {
    const theme = useTheme();
    const mode = theme.palette.mode;
    const isDark = mode === "dark";
    const navigate = useNavigate();

    return (
        <div
            className={` mx-auto max-w-[212px] h-[1206px] px-4 py-5 flex flex-col items-center border-r ${isDark ? "bg-[#1C1C1C] text-white border-white/10" : "bg-white text-[#1C1C1C] border-black/10"
                } transition-all duration-300`}
        >
            <div className="w-full min-w-[180px] flex items-center gap-2 mb-6">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    alt="Profile"
                    className="w-6 h-6 rounded-full object-cover"
                />
                <span className="text-sm font-medium">ByeWind</span>
            </div>

            <div className="w-full flex flex-col gap-4 max-w-[180px]">
                
                <div className="flex flex-col gap-1 mb-3">
                    <button
                        onClick={() => navigate("/")}
                        className={`text-[16px] font-bold px-2 py-[3px] rounded-lg border ${isDark ? "text-white border-white/30" : "text-[#1C1C1C66] border-[#1C1C1C66]"
                            } hover:opacity-80 transition`}
                        style={{ fontFamily: "'Space Mono', monospace" }}
                    >
                        HomePage
                    </button>

                    <button
                        onClick={() => navigate("/order")}
                        className={`text-[16px] font-bold px-2 py-[3px] rounded-lg border ${isDark ? "text-white border-white/30" : "text-[#1C1C1C66] border-[#1C1C1C66]"
                            } hover:opacity-80 transition`}
                        style={{ fontFamily: "'Space Mono', monospace" }}
                    >
                        OrderPage
                    </button>
                </div>

               
               <div className="ml-4 space-y-1 flex flex-col gap-2">
                <div className="flex gap-4 text-left font-light text-md">
                    <h3 className="opacity-[0.8]">Favourites</h3>
                        <h3 className="bg-transparent opacity-[0.4]">Recent</h3>
                </div>
  {["Overview", "Projects"].map((label) => (
    <div
      key={label}
      className="flex items-center space-x-2 text-sm font-medium"
    >
      <span className={`${isDark ? "text-gray-500" : "text-gray-400"} text-base`}>•</span>
      <span className={`${isDark ? "text-gray-300" : "text-black"}`}>
        {label}
      </span>
    </div>
  ))}
</div>


                <SideBarFrame2 />
                <SidebarFrame3 />
            </div>
            
        </div>
    );
};

export default Sidebar;
