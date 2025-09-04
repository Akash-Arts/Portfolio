import React from "react";
import { Box, Typography, Stack, IconButton, Divider } from "@mui/material";
import { LinkedIn, GitHub, Email } from "@mui/icons-material";

export default function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                bgcolor: "#0a1a2f",
                color: "#ccd6f6",
                textAlign: "center",
                py: 4,
                px: 2,
            }}
        >
            {/* Name */}
            <Typography variant="h6" gutterBottom>
                Akash Developer
            </Typography>

            {/* Social Icons */}
            <Stack direction="row" spacing={3} justifyContent="center" mb={2}>
                <IconButton
                    component="a"
                    href="https://www.linkedin.com/in/akash-d-45663b336"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: "#ccd6f6", "&:hover": { color: "#00e6e6" } }}
                >
                    <LinkedIn />
                </IconButton>
                <IconButton
                    component="a"
                    href="https://github.com/Akash-Arts"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: "#ccd6f6", "&:hover": { color: "#00e6e6" } }}
                >
                    <GitHub />
                </IconButton>
                <IconButton
                    component="a"
                    href="mailto:akashtamil084@gmail.com"
                    sx={{ color: "#ccd6f6", "&:hover": { color: "#00e6e6" } }}
                >
                    <Email />
                </IconButton>
            </Stack>

            {/* Divider */}
            <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)", mb: 2 }} />

            {/* Copyright */}
            <Typography variant="body2" sx={{ mb: 1 }}>
                © {new Date().getFullYear()} Built with{" "}
                <span style={{ color: "red" }}>❤</span> by Akash Developer
            </Typography>

            {/* Extra Note */}
            <Typography variant="caption" sx={{ color: "gray" }}>
                Designed with Material-UI and powered by React
            </Typography>
        </Box>
    );
}
