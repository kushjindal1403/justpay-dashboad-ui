import React from "react";
import OrderHead from "../molecules/orderHead";
import Sidebar from "../components/sideBar";
import OrderList from "../molecules/orderList";

interface OrderProps {
    toggleTheme: () => void;
    mode: "light" | "dark";
}

const Order = ({ toggleTheme, mode }: OrderProps) => {
    return (
        <div className={`flex ${mode === "dark" ? "bg-[#1C1C1C]" : "bg-white"}`}>
      
            <OrderHead toggleTheme={toggleTheme} mode={mode} />
            <Sidebar  />
            <div
                className={`flex-1 pt-[80px] px-10 pb-1 font-inter text-[14px] font-semibold leading-[20px] text-left opacity-100`}
            >
                <p>Order List</p>
                <OrderList />
            </div>
        </div>
    );
};

export default Order;
