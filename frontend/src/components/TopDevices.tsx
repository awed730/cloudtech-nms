import {
  Paper,
  Typography,
  List,
  ListItem,
} from "@mui/material";

const devices = [
  {
    ip: "172.30.1.33",
    total: "466 GB",
  },
  {
    ip: "172.30.1.13",
    total: "420 GB",
  },
  {
    ip: "172.30.1.84",
    total: "346 GB",
  },
];

export default function TopDevices() {
  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography
        variant="h6"
        mb={2}
      >
        Top Traffic Devices
      </Typography>

      <List>
        {devices.map((device) => (
          <ListItem
            key={device.ip}
            sx={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <strong>{device.ip}</strong>

            <span>{device.total}</span>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}