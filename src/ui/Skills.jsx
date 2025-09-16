import React from "react";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Stack,
} from "@mui/material";
import { motion } from "framer-motion";

// Animated SkillBar component
const SkillBar = ({ skill, value }) => (
    <Box sx={{ mb: 2 }}>
        {/* Skill name + percentage */}
        <Stack direction="row" justifyContent="space-between" mb={0.5}>
            <Typography variant="body2" sx={{ color: "#b0bec5" }}>
                {skill}
            </Typography>
            <Typography variant="body2" sx={{ color: "#00e5b0", fontWeight: "bold" }}>
                {value}%
            </Typography>
        </Stack>

        {/* Background bar */}
        <Box
            sx={{
                height: 6,
                borderRadius: 5,
                backgroundColor: "#0c1c35",
                overflow: "hidden",
            }}
        >
            {/* Animated bar */}
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${value}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                viewport={{ once: true }}
                style={{
                    height: "100%",
                    borderRadius: 5,
                    backgroundColor: "#00e5b0",
                }}
            />
        </Box>
    </Box>
);

export default function Skills() {
    return (
        <Box
            id="skills"
            sx={{
                background: "#112240",
                color: "#ccd6f6",
                py: { xs: 6, md: 8 },
            }}
        >
            <Container maxWidth="lg">
                {/* Section Heading */}
                <Typography
                    variant="h3"
                    align="center"
                    sx={{ fontWeight: "bold", mb: 4, fontSize: { xs: 30, md: 40 } }}
                >
                    Skills & Experience
                </Typography>


                {/* Skill Cards */}
                <Grid container spacing={4}>
                    {/* Frontend Core */}
                    <Grid size={{ xs: 12, md: 4 }} >
                        <Card
                            sx={{
                                background: "#16253a",
                                borderRadius: 2,
                                boxShadow: "0 0 20px rgba(0,0,0,0.3)",
                                height: "100%",
                            }}
                        >
                            <CardContent>
                                <Typography
                                    variant="h6"
                                    align="center"
                                    sx={{ fontWeight: "bold", mb: 3, color: "#ccd6d8" }}
                                >
                                    FullStack Core
                                </Typography>
                                <SkillBar skill="HTML5 & CSS3" value={60} />
                                <SkillBar skill="JavaScript" value={65} />
                                <SkillBar skill="ReactJs" value={60} />
                                <SkillBar skill="Bootstrap" value={30} />
                                <SkillBar skill="NodeJS" value={35} />
                                <SkillBar skill="MongoDB" value={30} />
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Styling & Themes */}
                    <Grid size={{ xs: 122, md: 4 }}>
                        <Card
                            sx={{
                                background: "#16253a",
                                borderRadius: 2,
                                boxShadow: "0 0 20px rgba(0,0,0,0.3)",
                                height: "100%",
                            }}
                        >
                            <CardContent>
                                <Typography
                                    variant="h6"
                                    align="center"
                                    sx={{ fontWeight: "bold", mb: 3, color: "#ccd6d8" }}
                                >
                                    Styling & Themes
                                </Typography>
                                <SkillBar skill="CSS Modules" value={75} />
                                <SkillBar skill="Material-UI" value={70} />
                                <SkillBar skill="Theme Implementation" value={60} />
                                <SkillBar skill="Responsive Design" value={90} />
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Tools & Workflow */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Card
                            sx={{
                                background: "#16253a",
                                borderRadius: 2,
                                boxShadow: "0 0 20px rgba(0,0,0,0.3)",
                                height: "100%",
                            }}
                        >
                            <CardContent>
                                <Typography
                                    variant="h6"
                                    align="center"
                                    sx={{ fontWeight: "bold", mb: 3, color: "#ccd6d8" }}
                                >
                                    Tools & Workflow
                                </Typography>
                                <SkillBar skill="Git & GitHub" value={60} />
                                <SkillBar skill="VS Code" value={80} />
                                <SkillBar skill="Chrome DevTools" value={75} />
                                <SkillBar skill="Figma to Code" value={70} />
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
