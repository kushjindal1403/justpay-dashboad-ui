import React, { useState } from "react";
import {
    Box,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Checkbox,
    useTheme,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import FilterListIcon from "@mui/icons-material/FilterList";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ImportExportIcon from "@mui/icons-material/ImportExport";

const OrderSearch = () => <input placeholder="Search..." className="border px-3 py-2 rounded-md" />;

const initialOrders = [
    { id: "#CM9801", user: "Natali Craig", project: "Landing Page", address: "Meadow Lane Oakland", date: "2023-09-19", status: "In Progress" },
    { id: "#CM9802", user: "Kate Morrison", project: "CRM Admin pages", address: "Larry San Francisco", date: "2023-09-18", status: "Complete" },
    { id: "#CM9803", user: "Drew Cano", project: "Client Project", address: "Bagwell Avenue Ocala", date: "2023-09-18", status: "Pending" },
    { id: "#CM9804", user: "Orlando Diggs", project: "Admin Dashboard", address: "Washburn Baton Rouge", date: "2023-09-17", status: "Approved" },
    { id: "#CM9805", user: "Andi Lane", project: "App Landing Page", address: "Nest Lane Olivette", date: "2023-09-16", status: "Rejected" },
];

const OrderList = () => {
    const [orders, setOrders] = useState(initialOrders);
    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const handleSortClick = () => {
        const sortedOrders = [...orders].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        setOrders(sortedOrders);
    };

    const handleFilterClick = () => {
        setOrders(initialOrders);
    };

    const handleSelectRow = (event: React.ChangeEvent<HTMLInputElement>, orderId: string) => {
        const selectedIndex = selectedRows.indexOf(orderId);
        let newSelectedRows = [...selectedRows];

        if (selectedIndex === -1) {
            newSelectedRows.push(orderId);
        } else {
            newSelectedRows.splice(selectedIndex, 1);
        }

        setSelectedRows(newSelectedRows);
    };

    const handleSelectAllRows = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            setSelectedRows(orders.map((order) => order.id));
        } else {
            setSelectedRows([]);
        }
    };
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    return (
        <div>
            <div className="flex justify-between items-center  p-3 rounded-lg mb-5">
                <div className="flex gap-2">
                    <Button
                        variant="contained"
                        className={`!bg-transparent !shadow-none hover:bg-gray-200 text-gray-500`}
                    >
                        <AddIcon sx={{ color: isDark ? 'white' : 'black' }} />
                    </Button>
                    <Button
                        variant="contained"
                        className={`!bg-transparent !shadow-none hover:bg-gray-200 text-gray-500`}
                        onClick={handleFilterClick}
                    >
                        <FilterListIcon sx={{ color: isDark ? 'white' : 'black' }} />
                    </Button>
                    <Button
                        variant="contained"
                        className={`!bg-transparent !shadow-none hover:bg-gray-200 text-gray-500`}
                        onClick={handleSortClick}
                    >
                        <ImportExportIcon sx={{ color: isDark ? 'white' : 'black' }} />
                    </Button>
                </div>
                <OrderSearch />
            </div>

            <TableContainer component={Paper}>
                <Table className="min-w-full" aria-label="order table">
                    <TableHead>
                        <TableRow className={isDark ? 'bg-[#444444]' : 'bg-gray-50'} >
                            <TableCell padding="checkbox">
                                <Checkbox
                                    checked={selectedRows.length === orders.length}
                                    onChange={handleSelectAllRows}
                                />
                            </TableCell>
                            <TableCell sx={{color: isDark ? 'white' : 'black'}}>Order ID</TableCell>
                            <TableCell sx={{color: isDark ? 'white' : 'black'}}>User</TableCell>
                            <TableCell sx={{color: isDark ? 'white' : 'black'}}>Project</TableCell>
                            <TableCell sx={{color: isDark ? 'white' : 'black'}}>Address</TableCell>
                            <TableCell sx={{color: isDark ? 'white' : 'black'}}>Date</TableCell>
                            <TableCell sx={{color: isDark ? 'white' : 'black'}}>Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {orders.map((order) => (
                            <TableRow key={order.id} className="hover:bg-gray-100">
                                <TableCell padding="checkbox">
                                    <Checkbox
                                        checked={selectedRows.includes(order.id)}
                                        onChange={(event) => handleSelectRow(event, order.id)}
                                    />
                                </TableCell>
                                <TableCell>{order.id}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <img
                                            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                                            alt={order.user}
                                            className="w-8 h-8 rounded-full"
                                        />
                                        <span>{order.user}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{order.project}</TableCell>
                                <TableCell>{order.address}</TableCell>
                                <TableCell className="flex items-center gap-1">
                                    <CalendarTodayIcon fontSize="small" />
                                    {order.date}
                                </TableCell>
                                <TableCell>
                                    <span className={`font-bold ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    );
};

const getStatusColor = (status: string) => {
    switch (status) {
        case "In Progress":
            return "text-blue-500";
        case "Complete":
            return "text-green-600";
        case "Pending":
            return "text-yellow-500";
        case "Approved":
            return "text-purple-500";
        case "Rejected":
            return "text-red-500";
        default:
            return "text-gray-800";
    }
};

export default OrderList;
