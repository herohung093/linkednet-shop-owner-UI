import React from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import { useTranslation } from "react-i18next";

interface LoadErrorProps {
  message: string;
  onRetry: () => void;
}

const LoadError: React.FC<LoadErrorProps> = ({ message, onRetry }) => {
  const { t } = useTranslation();
  return (
    <Alert
      severity="error"
      sx={{ width: "100%", alignItems: "center" }}
      action={
        <Button
          color="inherit"
          size="small"
          onClick={onRetry}
          sx={{ whiteSpace: "nowrap" }}
        >
          {t("common.retry")}
        </Button>
      }
    >
      {message}
    </Alert>
  );
};

export default LoadError;
