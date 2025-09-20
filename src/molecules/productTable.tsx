
import { Box, Typography, Table, TableBody, TableCell, TableHead, TableRow, useTheme } from '@mui/material'; //import table component

export default function ProductTable() {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const products = [
        { name: 'ASOS Ridley High Waist', price: '$79.49', qty: 82, amount: '$6,518.18' },
        { name: 'Marco Lightweight Shirt', price: '$128.50', qty: 37, amount: '$4,754.50' },
        { name: 'Half Sleeve Shirt', price: '$39.99', qty: 64, amount: '2,559.36' },
        { name: 'Lightweight Jacket', price: '$20.00', qty: 184, amount: '$3,680.00' },
        { name: 'Marco Shoes', price: '$79.49', qty: 64, amount: '$1,965.81' },
    ];

    return (
        <div className='max-w-[662px] h-[336px]'>
            <Box sx={{
                padding: '24px', display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: isDark ? '#2a2828ff' : '',
                gap: "4px" }}>
            <Typography variant="h5" style={{ textAlign: 'left', fontSize: '14px', fontWeight: '600', fontFamily: 'Inter' }}>
                Top Selling Products
            </Typography>
            <Table sx={{ borderCollapse: 'collapse', height: '264px' }}>
                <TableHead>
                    <TableRow sx={{ height: '40px'! }}>
                        <TableCell sx={{ color: 'GrayText', borderBottom: '1px solid #e0e0e0', padding: '0' }}>Name</TableCell>
                        <TableCell sx={{ color: 'GrayText', borderBottom: '1px solid #e0e0e0', padding: '0' }}>Price</TableCell>
                        <TableCell sx={{ color: 'GrayText', borderBottom: '1px solid #e0e0e0', padding: '0' }}>Quantity</TableCell>
                        <TableCell sx={{ color: 'GrayText', borderBottom: '1px solid #e0e0e0', padding: '0' }}>Amount</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody sx={{paddingBottom: '32px'}}>
                    {products.map((product) => (
                        <TableRow key={product.name} sx={{ height: '40px' ! }}>
                            <TableCell sx={{ borderBottom: 'none', padding: '0' }}>{product.name}</TableCell>
                            <TableCell sx={{ borderBottom: 'none', padding: '0' }}>{product.price}</TableCell>
                            <TableCell sx={{ borderBottom: 'none', padding: '0' }}>{product.qty}</TableCell>
                            <TableCell sx={{ borderBottom: 'none', padding: '0' }}>{product.amount}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Box>
        </div>
    );
}
