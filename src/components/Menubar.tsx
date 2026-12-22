import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import moment from "moment";
import {
  AppBar,
  Box,
  Button,
  Collapse,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Slide,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useScrollTrigger,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import HomeIcon from "@mui/icons-material/Home";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import { axiosWithToken } from "../utils/axios";
import AccountMenuItem from "./AccountMenuItem";
import NotificationIcon from "./NotificationIcon";

interface NavItem {
  id: string;
  label: string;
  path?: string;
  children?: { label: string; path: string }[];
}

interface BillingEstimate {
  reservationCount: number;
  estimatedCost: number;
  month: string;
  year: number;
  partialMonth: boolean;
  billingStartDate: string;
  billingEndDate: string;
}

const HideOnScroll = ({
  enabled,
  children,
}: {
  enabled: boolean;
  children: React.ReactElement;
}) => {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!enabled || !trigger}>
      {children}
    </Slide>
  );
};

const BillingInfo = ({ estimate }: { estimate: BillingEstimate }) => {
  const { t } = useTranslation();
  const formatDate = (date: string) => moment(date).format("DD/MM/YYYY");

  return (
    <Box sx={{ display: "flex", alignItems: "center", minWidth: 0 }}>
      <Typography variant="body2" color="text.secondary">
        {t("nav.estimatedCosts", { cost: estimate.estimatedCost.toFixed(2) })}
      </Typography>
      <Tooltip
        enterTouchDelay={0}
        title={
          <>
            <p>{t("nav.reservationCount", { count: estimate.reservationCount })}</p>
            <p>
              {t("nav.billingPeriod", {
                start: formatDate(estimate.billingStartDate),
                end: formatDate(estimate.billingEndDate),
              })}
            </p>
            <p style={{ fontStyle: "italic" }}>{t("nav.costNote")}</p>
          </>
        }
      >
        <IconButton size="small" aria-label={t("nav.costDetails")}>
          <InfoOutlined sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
    </Box>
  );
};

const MenubarDemo = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const theme = useTheme();
  // The full menu needs about 1100px, so tablets get the drawer too
  const isCompact = useMediaQuery(theme.breakpoints.down("lg"));

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [billingEstimate, setBillingEstimate] =
    useState<BillingEstimate | null>(null);

  const hasStore = Boolean(localStorage.getItem("storeUuid"));

  const navItems: NavItem[] = [
    { id: "home", label: t("nav.home"), path: "/dashboard" },
    {
      id: "stores",
      label: t("nav.stores"),
      children: [
        ...(hasStore
          ? []
          : [{ label: t("nav.createStore"), path: "/create-store" }]),
        { label: t("nav.storeSettings"), path: "/store-settings" },
        { label: t("nav.closedDates"), path: "/manage-store-closed-dates" },
        { label: t("nav.photos"), path: "/manage-photos" },
      ],
    },
    {
      id: "staff",
      label: t("nav.staff"),
      children: [
        { label: t("nav.staffList"), path: "/staff" },
        { label: t("nav.daysOff"), path: "/staff-unavailability" },
        { label: t("nav.extraShifts"), path: "/staff-extra-working-days" },
      ],
    },
    { id: "services", label: t("nav.services"), path: "/services" },
    { id: "bookings", label: t("nav.bookings"), path: "/manage-bookings" },
    { id: "customers", label: t("nav.customers"), path: "/manage-customers" },
    {
      id: "promotions",
      label: t("nav.promotions"),
      children: [
        { label: t("nav.createPromotion"), path: "/create-promotion" },
        { label: t("nav.promotionList"), path: "/manage-promotions" },
      ],
    },
  ];

  // Pages that are opened from another page belong to that page's menu item
  const activePath = pathname.startsWith("/customer-bookings-history")
    ? "/manage-customers"
    : pathname === "/edit-booking"
    ? "/manage-bookings"
    : pathname;
  const isActive = (item: NavItem) =>
    item.path === activePath ||
    Boolean(item.children?.some((child) => child.path === activePath));

  useEffect(() => {
    const fetchEstimatedCost = async () => {
      try {
        const response = await axiosWithToken.get<BillingEstimate>(
          "/billing/estimate"
        );
        setBillingEstimate(response.data);
      } catch (error) {
        console.error("Error fetching estimated cost:", error);
      }
    };

    fetchEstimatedCost();
  }, []);

  const openDrawer = () => {
    // Show where the user is when the drawer opens
    setExpandedItem(
      navItems.find((item) => item.children && isActive(item))?.id ?? null
    );
    setIsDrawerOpen(true);
  };

  const closeMenu = () => {
    setAnchorEl(null);
    setOpenMenu(null);
  };

  const goTo = (path: string) => {
    closeMenu();
    setIsDrawerOpen(false);
    navigate(path);
  };

  const renderDrawerItem = (item: NavItem) => {
    const active = isActive(item);
    const expanded = expandedItem === item.id;
    return (
      <li key={item.id}>
        <ListItemButton
          selected={active}
          aria-current={active && item.path ? "page" : undefined}
          aria-expanded={item.children ? expanded : undefined}
          onClick={() =>
            item.path
              ? goTo(item.path)
              : setExpandedItem(expanded ? null : item.id)
          }
        >
          <ListItemText
            primary={item.label}
            primaryTypographyProps={{ fontWeight: active ? 600 : 400 }}
          />
          {item.children && (expanded ? <ExpandLess /> : <ExpandMore />)}
        </ListItemButton>
        {item.children && (
          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <List disablePadding>
              {item.children.map((child) => (
                <ListItem key={child.path} disablePadding>
                  <ListItemButton
                    sx={{ pl: 4 }}
                    selected={child.path === activePath}
                    aria-current={child.path === activePath ? "page" : undefined}
                    onClick={() => goTo(child.path)}
                  >
                    <ListItemText primary={child.label} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Collapse>
        )}
      </li>
    );
  };

  const renderBarItem = (item: NavItem) => {
    const active = isActive(item);
    const menuId = `${item.id}-menu`;
    const buttonId = `${item.id}-button`;
    return (
      <Box key={item.id}>
        <Button
          id={buttonId}
          aria-label={item.id === "home" ? item.label : undefined}
          aria-current={active ? (item.path ? "page" : "true") : undefined}
          aria-haspopup={item.children ? "menu" : undefined}
          aria-expanded={item.children ? openMenu === item.id : undefined}
          aria-controls={openMenu === item.id ? menuId : undefined}
          endIcon={item.children ? <ExpandMore /> : undefined}
          onClick={(event) => {
            if (item.path) {
              goTo(item.path);
            } else {
              setAnchorEl(event.currentTarget);
              setOpenMenu(item.id);
            }
          }}
          sx={{
            minWidth: 44,
            minHeight: 44,
            px: 1.25,
            whiteSpace: "nowrap",
            fontWeight: 600,
            color: active ? "primary.dark" : "text.primary",
            backgroundColor: active
              ? alpha(theme.palette.primary.main, 0.1)
              : "transparent",
          }}
        >
          {item.id === "home" ? <HomeIcon /> : item.label}
        </Button>
        {item.children && (
          <Menu
            id={menuId}
            anchorEl={anchorEl}
            open={openMenu === item.id}
            onClose={closeMenu}
            MenuListProps={{ "aria-labelledby": buttonId }}
          >
            {item.children.map((child) => (
              <MenuItem
                key={child.path}
                selected={child.path === activePath}
                aria-current={child.path === activePath ? "page" : undefined}
                onClick={() => goTo(child.path)}
              >
                {child.label}
              </MenuItem>
            ))}
          </Menu>
        )}
      </Box>
    );
  };

  return (
    <div>
      <HideOnScroll enabled={isCompact}>
        <AppBar
          position="fixed"
          sx={{ backgroundColor: "background.paper", color: "text.primary" }}
        >
          <Toolbar
            variant={isCompact ? "dense" : "regular"}
            sx={{ justifyContent: "space-between", gap: 1 }}
          >
            {isCompact ? (
              <IconButton
                edge="start"
                color="inherit"
                aria-label={t("nav.menu")}
                aria-expanded={isDrawerOpen}
                onClick={openDrawer}
              >
                <MenuIcon />
              </IconButton>
            ) : (
              <Box
                component="nav"
                aria-label={t("nav.main")}
                sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
              >
                {navItems.map(renderBarItem)}
              </Box>
            )}
            <Box
              sx={{ display: "flex", gap: 0.5, alignItems: "center", minWidth: 0 }}
            >
              {billingEstimate && <BillingInfo estimate={billingEstimate} />}
              <NotificationIcon />
              <AccountMenuItem />
            </Box>
          </Toolbar>
        </AppBar>
      </HideOnScroll>

      <Drawer
        anchor="left"
        open={isCompact && isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      >
        <Box component="nav" aria-label={t("nav.main")} sx={{ width: 264 }}>
          <List>{navItems.map(renderDrawerItem)}</List>
        </Box>
      </Drawer>

      <Box sx={{ height: "64px" }} />
    </div>
  );
};

export default MenubarDemo;
