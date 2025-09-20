import BarClick from "../molecules/barGraph";
import LineChartRevenue from "../molecules/lineChart";
import Pie from "../molecules/pieChart";
import ProductTable from "../molecules/productTable";
import Revenue from "../molecules/revenue";
import CardGrid from "../molecules/stateCards";

const  Dashboard = () => {
    return (
        <div className="max-w-[892px] overflow-hidden flex flex-col gap-7 mx-auto">
                <div className="flex flex-row gap-7">
                <div className=" max-w-[432px] max-h-[252px]">
                    <CardGrid/>
                </div>

                <div className=" max-w-[432px] max-h-[252px]">
                    <BarClick/>
                </div>
            </div >
            <div className="flex flex-row gap-7">
                <div className="bg-[#F7F9FB] w-[662px] h-full">
                    <LineChartRevenue/>
                </div>
                <div className="bg-[#F7F9FB] text-black max-w-[202px] max-h-[318px]">
                    <Revenue/>
                </div>
            </div>
            <div className="flex flex-row gap-7">
                <div className="bg-[#F7F9FB]  w-[662px] max-h-[336px]">
                    <ProductTable/>
                </div>
                <div className="bg-[#F7F9FB]  max-w-[202px] max-h-full">
                    <Pie/>
                </div>
            </div>
            </div>


        
    )
}

export default Dashboard;