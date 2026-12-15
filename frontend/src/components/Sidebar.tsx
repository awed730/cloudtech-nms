import {
  Dashboard,
  Router,
  Search,
  BarChart,
  Wifi,
  Settings,
  Speed,
  Build,
} from "@mui/icons-material";

import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

const menuItems = [
  { text: "Dashboard", icon: <Dashboard /> },
  { text: "Devices", icon: <Router /> },
  { text: "Discovery", icon: <Search /> },
  { text: "Statistics", icon: <BarChart /> },
  { text: "OpenWrt", icon: <Wifi /> },
  { text: "Ubiquiti", icon: <Wifi /> },
  { text: "Speed Test", icon: <Speed /> },
  { text: "Tools", icon: <Build /> },
  { text: "Settings", icon: <Settings /> },
];

export default function Sidebar() {
  return (
    <Box
      sx={{
        width: 260,
        height: "100vh",
        bgcolor: "#111827",
        color: "white",
      }}
    >
      <Typography
        variant="h5"
        sx={{
          p: 3,
          fontWeight: "bold",
          color: "#22c55e",
        }}
      >
        CloudTech NMS
      </Typography>

      <List>
        {menuItems.map((item) => (
          <ListItemButton key={item.text}>
            <ListItemIcon sx={{ color: "#9ca3af" }}>
              {item.icon}
            </ListItemIcon>

            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}