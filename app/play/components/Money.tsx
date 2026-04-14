import { moneyPyramid } from "@/constants";
import { Box, List, ListItem, Paper, Typography } from "@mui/material";
import { useSelector } from "react-redux";

export default function Money() {
  const { currentIndex } = useSelector((state: any) => state.question);

  return (
    <Paper
      elevation={10}
      sx={{
        color: "white",
        p: 2,
        borderRadius: "20px",
        border: "3px solid #ffd700",
        boxShadow: `0 0 20px rgba(255, 215, 0, 0.3)`,
        height: "100%",
      }}
    >
      <Typography
        variant="h5"
        align="center"
        sx={{ fontWeight: "bold", mb: 0, color: "primary.main" }}
      >
        TIỀN THƯỞNG
      </Typography>
      <List
        dense
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          py: 2,
        }}
      >
        {moneyPyramid.slice(0, 15).map((amount, index) => {
          const levelIdx = 14 - index;
          const isCheckpoint = (levelIdx + 1) % 5 === 0;
          const isActive = levelIdx === currentIndex;

          return (
            <ListItem
              key={index}
              disablePadding
              sx={{
                bgcolor: isActive ? "primary.main" : "transparent",
                borderRadius: "4px",
                p: 0.6,
                minHeight: "initial",
                border: isActive ? "2px solid white" : "none",
                transition: "all 0.3s",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography
                  sx={{
                    color: isActive
                      ? "black"
                      : isCheckpoint
                        ? "primary.main"
                        : "#fff",
                    fontWeight: "bold",
                    fontSize: isActive ? "1.2rem" : "1rem",
                  }}
                >
                  {(levelIdx + 1).toString().padStart(2, "0")}
                </Typography>

                <Typography
                  sx={{
                    color: isActive
                      ? "black"
                      : isCheckpoint
                        ? "primary.main"
                        : "#fff",
                    fontWeight: "bold",
                    fontSize: isActive ? "1.2rem" : "1rem",
                    textAlign: "right",
                  }}
                >
                  {amount}
                </Typography>
              </Box>
            </ListItem>
          );
        })}
      </List>
    </Paper>
  );
}
