import React from "react";
import { Box, Typography } from "@mui/material";
import { useTheme, Theme } from "@mui/material/styles";

const uData = [1000, 1100, 1200, 1300, 1400, 1500];
const pData = [900, 2000, 1500, 2000, 2500, 3800];
const xLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

type LegendItemProps = {
    color: string;
    label: string;
    value: string;
    textColor: string;
    valueColor: string;
};

const LegendItem: React.FC<LegendItemProps> = ({ color, label, value, textColor, valueColor }) => (
    <p
        style={{
            fontSize: "12px",
            fontWeight: 500,
            display: "inline",
            margin: "0 8px",
            color: textColor,
        }}
    >
        <span style={{ color, fontSize: "20px", marginRight: "4px" }}>•</span>
        {label}
        <span
            style={{
                fontSize: "15px",
                fontWeight: 600,
                fontFamily: "Inter",
                paddingLeft: "6px",
                color: valueColor,
            }}
        >
            {value}
        </span>
    </p>
);

export default function LineChartRevenue() {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const maxDataValue = Math.max(...uData, ...pData);
    const chartWidth = 600;
    const chartHeight = 280;

    const calculateXPosition = (index: number) => (index / (xLabels.length - 1)) * chartWidth;
    const calculateYPosition = (value: number) =>
        chartHeight - (value / maxDataValue) * chartHeight;

    const textColor = isDark ? "#e0e0e0" : "#000000";
    const valueColor = isDark ? "#ffffff" : "#000000";
    const gridColor = isDark ? "#444444" : "#e0e0e0";
    const labelColor = "#707070";
    const lineCurrentWeek = "#707070";
    const linePreviousWeek = "#A8C5DA";

    return (
        <Box
            sx={{
                backgroundColor: isDark ? "#2a2828ff" : "#ffffff",
                padding: "16px"
            }}
        >
            <Typography
                variant="h5"
                sx={{
                    textAlign: "left",
                    fontSize: "14px",
                    fontWeight: 600,
                    fontFamily: "Inter",
                    color: textColor,
                }}
            >
                Revenue
                <span style={{ marginLeft: "15px", display: "inline" }}>
                    |
                    <LegendItem
                        color={lineCurrentWeek}
                        label="Current week"
                        value="$58,211"
                        textColor={textColor}
                        valueColor={valueColor}
                    />
                    <LegendItem
                        color={linePreviousWeek}
                        label="Previous week"
                        value="$68,768"
                        textColor={textColor}
                        valueColor={valueColor}
                    />
                </span>
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "row",
                    width: chartWidth,
                    height: chartHeight,
                    position: "relative",
                    marginTop: "-20px",
                }}
            >
                {/* Y-Axis */}
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column-reverse",
                        gap: "28px",
                        height: "100%",
                        width: "50px",
                        paddingRight: "8px",
                        paddingBottom: "80px",
                        marginTop: "28px",
                    }}
                >
                    {[0, 1, 2, 3].map((index) => {
                        const yValue = (maxDataValue / 3) * index;
                        return (
                            <Box
                                key={index}
                                sx={{ position: "relative", display: "flex", alignItems: "center" }}
                            >
                                <Typography sx={{ fontSize: "12px", color: labelColor }}>
                                    {Math.round(yValue / 100)}M
                                </Typography>
                                <Box
                                    sx={{
                                        position: "absolute",
                                        left: "45px",
                                        width: "550px",
                                        height: "1px",
                                        backgroundColor: gridColor,
                                    }}
                                />
                            </Box>
                        );
                    })}
                </Box>

                {/* Chart Lines */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: "100%",
                        height: "100%",
                        position: "relative",
                    }}
                >
                    <svg width="100%" height="100%" style={{ position: "absolute", top: 0, left: 0 }}>
                        <path
                            d={`M${pData
                                .map((data, index) => {
                                    const x = calculateXPosition(index);
                                    const y = calculateYPosition(data);
                                    return `${x},${y}`;
                                })
                                .join(" L ")}`}
                            fill="none"
                            stroke={linePreviousWeek}
                            strokeWidth="2"
                        />
                    </svg>

                    <svg width="100%" height="100%" style={{ position: "absolute", top: 0, left: 0 }}>
                        <path
                            d={`M${uData
                                .map((data, index) => {
                                    const x = calculateXPosition(index);
                                    const y = calculateYPosition(data);
                                    return `${x},${y}`;
                                })
                                .join(" L ")}`}
                            fill="none"
                            stroke={lineCurrentWeek}
                            strokeWidth="2"
                        />
                    </svg>
                </Box>

                {/* X-Axis Labels */}
                <Box
                    sx={{
                        position: "absolute",
                        bottom: "28px",
                        width: "100%",
                        display: "flex",
                        justifyContent: "space-between",
                    }}
                >
                    {xLabels.map((label, index) => (
                        <Typography
                            key={index}
                            sx={{
                                fontSize: "12px",
                                color: labelColor,
                                textAlign: "center",
                                width: "16%",
                            }}
                        >
                            {label}
                        </Typography>
                    ))}
                </Box>
            </Box>
        </Box>
    );
}