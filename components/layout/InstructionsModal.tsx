"use client";

import {
  Box,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
} from "@mui/material";
import {
  EmojiEvents,
  Timer,
  ExpandMore,
  CheckCircle,
  Close as CloseIcon,
  Info as InfoIcon,
} from "@mui/icons-material";
import { useState } from "react";

interface InstructionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InstructionsModal({
  isOpen,
  onClose,
}: InstructionsModalProps) {
  const rules = [
    {
      title: "Luật chơi",
      icon: <CheckCircle color="primary" />,
      content:
        "Trả lời lần lượt 15 câu hỏi trắc nghiệm. Mỗi câu có 1 đáp án đúng.",
    },
    {
      title: "Rủi ro cực lớn",
      icon: <EmojiEvents color="primary" />,
      content:
        "Hãy cẩn thận! Chỉ cần trả lời sai 1 câu, bạn sẽ mất trắng toàn bộ số tiền thưởng đã tích lũy.",
    },
    {
      title: "Dừng cuộc chơi",
      icon: <Timer color="primary" />,
      content:
        "Bạn có quyền dừng cuộc chơi bất cứ lúc nào để bảo toàn số tiền thưởng hiện tại.",
    },
    {
      title: "Thời gian",
      icon: <Timer color="primary" />,
      content: "Hãy suy nghĩ kỹ, không có giới hạn thời gian cho mỗi câu hỏi.",
    },
  ];

  return (
    <>
      <Dialog
        open={isOpen}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        scroll="paper"
        PaperProps={{
          sx: {
            bgcolor: "#0a0a3a",
            color: "white",
            borderRadius: 3,
            border: "2px solid #5c6bc0",
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05), rgba(255,255,255,0))",
          },
        }}
      >
        <DialogTitle
          sx={{ m: 0, p: 2, textAlign: "center", fontWeight: "bold" }}
        >
          <Typography
            variant="h5"
            sx={{ color: "#ffd700", fontWeight: "bold" }}
          >
            HƯỚNG DẪN CHƠI
          </Typography>
          <IconButton
            onClick={onClose}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: "white",
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent
          dividers
          sx={{ borderColor: "rgba(255,255,255,0.1)", pb: 4 }}
        >
          <List>
            {rules.map((rule, index) => (
              <ListItem key={index} sx={{ px: 0 }}>
                <ListItemIcon sx={{ minWidth: 40 }}>{rule.icon}</ListItemIcon>
                <ListItemText
                  primary={<Typography>{rule.title}</Typography>}
                  secondary={
                    <Typography
                      variant="body2"
                      sx={{ color: "rgba(255,255,255,0.6)" }}
                    >
                      {rule.content}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 2, bgcolor: "rgba(255,255,255,0.1)" }} />

          <Typography
            variant="subtitle1"
            sx={{ mb: 1, color: "#ffd700", fontWeight: "bold" }}
          >
            Quyền trợ giúp:
          </Typography>

          <Accordion
            sx={{ bgcolor: "rgba(255,255,255,0.05)", color: "white", mb: 0.5 }}
          >
            <AccordionSummary
              expandIcon={<ExpandMore sx={{ color: "white" }} />}
            >
              <Typography variant="body2">50:50</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0 }}>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                Loại bỏ 2 phương án sai.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
            sx={{ bgcolor: "rgba(255,255,255,0.05)", color: "white", mb: 0.5 }}
          >
            <AccordionSummary
              expandIcon={<ExpandMore sx={{ color: "white" }} />}
            >
              <Typography variant="body2">Gọi điện cho người thân</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0 }}>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                Hỏi ý kiến từ chuyên gia.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion sx={{ bgcolor: "rgba(255,255,255,0.05)", color: "white" }}>
            <AccordionSummary
              expandIcon={<ExpandMore sx={{ color: "white" }} />}
            >
              <Typography variant="body2">Hỏi ý kiến khán giả</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0 }}>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                Xem biểu đồ bình chọn của khán giả.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Box sx={{ mt: 4, textAlign: "center" }}>
            <Button
              fullWidth
              variant="contained"
              onClick={onClose}
              sx={{
                bgcolor: "#ffd700",
                color: "black",
                fontWeight: "bold",
                borderRadius: "10px",
                py: 1.5,
                "&:hover": { bgcolor: "#ffea00" },
              }}
            >
              ĐÃ HIỂU, SẴN SÀNG!
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}
