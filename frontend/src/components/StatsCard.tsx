import { Card, CardContent, Typography } from "@mui/material";

interface Props {
  title: string;
  value: string | number;
  color: string;
}

export default function StatsCard({
  title,
  value,
  color,
}: Props) {
  return (
    <Card
      sx={{
        borderRadius: 4,
        boxShadow: 4,
        borderLeft: `6px solid ${color}`,
      }}
    >
      <CardContent>
        <Typography
          color="text.secondary"
          gutterBottom
        >
          {title}
        </Typography>

        <Typography
          variant="h4"
          fontWeight="bold"
        >
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}