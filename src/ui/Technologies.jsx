import React from "react";
import {
    Box,
    Container,
    Typography,
    Stack,
    Chip,
    useTheme,
} from "@mui/material";
import { motion } from "framer-motion";

const techs = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Bootstrap",
    "Material-UI",
    "Git",
    "Responsive Design",
    "NPM",
    "Figma",
    "Theme Development",
    "Contact Forms",
    "API Integration",
];

const projects = [
    "E-commerce Sites",
    "Landing Pages",
    "Portfolio Sites",
    "Business Applications",
    "Contact Form Systems",
    "Responsive Web Apps",
    "Single Page Applications",
];

export default function Technologies() {
    const theme = useTheme();

    return (
        <Box
            id="technologies"
            sx={{
                background: "#112240",
                color: "#ccd6f6",
                pb: { xs: 6, md: 8 },
            }}
        >
            <Container maxWidth="lg">
                {/* Technologies & Tools */}
                <Typography
                    variant="h4"
                    align="center"
                    sx={{ fontWeight: "bold", mb: 4, fontSize: { xs: 22, md: 30 } }}
                >
                    Technologies & Tools
                </Typography>

                <Stack
                    direction="row"
                    flexWrap="wrap"
                    justifyContent="center"
                    gap={1.5}
                    sx={{ mb: 8 }}
                >
                    {techs.map((item, i) => (
                        <motion.div
                            key={item}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ scale: 1.1 }}   // 🔹 zoom effect on hover
                            transition={{ duration: 0.4, delay: i * 0.05 }}
                            viewport={{ once: true }}
                        >
                            <Chip
                                label={item}
                                sx={{
                                    fontSize: { xs: 12, md: 14 },
                                    border: "1px solid grey",
                                    color: "#60f5d3",
                                    fontWeight: 500,
                                    borderRadius: "20px",
                                    px: 1,
                                    transition: "all 0.3s ease-in-out", // smooth transition for background
                                    "&:hover": {
                                        background: "#224e5f",
                                    },
                                }}
                            />
                        </motion.div>

                    ))}
                </Stack>

                {/* Project Types */}
                <Typography
                    variant="h4"
                    align="center"
                    sx={{ fontWeight: "bold", mb: 4, fontSize: { xs: 22, md: 30 } }}
                >
                    Project Types at webdads2u
                </Typography>

                <Stack
                    direction="row"
                    flexWrap="wrap"
                    justifyContent="center"
                    gap={1.5}
                >
                    {projects.map((item, i) => (
                        <motion.div
                            key={item}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ scale: 1.1 }}   // 🔹 zoom effect
                            transition={{ duration: 0.4, delay: i * 0.05 }}
                            viewport={{ once: true }}
                        >
                            <Chip
                                label={item}
                                sx={{
                                    fontSize: { xs: 12, md: 14 },
                                    backgroundColor: 'black',
                                    border: "1px solid grey",
                                    color: "#b66ed3",
                                    fontWeight: 500,
                                    borderRadius: "20px",
                                    px: 1,
                                    transition: "all 0.3s ease-in-out", // smooth hover transition
                                    "&:hover": {
                                        border: "1px solid #60f5d3",
                                    },
                                }}
                            />
                        </motion.div>

                    ))}
                </Stack>
            </Container>
        </Box>
    );
}
