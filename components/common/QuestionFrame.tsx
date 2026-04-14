import { Paper, Typography, Box } from "@mui/material";
import { ReactNode } from "react";

interface QuestionFrameProps {
  children?: ReactNode;
  isCheckpoint?: boolean;
}

export default function QuestionFrame({
  children,
  isCheckpoint,
}: QuestionFrameProps) {
  return (
    <Paper
      elevation={20}
      sx={{
        p: { xs: 2, sm: 3, md: 4 },
        mb: { xs: 3, md: 5 },
        bgcolor: "background.paper",
        color: "white",
        position: "relative",
        border: { xs: "2px solid #5c6bc0", sm: "4px solid #5c6bc0" },
        boxShadow: `0 0 15px #1a237e, inset 0 0 15px #1a237e`,
        borderRadius: "20px",
        textAlign: "center",
        width: "100%",
        maxWidth: "100%",
        boxSizing: "border-box",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: "700",
          textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
          wordBreak: "break-word",
          fontSize: {
            xs: "1.25rem",
            sm: "1.75rem",
            md: "2.125rem",
          },
          lineHeight: { xs: 1.3, md: 1.5 },
        }}
      >
        {children}
      </Typography>
    </Paper>
  );
}
