// Direct imports for better tree-shaking
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import { LineChart } from "@mui/x-charts/LineChart";
import { axiosWithToken } from "../utils/axios";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import LoadError from "./LoadError";
import { DollarSign } from "lucide-react";

const RevenueChart: React.FC = () => {
  const [data, setData] = useState([]);
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const currentYear = new Date().getFullYear();
  const previousYear = currentYear - 1;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await axiosWithToken.get(
          "/dashboard/mostRecentYearsMonthlyRevenue"
        );
        const [previousYearData, currentYearData] = response.data;

        const transformedData = previousYearData.map(
          (
            prevMonth: { monthName: string; totalRevenue: number },
            index: number
          ) => ({
            monthName: prevMonth.monthName.trim(),
            [`revenue_${new Date().getFullYear() - 1}`]: prevMonth.totalRevenue,
            [`revenue_${new Date().getFullYear()}`]:
              currentYearData[index].totalRevenue,
          })
        );

        setData(transformedData);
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
      <Box sx={{ display: "flex", alignItems: "center", marginBottom: 3 }}>
          <DollarSign size={24} className="text-green-600 mr-2" />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: "#1e3a8a",
              textTransform: "uppercase",
              letterSpacing: "0.5px"
            }}
          >
            {t("dashboard.revenue")}
          </Typography>
        </Box>
        {loading || error ? (
          <Box sx={{ height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {loading ? (
              <CircularProgress aria-label={t("dashboard.loading")} />
            ) : (
              <LoadError message={t("dashboard.loadError")} onRetry={() => setAttempt(attempt + 1)} />
            )}
          </Box>
        ) : (
        <LineChart
          xAxis={[
            {
              dataKey: "monthName",
              label: t("common.month"),
              scaleType: "band",
            },
          ]}
          series={[
            {
              dataKey: `revenue_${previousYear}`,
              label: `${previousYear}`,
            },
            {
              dataKey: `revenue_${currentYear}`,
              label: `${currentYear}`,
            },
          ]}
          height={300}
          dataset={data}
        />
        )}
      </Paper>
    </Box>
  );
};

export default RevenueChart;
