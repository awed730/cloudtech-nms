import { Box } from "@mui/material";
import Sidebar from "../components/Sidebar";

interface Props {
  children: React.ReactNode;
}

export default function MainLayout({ children }: Props) {
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />

      <Box
        sx={{
          flexGrow: 1,
          p: 3,
          bgcolor: "#f5f7fb",
          minHeight: "100vh",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}