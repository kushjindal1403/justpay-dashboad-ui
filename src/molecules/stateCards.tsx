import StatCard from '../atoms/card';
import { useTheme } from '@mui/material/styles';

export default function CardGrid() {
    const theme = useTheme(); // ✅ moved inside the component
    const mode = theme.palette.mode;
    const isDark = mode === "dark";

    const cardsData = [
        {
            title: 'Customers',
            value: '3,781',
            change: '+11.01%',
            backgroundColor: '#E3F5FF',
            isPositive: true,
        },
        {
            title: 'Orders',
            value: '1,219',
            change: '-0.03%',
            backgroundColor: isDark ? "#FFFFFF0D" : "#F7F9FB",
            isPositive: false,
        },
        {
            title: 'Revenue',
            value: '$695',
            change: '+15.03%',
            backgroundColor: isDark ? "#FFFFFF0D" : "#F7F9FB",
            isPositive: true,
        },
        {
            title: 'Growth',
            value: '30%',
            change: '+6.08%',
            backgroundColor: '#E5ECF6',
            isPositive: true,
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-[28px] max-w-[432px] h-[256px]">
            {cardsData.map((card, index) => (
                <StatCard key={index} {...card} />
            ))}
        </div>
    );
}
