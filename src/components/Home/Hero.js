import React from 'react';
import { Container, Grid, Typography, Button, Box, alpha } from '@mui/material';
import { PlayArrow, ArrowRightAlt, Star } from '@mui/icons-material';

const Hero = () => {
  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(16, 185, 129, 0.08) 0%, transparent 50%)
          `,
        }
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '300px',
          height: '300px',
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          animation: 'float 6s ease-in-out infinite',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, transparent 50%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
          animation: 'float 8s ease-in-out infinite',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
        <Grid container spacing={4} alignItems="center" sx={{ minHeight: '100vh', py: 8 }}>
          {/* Content Side */}
          <Grid item xs={12} md={6}>
            {/* Premium Badge */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                backgroundColor: alpha('#10b981', 0.1),
                color: '#10b981',
                px: 3,
                py: 1,
                borderRadius: 2,
                border: `1px solid ${alpha('#10b981', 0.3)}`,
                mb: 4,
                backdropFilter: 'blur(10px)',
              }}
            >
              <Star sx={{ fontSize: 16 }} />
              <Typography variant="caption" fontWeight="bold" letterSpacing={1}>
                ENTERPRISE-GRADE PLATFORM
              </Typography>
            </Box>

            <Typography
              variant="h1"
              component="h1"
              gutterBottom
              sx={{
                fontWeight: 300,
                fontSize: { xs: '3rem', md: '4.5rem', lg: '5.5rem' },
                lineHeight: 1.1,
                color: 'white',
                mb: 3,
                letterSpacing: '-0.02em',
              }}
            >
              Elevate Your
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #34d399 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  fontWeight: 600,
                  display: 'block',
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: -8,
                    left: 0,
                    width: '120px',
                    height: '3px',
                    background: 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #34d399 100%)',
                    borderRadius: 2,
                  }
                }}
              >
                Team Performance
              </Box>
            </Typography>
            
            <Typography
              variant="h6"
              sx={{ 
                mb: 5,
                fontSize: { xs: '1.1rem', md: '1.25rem' },
                lineHeight: 1.7,
                color: '#cbd5e1',
                maxWidth: '90%',
                fontWeight: 300,
              }}
            >
              Nexus transforms how elite teams collaborate, execute, and deliver. 
              Experience the perfect blend of powerful features and elegant design 
              that drives exceptional results.
            </Typography>

            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap', mb: 6 }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowRightAlt />}
                sx={{ 
                  px: 5, 
                  py: 2,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                  fontSize: '1.1rem',
                  fontWeight: '500',
                  textTransform: 'none',
                  boxShadow: '0 8px 30px rgba(59, 130, 246, 0.4)',
                  border: `1px solid ${alpha('#3b82f6', 0.2)}`,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                    boxShadow: '0 12px 40px rgba(59, 130, 246, 0.6)',
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                Begin Your Journey
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<PlayArrow />}
                sx={{ 
                  px: 4, 
                  py: 2,
                  borderRadius: 2,
                  borderWidth: '2px',
                  fontSize: '1.1rem',
                  fontWeight: '400',
                  textTransform: 'none',
                  color: 'white',
                  borderColor: alpha('#fff', 0.3),
                  backgroundColor: alpha('#fff', 0.05),
                  backdropFilter: 'blur(10px)',
                  '&:hover': {
                    borderColor: '#3b82f6',
                    backgroundColor: alpha('#3b82f6', 0.1),
                    transform: 'translateY(-1px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Watch Introduction
              </Button>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} sx={{ fontSize: 20, color: '#fbbf24' }} />
                ))}
                <Typography variant="body2" color="#94a3b8" sx={{ ml: 1 }}>
                  4.9/5 from 2,000+ teams
                </Typography>
              </Box>
              <Box sx={{ width: '1px', height: '24px', backgroundColor: alpha('#fff', 0.2) }} />
              <Typography variant="body2" color="#94a3b8">
                Trusted by industry leaders
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              sx={{
                position: 'relative',
                height: '600px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Box
                sx={{
                  width: '100%',
                  maxWidth: '500px',
                  background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)',
                  borderRadius: 3,
                  border: `1px solid ${alpha('#fff', 0.1)}`,
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                  backdropFilter: 'blur(20px)',
                  overflow: 'hidden',
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '1px',
                    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #10b981 100%)',
                  }
                }}
              >
                <Box sx={{ p: 2, borderBottom: `1px solid ${alpha('#fff', 0.1)}` }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#ef4444' }} />
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10b981' }} />
                  </Box>
                  <Typography variant="caption" color="#94a3b8" fontFamily="monospace">
                    ~/nexus/dashboard
                  </Typography>
                </Box>

                <Box sx={{ p: 3, fontFamily: 'monospace' }}>
                  {[
                    { text: '> Initializing Nexus Platform...', color: '#10b981' },
                    { text: '✓ Security protocols enabled', color: '#10b981' },
                    { text: '✓ Team workspace created', color: '#10b981' },
                    { text: '✓ Real-time sync activated', color: '#10b981' },
                    { text: '> Welcome to Nexus v2.0', color: '#3b82f6' },
                    { text: 'Ready to transform your workflow.', color: '#cbd5e1' },
                  ].map((line, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        mb: 1,
                        animation: `typewriter 0.5s ease-out ${index * 0.3}s both`,
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: line.color,
                          fontFamily: 'monospace',
                          fontSize: '0.875rem',
                        }}
                      >
                        {line.text}
                      </Typography>
                      {index === 5 && (
                        <Box
                          sx={{
                            width: 8,
                            height: 16,
                            backgroundColor: '#3b82f6',
                            animation: 'blink 1s infinite',
                          }}
                        />
                      )}
                    </Box>
                  ))}
                </Box>

                <Box
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '200%',
                    height: '200%',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
                    zIndex: -1,
                  }}
                />
              </Box>

              <Box
                sx={{
                  position: 'absolute',
                  top: '10%',
                  right: '10%',
                  background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                  borderRadius: 2,
                  p: 2,
                  border: `1px solid ${alpha('#3b82f6', 0.2)}`,
                  backdropFilter: 'blur(10px)',
                  animation: 'float 3s ease-in-out infinite',
                }}
              >
                <Typography variant="caption" fontWeight="bold" color="#60a5fa">
                  ⚡ 3.2s Load Time
                </Typography>
              </Box>

              <Box
                sx={{
                  position: 'absolute',
                  bottom: '20%',
                  left: '5%',
                  background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)',
                  borderRadius: 2,
                  p: 2,
                  border: `1px solid ${alpha('#10b981', 0.2)}`,
                  backdropFilter: 'blur(10px)',
                  animation: 'float 4s ease-in-out infinite 1s',
                }}
              >
                <Typography variant="caption" fontWeight="bold" color="#34d399">
                  🛡️ Enterprise Secure
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes typewriter {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </Box>
  );
};

export default Hero;