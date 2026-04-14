"use client";

import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Paper,
  Grid,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import LeaderboardIcon from "@mui/icons-material/Leaderboard";
import SettingsIcon from "@mui/icons-material/Settings";
import { useRouter } from "next/navigation";
import { useState } from "react";
import InstructionsModal from "@/components/layout/InstructionsModal";
import { Info } from "@mui/icons-material";

export default function HomePage() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleStartPlay = () => {
    router.push("/play");
  };

  return (
    <Box
      sx={{
        display: "flex",
        color: "white",
      }}
    >
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: 5,
        }}
      >
        <Container maxWidth="sm">
          <Stack spacing={4}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                width: "100%",

                filter: "drop-shadow(0 0 25px rgba(255, 215, 0, 0.6))",
              }}
            >
              <Box
                component="img"
                src="https://upload.wikimedia.org/wikipedia/vi/c/cb/ALTP_LOGO_2021.png"
                alt="Ai là triệu phú Logo"
                sx={{
                  width: 280,
                  height: 280,
                  borderRadius: "50%",
                  border: "6px solid",
                  borderColor: "primary.main",
                }}
              />
            </Box>

            <Paper
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.05)",
                backdropFilter: "blur(10px)",
                p: 2,
                borderRadius: "15px",
                border: "1px solid rgba(255, 215, 0, 0.3)",
                width: "100%",
                textAlign: "center",
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  color: "#ffd700",
                  fontWeight: "bold",
                  textShadow: "0 0 10px rgba(255, 215, 0, 0.5)",
                }}
              >
                Giải thưởng cao nhất: 150.000.000đ
              </Typography>
            </Paper>

            <Stack spacing={3} sx={{ width: "100%", mt: 2 }}>
              <Button
                variant="contained"
                fullWidth
                startIcon={<PlayArrowIcon sx={{ fontSize: 35 }} />}
                onClick={handleStartPlay}
                sx={{
                  py: 2,
                  fontSize: "1.6rem",
                  fontWeight: 900,
                  background: "primary.main",
                  color: "#000033",
                  border: "3px solid #FFF",
                  letterSpacing: "2px",
                }}
              >
                BẮT ĐẦU CHƠI
              </Button>

              <Button
                variant="outlined"
                fullWidth
                startIcon={<Info sx={{ fontSize: 25 }} />}
                onClick={() => setOpen(true)}
                sx={{
                  py: 1.8,
                  fontSize: "1.2rem",
                  fontWeight: "bold",
                  color: "#ffd700",
                  borderColor: "#ffd700",
                  borderWidth: "2px",
                  background: "secondary.main",
                }}
              >
                HƯỚNG DẪN LUẬT CHƠI
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <InstructionsModal isOpen={open} onClose={() => setOpen(false)} />
    </Box>
  );
}
