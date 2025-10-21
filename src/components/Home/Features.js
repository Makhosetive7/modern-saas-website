import React from 'react';
import { Container, Grid, Card, CardContent, Typography, Box, alpha, Button } from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Group as GroupIcon,
  Analytics as AnalyticsIcon,
  Security as SecurityIcon,
  Bolt as BoltIcon,
  Cloud as CloudIcon,
  Code as CodeIcon,
  SmartToy as AiIcon,
  ArrowForward as ArrowForwardIcon,
} from '@mui/icons-material';

const Features = () => {
  const features = [
    {
      icon: <DashboardIcon sx={{ fontSize: 48 }} />,
      title: 'Smart Dashboard',
      description: 'AI-powered overview that adapts to your workflow with predictive insights and personalized recommendations.',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
      color: '#3b82f6',
      highlights: ['Real-time updates', 'Custom widgets', 'Drag & drop'],
    },
    {
      icon: <GroupIcon sx={{ fontSize: 48 }} />,
      title: 'Team Collaboration',
      description: 'Seamless real-time collaboration with integrated video, chat, and document editing in one unified workspace.',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      color: '#8b5cf6',
      highlights: ['Video calls', 'File sharing', 'Team spaces'],
    },
    {
      icon: <AiIcon sx={{ fontSize: 48 }} />,
      title: 'AI Assistant',
      description: 'Intelligent automation that handles repetitive tasks and provides smart suggestions to boost productivity.',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: '#10b981',
      highlights: ['Task automation', 'Smart scheduling', 'Predictive analysis'],
    },
    {
      icon: <AnalyticsIcon sx={{ fontSize: 48 }} />,
      title: 'Advanced Analytics',
      description: 'Deep insights with customizable reports, forecasting, and performance metrics that drive better decisions.',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      color: '#f59e0b',
      highlights: ['Custom reports', 'Real-time metrics', 'Forecasting'],
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 48 }} />,
      title: 'Enterprise Security',
      description: 'Military-grade encryption, SOC 2 compliance, and advanced threat protection for your most sensitive data.',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      color: '#ef4444',
      highlights: ['End-to-end encryption', 'SOC 2 compliant', 'GDPR ready'],
    },
    {
      icon: <CodeIcon sx={{ fontSize: 48 }} />,
      title: 'Developer API',
      description: 'Comprehensive REST API with extensive documentation and SDKs for custom integrations and automation.',
      gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
      color: '#06b6d4',
      highlights: ['REST API', 'Webhooks', 'SDK libraries'],
    },
  ];

  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, py: 12 }}>
        <Box sx={{ textAlign: 'center', mb: 10 }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              backgroundColor: alpha('#3b82f6', 0.1),
              color: '#3b82f6',
              px: 3,
              py: 1,
              borderRadius: 2,
              border: `1px solid ${alpha('#3b82f6', 0.2)}`,
              mb: 3,
            }}
          >
            <BoltIcon sx={{ fontSize: 20 }} />
            <Typography variant="caption" fontWeight="bold" letterSpacing={1}>
              POWERFUL FEATURES
            </Typography>
          </Box>
          
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              background: 'linear-gradient(135deg, #0f172a 0%, #475569 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              mb: 3,
              lineHeight: 1.1,
            }}
          >
            Everything Your Team Needs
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
              To Succeed
            </Box>
          </Typography>
          
          <Typography
            variant="h6"
            sx={{
              color: '#64748b',
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.7,
              fontWeight: 400,
            }}
          >
            Advanced tools and intelligent features designed to streamline workflows, 
            enhance collaboration, and drive exceptional results for modern teams.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={6} lg={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  background: 'white',
                  borderRadius: 4,
                  border: `1px solid ${alpha('#e2e8f0', 0.8)}`,
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: feature.gradient,
                  },
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                    borderColor: alpha(feature.color, 0.3),
                  },
                }}
              >
                <CardContent sx={{ p: 4, height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 80,
                      height: 80,
                      borderRadius: 3,
                      background: feature.gradient,
                      color: 'white',
                      mb: 3,
                      boxShadow: `0 8px 25px ${alpha(feature.color, 0.3)}`,
                    }}
                  >
                    {feature.icon}
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      color: '#1e293b',
                      mb: 2,
                      lineHeight: 1.2,
                    }}
                  >
                    {feature.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: '#64748b',
                      lineHeight: 1.6,
                      mb: 3,
                      flexGrow: 1,
                    }}
                  >
                    {feature.description}
                  </Typography>

                  <Box sx={{ mb: 3 }}>
                    {feature.highlights.map((highlight, idx) => (
                      <Box
                        key={idx}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          mb: 1,
                        }}
                      >
                        <Box
                          sx={{
                            width: 4,
                            height: 4,
                            borderRadius: '50%',
                            background: feature.gradient,
                          }}
                        />
                        <Typography
                          variant="caption"
                          sx={{
                            color: '#475569',
                            fontWeight: 500,
                          }}
                        >
                          {highlight}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  <Button
                    variant="text"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      alignSelf: 'flex-start',
                      color: feature.color,
                      fontWeight: 600,
                      textTransform: 'none',
                      px: 0,
                      '&:hover': {
                        backgroundColor: 'transparent',
                        transform: 'translateX(4px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Learn more
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{
              px: 6,
              py: 2,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              fontSize: '1.1rem',
              fontWeight: 600,
              textTransform: 'none',
              boxShadow: '0 8px 30px rgba(59, 130, 246, 0.4)',
              '&:hover': {
                background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                boxShadow: '0 12px 40px rgba(59, 130, 246, 0.6)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Explore All Features
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Features;