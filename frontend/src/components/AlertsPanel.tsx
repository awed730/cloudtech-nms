import {
  Paper,
  Typography,
  List,
  ListItem,
} from "@mui/material";

const alerts = [
  "AP-01 High CPU",
  "AP-03 Offline",
  "AP-08 Weak Signal",
  "AP-11 High Noise",
];

export default function AlertsPanel() {
  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography
        variant="h6"
        mb={2}
      >
        Alerts Center
      </Typography>

      <List>
        {alerts.map((alert) => (
          <ListItem key={alert}>
            {alert}
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}