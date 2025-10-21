import React from "react";
import { Container, Typography, Box, alpha } from "@mui/material";
import { Bolt as BoltIcon } from "@mui/icons-material";
import Header from "../components/Layout/Header";
import FAQ from "../components/Pricing/ FAQ";
import PricingTiers from "../components/Pricing/PricingTiers";
import Footer from "../components/Layout/Footer";

const PricingPage = () => {
  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)" }}>
      <Header />
      
      <Box
        sx={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "white",
          position: "relative",
          overflow: "hidden",
          py: { xs: 8, md: 12 },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "10%",
            left: "10%",
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "10%",
            right: "10%",
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
          <Box sx={{ textAlign: "center", maxWidth: 800, mx: "auto" }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                backgroundColor: alpha("#10b981", 0.15),
                color: "#34d399",
                px: 3,
                py: 1,
                borderRadius: 2,
                border: `1px solid ${alpha("#10b981", 0.3)}`,
                mb: 4,
                backdropFilter: "blur(10px)",
              }}
            >
              <BoltIcon sx={{ fontSize: 20 }} />
              <Typography variant="caption" fontWeight="bold" letterSpacing={1}>
                NO CREDIT CARD REQUIRED
              </Typography>
            </Box>

            <Typography
              variant="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2.75rem", md: "4rem", lg: "4.5rem" },
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                background: "linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
                mb: 3,
              }}
            >
              Simple, Transparent
              <Box
                component="span"
                sx={{
                  display: "block",
                  background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                Pricing
              </Box>
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: alpha("#fff", 0.8),
                lineHeight: 1.7,
                fontWeight: 300,
                fontSize: { xs: "1.1rem", md: "1.25rem" },
                maxWidth: 600,
                mx: "auto",
                mb: 4,
              }}
            >
              Choose the plan that works best for your team. All plans include a 
              14-day free trial with full access to all features.
            </Typography>

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                gap: 4,
                flexWrap: "wrap",
                mt: 6,
              }}
            >
              {[
                { text: "Enterprise Security", color: "#10b981" },
                { text: "4.9/5 Customer Rating", color: "#f59e0b" },
                { text: "99.9% Uptime SLA", color: "#3b82f6" },
              ].map((badge, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    backgroundColor: alpha(badge.color, 0.1),
                    color: badge.color,
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    border: `1px solid ${alpha(badge.color, 0.2)}`,
                    fontSize: "0.875rem",
                    fontWeight: 600,
                  }}
                >
                  {badge.text}
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: 12, position: "relative", zIndex: 2 }}>
        <PricingTiers />
      </Container>

      <Box
        sx={{
          background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
          py: 12,
          position: "relative",
        }}
      >
        <Container maxWidth="lg">
          <FAQ />
        </Container>
      </Box>

      <Box
        sx={{
          background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
          color: "white",
          py: 12,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "20%",
            left: "10%",
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "20%",
            right: "10%",
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
          <Box sx={{ textAlign: "center", maxWidth: 600, mx: "auto" }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 3,
                background: "linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Ready to Get Started?
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: alpha("#fff", 0.8),
                mb: 4,
                lineHeight: 1.6,
                fontWeight: 300,
              }}
            >
              Join thousands of teams who have transformed their workflow with Nexus. 
              Start your free trial today and experience the difference.
            </Typography>
            <Box sx={{ display: "flex", gap: 3, justifyContent: "center", flexWrap: "wrap" }}>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 2,
                  backgroundColor: alpha("#10b981", 0.15),
                  color: "#34d399",
                  px: 4,
                  py: 2,
                  borderRadius: 2,
                  border: `1px solid ${alpha("#10b981", 0.3)}`,
                  fontWeight: 600,
                  fontSize: "1.1rem",
                }}
              >
                🚀 Start your 14-day free trial
              </Box>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 2,
                  backgroundColor: alpha("#3b82f6", 0.15),
                  color: "#60a5fa",
                  px: 4,
                  py: 2,
                  borderRadius: 2,
                  border: `1px solid ${alpha("#3b82f6", 0.3)}`,
                  fontWeight: 600,
                  fontSize: "1.1rem",
                }}
              >
                💬 Talk to sales
              </Box>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: alpha("#fff", 0.6),
                mt: 3,
                fontStyle: "italic",
              }}
            >
              No credit card required • Setup in minutes • Cancel anytime
            </Typography>
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
};

export default PricingPage;