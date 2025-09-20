import React, { useState } from "react";
import {
    ThemeProvider,
    createTheme,
    PaletteMode, // <- import the correct type
} from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Button from "@mui/material/Button";
import LightModeTwoToneIcon from "@mui/icons-material/LightModeTwoTone";
import DarkModeTwoToneIcon from "@mui/icons-material/DarkModeTwoTone";

const DarkLight = () => {
    const [mode, setMode] = useState<PaletteMode>("light"); // <- Type the state properly

    const theme = createTheme({
        palette: {
            mode,
        },
    });

    const toggleTheme = () => {
        setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
    };

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100vh",
                }}
            >
                <h1>{mode === "light" ? "Light Mode" : "Dark Mode"}</h1>

                <Button
                    onClick={toggleTheme}
                    variant="contained"
                    startIcon={
                        mode === "light" ? (
                            <LightModeTwoToneIcon />
                        ) : (
                            <DarkModeTwoToneIcon />
                        )
                    }
                    sx={{ marginTop: "16px" }}
                >
                    Toggle Theme
                </Button>
            </div>
        </ThemeProvider>
    );
};

export default DarkLight;
