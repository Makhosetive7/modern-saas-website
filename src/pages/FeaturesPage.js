import React from 'react';
import { Container, Typography, Box, alpha } from '@mui/material';
import { Bolt as BoltIcon } from '@mui/icons-material';
import Header from '../components/Layout/Header';
import FeatureDetail from '../components/FeaturesPage/FeatureDetail';
import ComparisonTable from '../components/FeaturesPage/ComparisonTable';
import Footer from '../components/Layout/Footer';

const FeaturesPage = () => {
  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' }}>
      <Header />
      
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          py: { xs: 8, md: 12 },
        }}
      >
        {/* Background Elements */}
        <Box
          sx={{
            position: 'absolute',
            top: '10%',
            left: '10%',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '10%',
            right: '10%',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
          <Box sx={{ textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
            {/* Badge */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                backgroundColor: alpha('#3b82f6', 0.15),
                color: '#60a5fa',
                px: 3,
                py: 1,
                borderRadius: 2,
                border: `1px solid ${alpha('#3b82f6', 0.3)}`,
                mb: 4,
                backdropFilter: 'blur(10px)',
              }}
            >
              <BoltIcon sx={{ fontSize: 20 }} />
              <Typography variant="caption" fontWeight="bold" letterSpacing={1}>
                ENTERPRISE FEATURES
              </Typography>
            </Box>

            {/* Main Heading */}
            <Typography
              variant="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2.75rem', md: '4rem', lg: '4.5rem' },
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                background: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                mb: 3,
              }}
            >
              Powerful Features
              <Box
                component="span"
                sx={{
                  display: 'block',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                That Scale With You
              </Box>
            </Typography>

            {/* Subtitle */}
            <Typography
              variant="h6"
              sx={{
                color: alpha('#fff', 0.8),
                lineHeight: 1.7,
                fontWeight: 300,
                fontSize: { xs: '1.1rem', md: '1.25rem' },
                maxWidth: 600,
                mx: 'auto',
              }}
            >
              Discover how Nexus can transform your workflow with our comprehensive suite 
              of intelligent tools and features designed for modern, high-performing teams.
            </Typography>

            {/* Stats */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                gap: 6,
                mt: 6,
                flexWrap: 'wrap',
              }}
            >
              {[
                { value: '50+', label: 'Features' },
                { value: '99.9%', label: 'Uptime' },
                { value: '24/7', label: 'Support' },
              ].map((stat, index) => (
                <Box key={stat.label} sx={{ textAlign: 'center' }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      color: 'transparent',
                      mb: 1,
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: alpha('#fff', 0.7), fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: 12, position: 'relative', zIndex: 2 }}>
        <FeatureDetail />
        <ComparisonTable />
      </Container>

      <Box
        sx={{
          background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
          color: 'white',
          py: 12,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', maxWidth: 600, mx: 'auto' }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 3,
                background: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Ready to Transform Your Workflow?
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: alpha('#fff', 0.8),
                mb: 4,
                lineHeight: 1.6,
                fontWeight: 300,
              }}
            >
              Join thousands of teams already using Nexus to streamline their collaboration 
              and achieve exceptional results.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  backgroundColor: alpha('#10b981', 0.15),
                  color: '#34d399',
                  px: 3,
                  py: 1,
                  borderRadius: 2,
                  border: `1px solid ${alpha('#10b981', 0.3)}`,
                  fontWeight: 600,
                }}
              >
                 Start your 14-day free trial
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
};

export default FeaturesPage;