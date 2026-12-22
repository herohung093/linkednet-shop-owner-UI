import React, { useEffect, useState } from "react";
// Direct imports for better tree-shaking
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { BarChart } from "@mui/x-charts/BarChart";
import { axiosWithToken } from "../utils/axios";
import { useTranslation } from "react-i18next";
import { PRIMARY } from "../theme";
import LoadError from "./LoadError";
import { CalendarDays } from "lucide-react";

const BookingChart: React.FC = () => {
  const { t } = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await axiosWithToken("/dashboard/bookingCountsLast16Months");
        const formattedData = response.data.map(
          (item: { monthLabel: string; reservationCount: number }) => ({
            name: item.monthLabel,
            bookings: item.reservationCount,
          })
        );
        setData(formattedData);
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
      <Paper 
        elevation={3} 
        sx={{ 
          padding: "24px",
          height: "100%",
          borderRadius: "16px",
          background: "linear-gradient(to right bottom, #ffffff, #f8f9fa)",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)"
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", marginBottom: 3 }}>
          <CalendarDays size={24} className="text-blue-600 mr-2" />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: "#1e3a8a",
              textTransform: "uppercase",
              letterSpacing: "0.5px"
            }}
          >
            {t("dashboard.bookingSummary")}
          </Typography>
        </Box>

        <Box 
          sx={{ 
            width: "100%", 
            height: 400,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          {loading ? (
            <Box sx={{ 
              display: "flex", 
              flexDirection: "column", 
              alignItems: "center",
              gap: 2 
            }}>
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <Typography variant="body2" color="textSecondary">
                {t("dashboard.loading")}
              </Typography>
            </Box>
          ) : error ? (
            <LoadError message={t("dashboard.loadError")} onRetry={() => setAttempt(attempt + 1)} />
          ) : data.length > 0 ? (
            <BarChart
              xAxis={[{
                dataKey: "name",
                scaleType: "band",
                tickLabelStyle: {
                  angle: 45,
                  textAnchor: 'start',
                  fontSize: 12
                }
              }]}
              series={[{
                dataKey: "bookings",
                label: t("dashboard.bookings"),
                color: PRIMARY,
                highlightScope: {
                  highlighted: 'item',
                  faded: 'global'
                },
              }]}
              margin={{ bottom: 60 }}
              height={400}
              dataset={data}
              sx={{
                "& .MuiChartsAxis-line": {
                  stroke: "#9e9e9e"
                },
                "& .MuiChartsAxis-tick": {
                  stroke: "#9e9e9e"
                },
                "& .MuiChartsAxis-tickLabel": {
                  fill: "#616161"
                },
                "& .MuiChartsAxis-label": {
                  fill: "#424242",
                  fontWeight: 500
                }
              }}
            />
          ) : (
            <Typography variant="body1" color="textSecondary">
              {t("dashboard.noData")}
            </Typography>
          )}
        </Box>
      </Paper>
    </Box>
  );
};

export default BookingChart;