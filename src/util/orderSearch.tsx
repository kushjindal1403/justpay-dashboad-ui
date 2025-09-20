
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

export default function OrderSearch() {
    return (
        <div className="relative flex items-center w-[160px] h-[28px] px-2 py-1 bg-gray-100 rounded-md gap-2">

            {/* Search Icon */}
            <div className="flex items-center text-gray-500 min-h-[28px]">
                <SearchIcon fontSize="small" />
            </div>

            {/* Input Field */}
            <InputBase
                placeholder="Search…"
                inputProps={{ 'aria-label': 'search' }}
                className="text-xs w-full text-gray-600 placeholder:text-gray-400 focus:outline-none"
                sx={{
                    '& .MuiInputBase-input': {
                        padding: 0,
                    },
                }}
            />
        </div>
    );
}
