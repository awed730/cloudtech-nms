import { Grid, Paper, Typography } from "@mui/material";

import StatsCard from "../../components/StatsCard";
import TrafficChart from "../../components/TrafficChart";
import TopDevices from "../../components/TopDevices";
import AlertsPanel from "../../components/AlertsPanel";

export default function Dashboard() {
  return (
    <>
      <Typography
        variant="h3"
        fontWeight="bold"
        mb={4}
      >
        CloudTech NMS
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatsCard
            title="Online Devices"
            value="156"
            color="#22c55e"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <StatsCard
            title="Offline Devices"
            value="8"
            color="#ef4444"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <StatsCard
            title="Clients"
            value="984"
            color="#3b82f6"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <StatsCard
            title="Traffic"
            value="4.2 TB"
            color="#f59e0b"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
            }}
          >
            <Typography
              variant="h6"
              mb={2}
            >
              Live Traffic
            </Typography>

            <TrafficChart />
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TopDevices />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <AlertsPanel />
        </Grid>
      </Grid>
    </>
  );
}