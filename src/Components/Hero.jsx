import React from "react";
import {
    Box,
    Typography,
    Button,
    Stack,
    IconButton,
    Container,
} from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import EmailIcon from "@mui/icons-material/Email";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { motion } from "framer-motion";

const text = "Akash_Developer".split("");

export default function Hero({ onScrollToAbout }) {
    return (
        <Box
            id="hero"
            sx={{
                minHeight: "90vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#0c1c35",
                color: "#ccd6f6",
                position: "relative", // so arrow can be placed at bottom
            }}
        >
            <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 4, md: 6 } }}>
                <Stack
                    direction={{ xs: "column-reverse", md: "row" }}
                    spacing={{ xs: 6, md: 4 }}
                    alignItems="center"
                    justifyContent="space-between"
                    textAlign={{ xs: "center", md: "left" }}
                >
                    {/* LEFT CONTENT */}
                    <Box flex={1} >
                        <Typography
                            variant="h6"
                            sx={{ color: "#00e5b0", fontWeight: "bold", mb: 2, }}
                        >
                            Hi, my name is
                        </Typography>

                        <Typography
                            variant="h3"
                            sx={{
                                fontSize: { xs: 30, md: 35 },
                                fontWeight: "bold",
                                mb: 2,
                                display: "flex",
                                gap: "2px",
                                background: "linear-gradient(90deg, #00e5b0, #ffffff, #00e5b0)",
                                backgroundSize: "200% 200%",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                animation: "shimmer 3s linear infinite",
                                "@keyframes shimmer": {
                                    "0%": { backgroundPosition: "200% center" },
                                    "100%": { backgroundPosition: "-200% center" },
                                },
                            }}
                        >
                            {text.map((char, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: i * 0.1, // typing delay
                                        duration: 0.4,
                                        type: "spring",
                                    }}
                                    style={{
                                        display: "inline-block",
                                    }}
                                >
                                    <motion.span
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{
                                            repeat: Infinity,
                                            duration: 2,
                                            delay: i * 0.05,
                                        }}
                                    >
                                        {char}
                                    </motion.span>
                                </motion.span>
                            ))}
                        </Typography>
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: "bold",
                                color: "#90a4ae",
                                mb: 2,
                                fontSize:{xs:25,md:30}
                            }}
                        >
                            I build things for the web.
                        </Typography>

                        <Typography
                            variant="body1"
                            sx={{ color: "#b0bec5", maxWidth: "600px", mb: 2 }}
                        >
                            I am a front-end developer skilled in HTML, CSS, JavaScript, and React.js. I have basic knowledge of Node.js, MongoDB, and RESTful APIs. I am passionate about building responsive user interfaces, improving my back-end skills, and continuously learning new technologies.
                        </Typography>

                        <Button
                            onClick={onScrollToAbout}
                            variant="outlined"
                            sx={{
                                borderColor: "#00e5b0",
                                color: "#00e5b0",
                                textTransform: "none",
                                px: 3,
                                py: 1,
                                borderRadius: "8px",
                                "&:hover": { background: "#00e5b0", color: "#0b1e34" },
                            }}
                        >
                            Get to know me
                        </Button>

                        {/* Social Icons */}
                        <Stack direction="row" spacing={2} mt={4}>
                            <IconButton
                                component="a"
                                href="https://www.linkedin.com/in/akash-d-45663b336"
                                target="_blank"
                                sx={{
                                    color: "#ccd6f6",
                                    "&:hover": {
                                        color: "darkgreen",       // text/icon color on hover
                                        backgroundColor: "lightgrey", // background on hover
                                    },
                                }}
                            >
                                <LinkedInIcon />
                            </IconButton>
                            <IconButton
                                component="a"
                                href="https://github.com/Akash-Arts"
                                target="_blank"
                                sx={{
                                    color: "#ccd6f6", "&:hover": {
                                        color: "darkgreen",       // text/icon color on hover
                                        backgroundColor: "lightgrey", // background on hover
                                    },
                                }}
                            >
                                <GitHubIcon />
                            </IconButton>
                            <IconButton
                                component="a"
                                href="mailto:akashtamil084@email.com"
                                sx={{
                                    color: "#ccd6f6", "&:hover": {
                                        color: "darkgreen",       // text/icon color on hover
                                        backgroundColor: "lightgrey", // background on hover
                                    },
                                }}
                            >
                                <EmailIcon />
                            </IconButton>
                        </Stack>
                    </Box>

                    {/* RIGHT IMAGE */}
                    <Box
                        flex={1}
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                        }}
                    >
                        <Box
                            component="img"
                            src="/newak.jpg" // replace with your image path
                            alt="Profile"
                            sx={{
                                width: { xs: 200, md: 400 },
                                height: { xs: 200, md: 400 },
                                borderRadius: "50%",
                                border: "4px solid #00e5b0",
                                objectFit: "cover",
                                boxShadow: "0 0 30px rgba(0, 229, 176, 0.5)",
                            }}
                        />
                    </Box>
                </Stack>
            </Container>

            {/* Scroll Down Arrow */}
            <Box
                sx={{
                    position: "absolute",
                    bottom: 20,
                    left: "50%",
                    transform: "translateX(-50%)",
                    animation: "bounce 2s infinite",
                    cursor: "pointer",
                    color: "#00e5b0",
                }}
                onClick={() => {
                    const el = document.getElementById("skills");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
            >
                <KeyboardArrowDownIcon sx={{ fontSize: 40 }} />
            </Box>

            {/* Bounce animation */}
            <style>
                {`
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
              transform: translate(-50%, 0);
            }
            40% {
              transform: translate(-50%, -10px);
            }
            60% {
              transform: translate(-50%, -5px);
            }
          }
        `}
            </style>
        </Box>
    );
}
