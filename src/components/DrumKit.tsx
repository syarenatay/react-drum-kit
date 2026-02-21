import { Grid, Paper, Typography } from "@mui/material";
import type { DrumKeyData } from "../types/DrumKeyData";
import DrumKey from "./DrumKey";



interface DrumKitProps {
    keys: DrumKeyData[]
}

export default function DrumKit({ keys }: DrumKitProps) {
    return (
        <Paper elevation={24} // Daha derin gölge
            sx={{
                padding: "60px",
                width: "50%",
                maxWidth: "500px",
                borderRadius: "20px",
                backgroundColor: "rgba(0, 0, 0, 0.6)",
                backdropFilter: "blur(10px)",
                color: "white",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                textAlign: "center",
            }}>
            <Typography sx={{mb: 4}} variant="h5" gutterBottom>
                DRUM KIT
            </Typography>

            <Grid container spacing={2}>
                {keys.map((key) => (
                    <Grid size={{ xs: 4 }} key={key.id}>
                        <DrumKey data={key} />
                    </Grid>
                ))}
            </Grid>


        </Paper>
    )
}