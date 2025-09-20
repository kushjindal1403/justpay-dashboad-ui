import React from "react";
import Header from "../components/header";
import Sidebar from "../components/sideBar";
import Notification from "../molecules/notifications";
import Dashboard from "../organisms/dashboard";
import Messages from "../components/messages";

interface HomeProps {
    toggleTheme: () => void;
    mode: "dark" | "light" // or just `string` if more modes
}

const Home: React.FC<HomeProps> = ({ toggleTheme, mode }) => {
    return (
        <div className={`${mode === "dark" ? "bg-[#1C1C1C]" : "bg-white"} flex min-h-screen max-w-[1440px] mx-auto  `}>
            
            <Header toggleTheme={toggleTheme} mode={mode} />
            <Sidebar  />

            <main
                className="flex-1 max-w-[948px] border-r pt-[80px] pr-2 pb-1 font-inter text-left font-semibold text-[14px] leading-[20px] opacity-100"
            >
                <p className="pb-2">eCommerce</p>
                <Dashboard />
            </main>
            <Messages />
        </div>
    );
};

export default Home;
