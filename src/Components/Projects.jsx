import React from "react";
import {
    Box,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Typography,
    Chip,
    Button,
    Stack,
} from "@mui/material";
import { GitHub } from "@mui/icons-material";
import { FaExternalLinkAlt } from "react-icons/fa";

const projects = [
    {
        title: "Mini E-Commerce",
        description: "Built a responsive React app using Material-UI and Axios to integrate Fake Store API with product search, category filters, and cart management. Implemented React Router for product details and managed state with React hooks for a smooth user experience.",
        image: "/Mini_E-Commerce.png",
        tech: ["Material-UI", "ReactJS", "JavaScript", "Responsive Design",],
        liveDemo: "https://mini-e-commerce-seven-blond.vercel.app",
        github: "https://github.com/Akash-Arts/Mini_E-Commerce",
    },
    {
        title: "Todo Task List ",
        description: "Built a React-based task manager with add, edit, delete, and completion toggling features, persisting data via localStorage. Designed a clean, responsive UI using Material-UI with reusable components for maintainable code.",
        image: "/Todo_List.png",
        tech: ["ReactJS", "JavaScript", "Responsive Design", "Material-UI"],
        liveDemo: "https://todo-task-plum-kappa.vercel.app",
        github: "https://github.com/Akash-Arts/Todo-Task",
    },
    {
        title: "Mini Instagram",
        description: "A full-stack web application built using MongoDB, Express.js, React.js, and Node.js (MERN). The platform allows users to register, log in, and interact with posts/videos. It features a wallet system where post creators earn coins and rupees whenever their content is viewed. Users can also request payouts, with all transactions securely tracked in the database. The project demonstrates secure authentication, real-time updates, and integration of content engagement with wallet management.",
        image: "/mini_insta.png",
        tech: ["ReactJS", "JavaScript", "Responsive Design", "Material-UI", "NodeJS", "MongoDb"],
        liveDemo: "https://instagram-frontend-two.vercel.app",
        github: "https://github.com/Akash-Arts/Instagram_frontend",
    },
];

const Projects = () => {
    return (
        <Box id="projects" sx={{ py: 8, px: { xs: 2, md: 12 }, backgroundColor: "#0a192f" }}>

            <Typography
                variant="h4"
                align="center"
                sx={{ fontWeight: "bold", color: "#ccd6f6", mb: 5, fontSize: { xs: 30, md: 40 } }}
            >
                Projects
            </Typography>

            <Grid container spacing={4}>
                {projects.map((project, index) => (
                    <Grid size={{ xs: 12, md: 6 }} key={index}>
                        <Card
                            sx={{
                                background: "#132743",
                                borderRadius: "15px",
                                boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
                                height: "100%",
                                transition: "all 0.3s ease",
                                "&:hover": {
                                    transform: "translateY(-5px)",
                                    boxShadow: "0 8px 20px rgba(0, 229, 176, 0.6)"
                                },
                                cursor: "pointer",
                            }}
                        >
                            <CardMedia
                                component="img"
                                height="200"
                                image={project.image}
                                alt={project.title}
                            />
                            <CardContent>
                                <Typography
                                    variant="h6"
                                    sx={{ color: "#fff", fontWeight: "bold", mb: 1 }}
                                >
                                    {project.title}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{ color: "rgba(255,255,255,0.7)", mb: 2 }}
                                >
                                    {project.description}
                                </Typography>

                                {/* Tech Stack */}
                                <Stack direction="row" gap={1.2} flexWrap="wrap" mb={3}>
                                    {project.tech.map((tech, i) => (
                                        <Chip
                                            key={i}
                                            label={tech}
                                            sx={{
                                                border: "1px solid #00e5b0",
                                                color: "#00e5b0",
                                                fontWeight: 500,
                                                borderRadius: "20px",

                                            }}
                                        />
                                    ))}
                                </Stack>

                                {/* Buttons */}
                                <Stack direction="row" spacing={2}>
                                    <Button
                                        size="small"
                                        variant="outlined"
                                        startIcon={<FaExternalLinkAlt />}
                                        href={project.liveDemo}
                                        target="_blank"
                                        sx={{
                                            color: "#00e5b0",
                                            borderColor: "#00e5b0",
                                            "&:hover": {
                                                backgroundColor: "#00e5b0",
                                                color: "#132743",
                                            },
                                        }}
                                    >
                                        Live Demo
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        startIcon={<GitHub />}
                                        href={project.github}
                                        target="_blank"
                                        sx={{
                                            color: "#00e5b0",
                                            borderColor: "#00e5b0",
                                            "&:hover": {
                                                backgroundColor: "#00e5b0",
                                                color: "#132743",
                                            },
                                        }}
                                    >
                                        GitHub
                                    </Button>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default Projects;
