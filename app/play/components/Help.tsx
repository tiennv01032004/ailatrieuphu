import {
  ContentCut,
  Groups,
  HelpCenter,
  PhoneInTalk,
} from "@mui/icons-material";
import { Box, Grid, Typography } from "@mui/material";
import HelpButton from "../../../components/common/HelpButton";

export default function Help() {
  const helpIcons = [ContentCut, PhoneInTalk, Groups];

  return (
    <Grid
      container
      spacing={2}
      sx={{
        mb: { xs: 3, md: 5 },
        alignItems: "center",
      }}
    >
      <Grid size={{ xs: 12, md: 6 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1.5, md: 2 },
            justifyContent: { xs: "center", md: "flex-start" },
          }}
        >
          <Box
            component="img"
            src={"icon.png"}
            sx={{
              width: { xs: 35, sm: 45 },
              height: { xs: 35, sm: 45 },
              objectFit: "contain",
            }}
          />

          <Typography
            sx={{
              fontWeight: "bold",
              textShadow: "0 0 10px #ffd700",
              textAlign: { xs: "center", md: "left" },
              whiteSpace: "nowrap",
            }}
          >
            AI LÀ TRIỆU PHÚ
          </Typography>
        </Box>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: { xs: "center", md: "flex-end" },
            gap: { xs: 1, sm: 2, md: 2.5 },
            flexWrap: "wrap",
          }}
        >
          {helpIcons.map((icon, index) => (
            <HelpButton key={index} IconComponent={icon} index={index} />
          ))}
        </Box>
      </Grid>
    </Grid>
  );
}
