import React, { forwardRef } from "react";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Stack,
} from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import ColorLensIcon from "@mui/icons-material/ColorLens";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";

const About = forwardRef((props, ref) => (

    <Box ref={ref}
        id="about"
        sx={{
            background: "#0a192f",
            color: "#ccd6f6",
            py: { xs: 6, md: 8 },
        }}
    >
        <Container maxWidth="lg">
            {/* Heading */}
            <Typography
                variant="h3"
                align="center"
                sx={{ fontWeight: "bold", mb: 4 , fontSize:{xs:30, md:40}}}
            >
                About Me
            </Typography>

            <Grid container spacing={6}>
                {/* LEFT SIDE - TEXT */}

                <Grid size={{ xs: 12, md: 6 }}  alignContent={'center'} >
                    <Typography variant="body1" sx={{ mb: 2, color: "#b0bec5", fontSize: { xs: 14, md: 18 } }}>
                        I am a passionate frontend developer who recently completed a 3-month internship at webdads2u, where I gained hands-on experience in building web applications and enhancing my skills in modern frontend technologies.
                    </Typography>

                    <Typography variant="body1" sx={{ mb: 2, color: "#b0bec5", fontSize: { xs: 14, md: 18 } }}>
                        During my internship, I worked on projects such as the Webdads2u website inner pages and the Webdads2u expenses site.
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 2, color: "#b0bec5", fontSize: { xs: 14, md: 18 } }}>
                        In addition, I built my own projects, including a mini e-commerce product dashboard, a to-do list application, and an employee registration form, with a focus on responsive design and user-friendly interfaces.
                    </Typography>

                </Grid>

                {/* RIGHT SIDE - CARDS */}
                <Grid size={{ xs: 12, md: 6 }} >
                    <Stack spacing={3}>
                        <Card
                            sx={{
                                background: "#1d2d4a",
                                color: "#ccd6f6",
                                borderRadius: 2,
                                boxShadow: "0 0 20px rgba(0,0,0,0.3)",
                            }}
                        >
                            <CardContent>
                                <Stack direction="row" spacing={4} alignItems="center">
                                    <CodeIcon sx={{ fontSize: 40, color: "#00e5b0" }} />
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: "bold", fontSize: { xs: 18, sm: 22 } }}>
                                            Frontend Development
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: "#b0bec5", fontSize: { xs: 16, sm: 18 } }}>
                                            Building responsive and modern web applications using
                                            React, HTML5, CSS3, and JavaScript.
                                        </Typography>
                                    </Box>
                                </Stack>
                            </CardContent>
                        </Card>

                        <Card
                            sx={{
                                background: "#1d2d4a",
                                color: "#ccd6f6",
                                borderRadius: 2,
                                boxShadow: "0 0 20px rgba(0,0,0,0.3)",
                            }}
                        >
                            <CardContent>
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <ColorLensIcon sx={{ fontSize: 40, color: "#00e5b0" }} />
                                    <Box >
                                        <Typography variant="h6" sx={{ fontWeight: "bold", fontSize: { xs: 18, sm: 22 } }}>
                                            Theme Implementation
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: "#b0bec5", fontSize: { xs: 16, sm: 18 } }}>
                                            Creating dynamic themes and customizable user interfaces
                                            for enhanced user experience.
                                        </Typography>
                                    </Box>
                                </Stack>
                            </CardContent>
                        </Card>

                        <Card
                            sx={{
                                background: "#1d2d4a",
                                color: "#ccd6f6",
                                borderRadius: 2,
                                boxShadow: "0 0 20px rgba(0,0,0,0.3)",
                            }}
                        >
                            <CardContent>
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <PhoneIphoneIcon sx={{ fontSize: 40, color: "#00e5b0" }} />
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: "bold", fontSize: { xs: 18, sm: 22 } }}>
                                            Responsive Design
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: "#b0bec5", fontSize: { xs: 16, sm: 18 } }}>
                                            Developing mobile-first, cross-browser compatible
                                            websites with modern frameworks.
                                        </Typography>
                                    </Box>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Stack>
                </Grid>
            </Grid>
        </Container>
    </Box>
));
export default About
