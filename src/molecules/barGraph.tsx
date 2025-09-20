import { Box, Typography, useTheme } from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';

type BarRendererParams = {
    x: number;
    y: number;
    width: number;
    height: number;
    color: string;
    isHighlighted: boolean;
};

const barChartsParams = {
    series: [
        {
            id: 'series-1',
            data: [22, 15, 18, 20, 20, 12],
            color: '#7799B8',
            stack: 'total',
            highlightScope: { highlight: 'item' },
            renderer: ({ x, y, width, height, color, isHighlighted }: BarRendererParams) => {
                const fill = isHighlighted ? '#2563eb' : color;
                
                return (
                    <rect
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        fill={fill}
                        style={{ transition: 'fill 0.3s ease' }}
                    />
                );
            },
        },
        {
            id: 'series-2',
            data: [5, 8, 10, 6, 8, 10],
            color: '#98A7B5',
            stack: 'total',
            highlightScope: { highlight: 'item' },
            renderer: ({ x, y, width, height, color, isHighlighted }: BarRendererParams) => {
                const fill = isHighlighted ? '#7e22ce' : color;
                
                return (
                    <rect
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        fill={fill}
                        style={{ transition: 'fill 0.3s ease' }}
                    />
                );
            },
        },
    ],
    xAxis: [
        {
            data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            id: 'axis1',
            scaleType: 'band',
            valueFormatter: (value: string) => `${value}`,
            categoryGapRatio: 0.6,
            barGapRatio: 1,
        },
    ],
    yAxis: [
        {
            min: 0,
            max: 30,
            tickValues: [0, 10, 20, 30], 
            valueFormatter: (value: number) => `${value}M`,
            showGrid: true,
            tickLabelSpacing: 0, 
            
        },
    ],
    height: 168,
    margin: { top: 0, bottom: 0, left: 0, right: 0 },
    grid: { horizontal: true },
} as const;

export default function BarClick() {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    return (
        <div className={`max-w-[432px] h-[252px] p-[24px] bg-[${isDark ? "#2a2828ff" : '#F7F9FB'
}]` }>
            <div className="flex flex-col items-start gap-2">
                <Typography
                    variant="h5"
                    component="div"
                    className="!text-sm !font-semibold"
                    style={{ fontFamily: 'Inter' }}
                >
                    Projections vs Actuals
                </Typography>

                <Box className="w-[384px] h-[168px]">
                    <BarChart {...barChartsParams} borderRadius={5}/>
                </Box>
            </div>
        </div>
    );
}
