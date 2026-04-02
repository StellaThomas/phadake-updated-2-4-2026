import React from "react";
import {
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
} from "@mui/material";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

const SidebarGroup = ({ open, toggle, icon, title, children }) => {
  return (
    <>
      <ListItemButton
        onClick={toggle}
        sx={{
          color: "#fff",
          "&:hover": { backgroundColor: "#2a2f45" },
        }}
      >
        <ListItemIcon sx={{ color: "#90caf9" }}>{icon}</ListItemIcon>
        <ListItemText primary={title} />
        {open ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>

      <Collapse in={open} timeout="auto" unmountOnExit>
        {children}
      </Collapse>
    </>
  );
};

export default SidebarGroup;