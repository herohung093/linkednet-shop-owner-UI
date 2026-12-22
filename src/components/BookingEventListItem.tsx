import React from "react";
import {
  ListItem,
  ListItemButton,
  Paper,
  Typography,
  Avatar,
  Box,
  Chip,
  Tooltip,
  IconButton,
} from "@mui/material";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { getStatusColors } from "../utils/bookingStatus";
import { getEndTimeForFirstGuest, getFirstGuestServiceStaff, getGuestInfoAsString } from "../utils/ReservationUtils";
import {
  Person as PersonIcon,
  Groups as GroupsIcon,
  Phone as PhoneIcon,
  Schedule as ScheduleIcon,
  AttachMoney as MoneyIcon,
} from "@mui/icons-material";

interface BookingEventListItemProps {
  event: {
    event_id: number;
    title: string;
    data: {
      id: number;
      customer: Customer;
      note: string;
      bookingTime: string;
      endTime: string;
      createdTime: string;
      status: string;
      totalEstimatedTime: number;
      totalPrice: number;
      guests: Guest[];
      walkInBooking: boolean;
      communication: {
        FIRST_BOOKING_REMINDER: string;
        FINAL_BOOKING_REMINDER: string;
        BOOKING_ACK: string;
      };
    };
  };
  handleEventClick: (event: any) => void;
  displayDate?: boolean;
}

const BookingEventListItem: React.FC<BookingEventListItemProps> = ({
  event,
  handleEventClick,
  displayDate,
}) => {
  const { t, i18n } = useTranslation();
  const statusColors = getStatusColors(event.data.status);
  const customerName = `${event.data.customer.firstName} ${event.data.customer.lastName}`.trim();

  return (
    <ListItem disablePadding>
    <ListItemButton
      onClick={() => handleEventClick(event)}
      sx={{
        width: "100%",
        p: 0.5,
        "&:hover": {
          backgroundColor: "transparent",
          "& .MuiPaper-root": {
            transform: "translateY(-2px)",
            boxShadow: (theme) => theme.shadows[4],
          },
        },
      }}
    >
        <Paper
          elevation={2}
          sx={{
            width: "100%",
            p: 1.5,
            borderRadius: 1.5,
            transition: "all 0.2s ease-in-out",
            borderLeft: "4px solid",
            borderColor: statusColors.solid,
          }}
        >
          {/* Header Section */}
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Avatar
                sx={{
                  bgcolor: statusColors.solid,
                  width: 28,
                  height: 28,
                }}
              >
                {event.data.guests.length === 1 ? (
                  <PersonIcon sx={{ fontSize: 16 }} />
                ) : (
                  <GroupsIcon sx={{ fontSize: 16 }} />
                )}
              </Avatar>
              
              {/* Walk-in Indicator */}
              {event.data.walkInBooking && (
                <Chip label={t("bookings.walkIn")} color="info" variant="outlined" size="small" />
              )}

              {displayDate && (
                <Typography variant="caption" color="text.secondary">
                  {moment(event.data.bookingTime.split(" ")[0], "DD/MM/YYYY").locale(i18n.language).format(
                    "ddd, DD MMM YYYY"
                  )}
                </Typography>
              )}
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Chip
                label={t(`status.${event.data.status}`, event.data.status)}
                size="small"
                sx={{
                  color: statusColors.softText,
                  backgroundColor: statusColors.softBackground,
                  fontWeight: 500,
                  height: "20px",
                  "& .MuiChip-label": {
                    px: 1,
                    fontSize: "0.75rem",
                  },
                }}
              />
              <Typography variant="caption" color="text.secondary">
                #{event.event_id}
              </Typography>
            </Box>
          </Box>

          {/* Service Details */}
          <Box sx={{ mb: 0.5 }}>
            <Typography variant="body2" fontWeight="medium">
              {getFirstGuestServiceStaff(event.data)}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <ScheduleIcon sx={{ fontSize: 14 }} color="action" />
                <Typography variant="caption" color="text.secondary">
                  {event.data.bookingTime.split(" ")[1]} -{" "}
                  {getEndTimeForFirstGuest(event.data).split(" ")[1]}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <MoneyIcon sx={{ fontSize: 14 }} color="action" />
                <Typography variant="caption" color="text.secondary">
                  ${event.data.totalPrice}
                </Typography>
              </Box>
            </Box>
            {/* Show guest services */}
            <Box sx={{ mt: 0.5 }}>
              {event.data.guests.map((guest, idx) => (
                <Typography
                  key={idx}
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: "block" }}
                >
                  {getGuestInfoAsString(guest)}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Customer Details */}
          <Box sx={{ display: "flex", alignItems: "center", minHeight: 28, pr: 6 }}>
            <Typography variant="caption" color="text.secondary">
              {t("bookings.customer", { name: customerName })}
            </Typography>
          </Box>
        </Paper>
    </ListItemButton>
      {/* A sibling of the card button: a link inside a button can't be reached by screen readers */}
      <Tooltip title={t("bookings.call", { name: customerName })}>
        <IconButton
          href={`tel:${event.data.customer.phone}`}
          aria-label={t("bookings.call", { name: customerName })}
          sx={{ position: "absolute", right: 8, bottom: 8, width: 44, height: 44 }}
        >
          <PhoneIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Tooltip>
    </ListItem>
  );
};

export default BookingEventListItem;