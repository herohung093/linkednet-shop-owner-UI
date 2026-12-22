// ActionResultDialog.tsx
import React from "react";
// Direct imports for better tree-shaking
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { useTranslation } from "react-i18next";

interface ActionResultDialogProps {
  open: boolean;
  onClose: () => void;
  message: string;
  type: "success" | "failure";
}

const ActionResultDialog: React.FC<ActionResultDialogProps> = ({
  open,
  onClose,
  message,
  type,
}) => {
  const { t } = useTranslation();
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="action-result-dialog-title"
      aria-describedby="action-result-dialog-description"
    >
      <DialogTitle id="action-result-dialog-title">
        <Box display="flex" alignItems="center">
          {type === "success" ? (
            <>
              <InfoOutlinedIcon sx={{ marginRight: 1 }} />
              {t("result.success")}
            </>
          ) : (
            <>
              <ErrorOutlineIcon
                sx={{
                  marginRight: 1,
                  color: type === "failure" ? "error.main" : "inherit",
                }}
              />
              <Box component="span" sx={{ color: "error.main" }}>
                {t("result.failure")}
              </Box>
            </>
          )}
        </Box>
      </DialogTitle>
      <DialogContent>
        <DialogContentText
          id="action-result-dialog-description"
          sx={{ color: type === "failure" ? "error.main" : "inherit" }}
        >
          {message}
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ justifyContent: "center" }}>
        <Button
          onClick={onClose}
          variant="contained"
          color={type === "failure" ? "error" : "primary"}
          sx={{ width: "200px" }}
        >
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ActionResultDialog;
