// Direct imports for better tree-shaking
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import { PieChart } from "@mui/x-charts/PieChart";
import { useEffect, useState } from "react";
import { axiosWithToken } from "../utils/axios";
import { useTranslation } from "react-i18next";
import LoadError from "./LoadError";
import { Flame, Users } from "lucide-react";

const StaffChart: React.FC = () => {
  const [staffData, setStaffData] = useState([]);
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await axiosWithToken.get(
          "/dashboard/totalServeByStaff30Days"
        );
        const formattedData = response.data;
        setStaffData(formattedData);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [attempt]);

  return (
    <Box>
      <Paper elevation={3} sx={{ padding: "16px", height: "100%" }}>
      <Box sx={{ 
          display: "flex", 
          alignItems: "center", 
          marginBottom: 3,
          flexWrap: "wrap"
        }}>
          <Users size={24} className="text-purple-600 mr-2" />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: "#1e3a8a",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              fontSize: { xs: '0.9rem', sm: '1rem' }
            }}
          >
            {t("dashboard.staffPerformance")}
            <Box 
              component="span" 
              sx={{ 
                display: "inline-flex",
                alignItems: "center",
                ml: 1,
                color: "#b91c1c"
              }}
            >
              <Flame size={20} className="ml-1" />
              {t("dashboard.last30Days")}
            </Box>
          </Typography>
        </Box>
        <Box
          flexGrow={1}
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: loading || error ? "center" : "top",
            minHeight: 400,
          }}
        >
          {loading ? (
            <CircularProgress aria-label={t("dashboard.loading")} />
          ) : error ? (
            <LoadError message={t("dashboard.loadError")} onRetry={() => setAttempt(attempt + 1)} />
          ) : (
          <PieChart
            margin={{ bottom: 35, left: 15, right: 5 }}
            series={[
              {
                data: staffData.map(
                  (
                    staff: { nickName: string; totalServe: number },
                    index
                  ) => ({
                    id: index,
                    value: staff.totalServe,
                    label: staff.nickName,
                  })
                ),
              },
            ]}
            height={400}
            slotProps={{
              legend: {
                direction: "row",
                position: { vertical: "bottom", horizontal: "middle" },
                padding: 0,
              },
            }}
          />
          )}
        </Box>
      </Paper>
    </Box>
  );
};

export default StaffChart;
