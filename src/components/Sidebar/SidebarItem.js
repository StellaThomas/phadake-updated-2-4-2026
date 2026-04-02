import React from "react";
import { ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

const SidebarItem = ({ to, icon, text, pl = 4 }) => {
  return (
    <ListItemButton
      component={Link}
      to={to}
      sx={{
        pl: pl,
        color: "#e0e0e0",
        "&:hover": {
          backgroundColor: "#2a2f45",
        },
      }}
    >
      <ListItemIcon sx={{ color: "#90caf9" }}>{icon}</ListItemIcon>
      <ListItemText primary={text} />
    </ListItemButton>
  );
};

export default SidebarItem;