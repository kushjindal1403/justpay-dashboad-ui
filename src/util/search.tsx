
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import { useTheme } from '@mui/material';

export default function SearchBar() {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    return (
        <div className="relative flex items-center gap-2 w-[160px] h-[28px] px-2 py-1 bg-gray-100 rounded-md opacity-100">

         
            <div className="flex items-center text-gray-500 min-h-[28px]">
                <SearchIcon fontSize="small" />
            </div>

            <InputBase
                placeholder="Search…"
                inputProps={{ 'aria-label': 'search' }}
                className={`text-xs w-full  ${isDark ? "text-black" : "text-gray-400"} focus:outline-none`}
                sx={{
                    '& .MuiInputBase-input': {
                        padding: 0,
                    },
                }}
            />

            {/* Slash Keys */}
            <div className="flex items-center text-gray-500 text-[10px]">⌘</div>
            <div className="flex items-center text-gray-500 text-[10px]">/</div>
        </div>
    );
}
