import React from 'react';
import { Card, CardContent, Typography, useTheme } from '@mui/material';
import { styled } from '@mui/material/styles';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

type StatCardProps = {
    title: string;
    value: string | number;
    change: string;
    backgroundColor?: string;
    isPositive?: boolean;
};

const StyledCard = styled(Card)(({ theme }) => ({
    width: '100%',
    maxWidth: '202px',
    minWidth: '200px',
    maxHeight: '112px',
    borderRadius: '16px',
    padding: '4px',
    boxSizing: 'border-box',
}));

const StatCard: React.FC<StatCardProps> = ({
    title,
    value,
    change,
    backgroundColor,
    isPositive = true,
}) => {
    const theme = useTheme();
    const textColor = theme.palette.mode === 'dark' ? 'white' : 'black';

    return (
        <StyledCard style={{ backgroundColor }}>
            <CardContent>
                <Typography
                    variant="h6"
                    sx={{
                        fontSize: 14,
                        fontWeight: 600,
                        fontFamily: 'Inter',
                        color: textColor,
                        mb: 1.5,
                        textAlign: 'left',
                    }}
                >
                    {title}
                </Typography>

                <Typography
                    variant="h5"
                    sx={{
                        fontSize: 24,
                        fontWeight: 600,
                        fontFamily: 'Inter',
                        color: textColor,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    {value}
                    <span
                        style={{
                            fontSize: '12px',
                            fontWeight: 400,
                            display: 'flex',
                            alignItems: 'center',
                            color: textColor,
                            marginLeft: '8px',
                        }}
                    >
                        {change}
                        {isPositive ? (
                            <TrendingUpIcon sx={{ fontSize: 14, ml: 0.5 }} />
                        ) : (
                            <TrendingDownIcon sx={{ fontSize: 14, ml: 0.5 }} />
                        )}
                    </span>
                </Typography>
            </CardContent>
        </StyledCard>
    );
};

export default StatCard;
