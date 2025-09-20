import { Box, Typography } from "@mui/material";
import WorldMap from "./../assets/WorldMap.png";
import { useTheme } from "@mui/material/styles";
import React from "react";

export default function Revenue() {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const locations = [
        { city: "New York", revenue: "72K", x: "40%", y: "30%" },
        { city: "San Francisco", revenue: "39K", x: "25%", y: "35%" },
        { city: "Sydney", revenue: "25K", x: "85%", y: "75%" },
        { city: "Singapore", revenue: "61K", x: "80%", y: "55%" },
    ];

    return (
        <div className="max-w-[202px]">
            <Box
                sx={{
                    backgroundColor: isDark ? "#2a2828ff" : "#ffffff",
                    padding: "24px",
                    borderRadius: "12px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "12px",
                }}
            >
                <Typography
                    variant="h5"
                    sx={{
                        textAlign: "left",
                        fontSize: "14px",
                        color: isDark ? "#ffffff" : '',
                        fontWeight: 600,
                        fontFamily: "Inter",
                        height: "20px",
                    }}
                >
                    Revenue by Location
                </Typography>
                <Box
                    sx={{
                        position: "relative",
                        width: "100%",
                        height: "82px",
                        borderRadius: "8px",
                        overflow: "hidden",
                    }}
                >
                    <img
                        src={WorldMap}
                        alt="Revenue Map"
                        className="w-full h-full object-cover rounded-md"
                    />

                    {/* Dots on Map */}
                    {locations.map((loc, index) => (
                        <div
                            key={index}
                            className="absolute group"
                            style={{
                                top: loc.y,
                                left: loc.x,
                                transform: "translate(-50%, -50%)",
                            }}
                        >
                            <div className="w-[8px] h-[8px] bg-black rounded-full border-2 border-white shadow" />
                            <div className="absolute hidden group-hover:flex flex-col items-center -top-7 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-black text-white text-[10px] rounded-md z-10">
                                <span>{loc.city}</span>
                                <span>{loc.revenue}</span>
                            </div>
                        </div>
                    ))}
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: "16px",
                    }}
                >
                    {locations.map((loc) => (
                        <Box key={loc.city}>
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    height: "22px",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: "12px",
                                        color:
                                            theme.palette.mode === "dark" ? "white" : "black",
                                    }}
                                >
                                    {loc.city}
                                </Typography>
                                <Typography
                                    sx={{
                                        fontSize: "12px",
                                        color:
                                            theme.palette.mode === "dark" ? "white" : "black",
                                    }}
                                >
                                    {loc.revenue}
                                </Typography>
                            </Box>
                            <Box
                                sx={{
                                    height: "2px",
                                    backgroundColor: "#A8C5DA",
                                    borderRadius: "4px",
                                    position: "relative",
                                }}
                            />
                        </Box>
                    ))}
                </Box>
            </Box>
        </div>
    );
}
