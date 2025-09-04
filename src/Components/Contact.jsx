import React, { useRef, useState } from "react";
import {
    Box,
    Grid,
    Typography,
    TextField,
    Chip,
    Stack,
    Snackbar,
    Alert,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Email, Phone, LocationOn } from "@mui/icons-material";
import emailjs from "emailjs-com";
import SendIcon from "@mui/icons-material/Send";
import { IconButton } from "@mui/material";
import { LinkedIn, GitHub } from "@mui/icons-material";
import CircularProgress from "@mui/material/CircularProgress";

export default function Contact() {
    const themeStyle = {
        "& .MuiOutlinedInput-root": {
            "& fieldset": {
                borderColor: "#359392", // default border color
            },
            "&:hover fieldset": {
                borderColor: "#00e6e6", // hover effect
            },
            "&.Mui-focused fieldset": {
                borderColor: "#00e6e6", // focus effect
            },
        },
    }
    const formRef = useRef();
    const [snackbar, setSnackbar] = useState({
        open: false,
        type: "success",
        message: "",
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        emailjs
            .sendForm(
                "akashtamil084@gmail.com", // 🔹 replace with your EmailJS Service ID
                "template_ndiwg6m", // 🔹 replace with your EmailJS Template ID
                formRef.current,
                "wHoxCfPlxyWe8PvfZ" // 🔹 replace with your EmailJS Public Key
            )
            .then(
                () => {
                    setSnackbar({
                        open: true,
                        type: "success",
                        message: "✅ Your message has been sent successfully!",
                    });
                    setLoading(false);
                    e.target.reset();
                },
                (error) => {
                    console.error(error.text);
                    setSnackbar({
                        open: true,
                        type: "error",
                        message: "❌ Failed to send your message. Please try again.",
                    });
                    setLoading(false);
                }
            );
    };

    return (
        <Box id="contact" sx={{ bgcolor: "#132743", color: "#ccd6f6", px: { xs: 2, md: 12 }, py: 4 }}>
            <Typography
                variant="h4"
                align="center"
                sx={{ fontWeight: "bold", color: "#ccd6f6", mb: 5, fontSize: { xs: 30, md: 40 } }}
            >
                Get In Touch
            </Typography>

            <Grid container spacing={5}>
                {/* Left Section */}
                <Grid size={{ xs: 12, md: 6 }} >
                    <Typography variant="h4" gutterBottom>
                        Let&apos;s build something amazing together
                    </Typography>
                    <Typography variant="body1" color="rgba(255,255,255,0.7)" paragraph>
                        I am a passionate frontend developer who recently completed a 3-month internship at webdads2u, where I gained hands-on experience in building web applications and enhancing my skills in modern frontend technologies.
                    </Typography>

                    <Stack spacing={3} mt={3}>
                        <Stack direction="row" spacing={2} alignItems="center">
                            <Email />
                            <Typography>akashtamil084@gmail.com</Typography>
                        </Stack>
                        <Stack direction="row" spacing={2} alignItems="center">
                            <Phone />
                            <Typography>+91 9344166084</Typography>
                        </Stack>
                        <Stack direction="row" spacing={2} alignItems="center">
                            <LocationOn />
                            <Typography>Chennai</Typography>
                        </Stack>
                    </Stack>

                    <Typography variant="h6" mt={4} gutterBottom>
                        Specializations
                    </Typography>
                    <Stack direction="row" flexWrap="wrap" gap={1}>
                        {[
                            "Contact Form Development",
                            "Responsive Web Design",
                            "Frontend Development",
                            "User Interface Design",
                        ].map((item, index) => (
                            <Chip
                                key={index}
                                label={item}
                                sx={{
                                    bgcolor: "transparent",
                                    border: "1px solid #00e6e6",
                                    color: "#00e6e6",
                                    borderRadius: 1,
                                }}
                            />
                        ))}
                    </Stack>
                    <Stack direction="row" spacing={3} justifyContent="center" mt={2}>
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

                </Grid>

                {/* Right Section - Form */}
                <Grid size={{ xs: 12, md: 6 }} >
                    <Box
                        ref={formRef}
                        component="form"
                        onSubmit={handleSubmit}
                        sx={{
                            p: 3,
                            border: "1px solid #1e2a3a",
                            borderRadius: 2,
                            bgcolor: "#0d223a",
                        }}
                    >
                        <Typography variant="h6" gutterBottom mb={2}>
                            Send me a message
                        </Typography>
                        <Stack spacing={2}>
                            <TextField
                                label="Your Name"
                                name="name"
                                fullWidth
                                InputLabelProps={{ style: { color: "#ccd6f6" } }}
                                InputProps={{ style: { color: "#ccd6f6" } }}
                                sx={themeStyle}
                            />

                            <TextField
                                label="Your Email "
                                name="email"
                                type="email"
                                fullWidth
                                required
                                InputLabelProps={{ style: { color: "#ccd6f6" } }}
                                InputProps={{ style: { color: "#ccd6f6" } }}
                                sx={themeStyle}
                            />
                            <TextField
                                label="Company (Optional)"
                                name="company"
                                fullWidth
                                InputLabelProps={{ style: { color: "#ccd6f6" } }}
                                InputProps={{ style: { color: "#ccd6f6" } }}
                                sx={themeStyle}
                            />
                            <TextField
                                label="Phone Number (Optional)"
                                name="phone"
                                fullWidth
                                InputLabelProps={{ style: { color: "#ccd6f6" } }}
                                InputProps={{ style: { color: "#ccd6f6" } }}
                                sx={themeStyle}
                            />
                            <TextField
                                label="Subject"
                                name="subject"
                                fullWidth
                                required
                                InputLabelProps={{ style: { color: "#ccd6f6" } }}
                                InputProps={{ style: { color: "#ccd6f6" } }}
                                sx={themeStyle}
                            />
                            <TextField
                                label="Your Message"
                                name="message"
                                multiline
                                rows={4}
                                fullWidth
                                required
                                InputLabelProps={{ style: { color: "#ccd6f6" } }}
                                InputProps={{ style: { color: "#ccd6f6" } }}
                                sx={themeStyle}
                            />

                            {/* LoadingButton instead of normal Button */}
                            <LoadingButton
                                type="submit"
                                loading={loading}
                                variant="contained"
                                loadingIndicator={
                                    <CircularProgress size={24} sx={{ color: "red" }} /> // Change spinner color here
                                }
                                endIcon={<SendIcon />}
                                sx={{
                                    py: 2,
                                    borderRadius: 2,
                                    bgcolor: "#00e6e6",
                                    color: "black",
                                    fontWeight: "bold",
                                    "&:hover": { bgcolor: "#00cccc" },
                                }}
                            >
                                Send Message
                            </LoadingButton>
                        </Stack>
                    </Box>
                </Grid>
            </Grid>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    severity={snackbar.type}
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}
