import { Box, Typography } from "@mui/material";
import type { DrumKeyData } from "../types/DrumKeyData";


interface DrumKeyProps {
    data: DrumKeyData
}


export default function DrumKey({ data }: DrumKeyProps) {

    const playSound = () => {
        const audio = new Audio(`/sounds/${data.fileName}`);
        audio.currentTime = 0;
        audio.play()
    }


    return (
        <Box
            onClick={playSound}
            sx={{
                padding: "20px",
                backgroundColor: "rgba(255, 255, 255, 1)",
                borderRadius: "100vh",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                width: "70px",
                height: "70px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                margin: "auto",
                cursor: "pointer",
                color: "black",
                fontSize: "20px",
                fontWeight: "bold",
                transition: "all 0.2s ease-in-out",
                "&:hover": {
                    borderColor: "#ffeb3b", // Sarı çerçeve
                    boxShadow: "0 0 15px #ffeb3b", // Dışarıya doğru sarı parlama (glow)
                    transform: "scale(1.1)", // Hafif büyüme efekti
                    backgroundColor: "rgba(255, 255, 255, 0.9)", // Hoverda hafif şeffaflık değişimi
                }
            }}>
            <Typography variant="caption" sx={{ fontSize: "30px", lineHeight: 1.1, fontWeight: "bold" }}>
                {data.label}
            </Typography>
            <Typography variant="caption" sx={{ fontSize: "10px", fontWeight: "normal" }}>
                {data.soundName}
            </Typography>
        </Box>
    )
}