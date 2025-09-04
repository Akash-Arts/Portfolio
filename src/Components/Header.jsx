import React, { useState, useEffect } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import CloseIcon from "@mui/icons-material/Close";

const pages = ["About", "Skills", "Projects", "Contact"];

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("About");

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    // Smooth scroll
    const handleScroll = (id) => {
        const element = document.getElementById(id.toLowerCase());
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
        setMobileOpen(false); // close drawer after click
    };

    // Track active section with IntersectionObserver
    useEffect(() => {
        const options = { root: null, rootMargin: "0px", threshold: 0.6 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    const capitalized =
                        sectionId.charAt(0).toUpperCase() + sectionId.slice(1);
                    if (pages.includes(capitalized)) {
                        setActiveSection(capitalized);
                    }
                }
            });
        }, options);

        pages.forEach((page) => {
            const section = document.getElementById(page.toLowerCase());
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    // Drawer content
    const drawer = (
        <Box
            sx={{
                textAlign: "center",
                zIndex: 2,
                px: 2,
                py: 3,
                background: "#0c1c35",
                height: "100%",
                color: "#ccd6f6",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* Header with title + close button */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 2,
                }}
            >
                <Typography
                    variant="h6"
                    sx={{ color: "#00e5b0", fontWeight: "bold" }}

                >
                    Portfolio
                </Typography>
                <IconButton
                    onClick={handleDrawerToggle}
                    sx={{
                        color: "#ccd6f6",
                        "&:hover": {
                            color: "#00e5b0",
                            backgroundColor: "rgba(255,255,255,0.1)",
                        },
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </Box>

            <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", mb: 2 }} />

            {/* Menu Items */}
            <List>
                {pages.map((page) => (
                    <ListItem key={page} disablePadding sx={{ my: 1 }}>
                        <Button
                            sx={{
                                width: "100%",
                                justifyContent: "center",
                                borderRadius: 2,
                                fontSize: "1rem",
                                fontWeight: activeSection === page ? "bold" : "normal",
                                color: activeSection === page ? "#00e5b0" : "#ccd6f6",
                                backgroundColor:
                                    activeSection === page ? "rgba(0,229,176,0.1)" : "transparent",
                                "&:hover": {
                                    color: "#00e5b0",
                                    backgroundColor: "rgba(0,229,176,0.15)",
                                },
                            }}
                            onClick={() => handleScroll(page)}
                        >
                            <ListItemText primary={page} sx={{ textAlign: "center" }} />
                        </Button>
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <Box position="sticky" sx={{top: 0, flexGrow: 1, zIndex:1 }}>
            <AppBar position="sticky" sx={{ background: "#1E2A38", }}>
                <Toolbar>
                    {/* Logo */}
                    <Typography
                        variant="h6"
                        component="div"
                        sx={{
                            flexGrow: 1,
                            fontWeight: "bold",
                            color: "#ccd6f6",
                            fontSize: 28,
                        }}
                    >
                        Portfolio
                    </Typography>

                    {/* Desktop Menu */}
                    <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
                        {pages.map((page) => (
                            <Button
                                key={page}
                                onClick={() => handleScroll(page)}
                                sx={{
                                    borderBottom:
                                        activeSection === page ? "2px solid #90caf9" : "none",
                                    color: activeSection === page ? "#90caf9" : "#ccd6f6",
                                    fontWeight: activeSection === page ? "bold" : "normal",
                                }}
                            >
                                {page}
                            </Button>
                        ))}
                    </Box>

                    {/* Mobile Menu */}
                    <Box sx={{ display: { xs: "block", md: "none" } }}>
                        <IconButton color="inherit" edge="end" onClick={handleDrawerToggle}>
                            <MenuIcon />
                        </IconButton>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                sx={{ display: { xs: "block", md: "none" } }}
            >
                {drawer}
            </Drawer>
        </Box>
    );
}
