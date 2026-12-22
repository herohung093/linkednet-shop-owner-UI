import React, { useState } from "react";
import { axiosInstance } from "../utils/axios";
import { Cross2Icon } from "@radix-ui/react-icons";
import { useTranslation } from "react-i18next";
import * as Dialog from "@radix-ui/react-dialog";
import { useNavigate } from "react-router";
import { CircularProgress } from "@mui/material";

const ForgotPasswordDialog: React.FC = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleNextClick = async () => {
    if (!validateEmail(email)) {
      setError("forgot.invalidEmail");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await axiosInstance.get("/auth/user/resetPassword", {
        params: { email }
      });
      navigate("/reset-password-verification", { replace: true });
    } catch (error) {
      setError("forgot.failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" className="min-h-[44px] text-blue-600 hover:text-blue-800 transition-colors">
          {t("forgot.trigger")}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" />
        <Dialog.Content className="fixed top-[50%] left-[50%] max-h-[85vh] w-[90vw] max-w-[450px] translate-x-[-50%] translate-y-[-50%] rounded-[12px] bg-white p-6 shadow-xl focus:outline-none">
          <div className="mb-6">
            <Dialog.Title className="text-2xl font-bold text-gray-800 mb-2">
              {t("forgot.title")}
            </Dialog.Title>
            <Dialog.Description className="text-gray-600">
              {t("forgot.description")}
            </Dialog.Description>
          </div>

          <div className="space-y-4">
            <div>
              <label 
                htmlFor="forgot-email" 
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                {t("forgot.email")}
              </label>
              <input
                type="email"
                id="forgot-email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors
                  ${error ? 'border-red-500' : 'border-gray-300'}`}
                placeholder={t("forgot.placeholder")}
              />
              {error && (
                <p className="mt-1 text-sm text-red-600">
                  {t(error)}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-3">
              <Dialog.Close asChild>
                <button className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors">
                  {t("common.cancel")}
                </button>
              </Dialog.Close>
              <button
                onClick={handleNextClick}
                disabled={loading || !email.trim()}
                className="flex items-center justify-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed min-w-[100px]"
              >
                {loading ? (
                  <CircularProgress size={20} style={{ color: 'white' }} />
                ) : (
                  t("forgot.next")
                )}
              </button>
            </div>
          </div>

          <Dialog.Close asChild>
            <button
              className="absolute top-4 right-4 p-1 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
              aria-label={t("common.close")}
            >
              <Cross2Icon />
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ForgotPasswordDialog;