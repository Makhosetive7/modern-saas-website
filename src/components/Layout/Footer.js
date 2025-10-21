import React from 'react';
import { Box, Container, Grid, Typography, Link, IconButton, Button, alpha, TextField } from '@mui/material';
import { Twitter, LinkedIn, GitHub, Send, Email, Phone, LocationOn, ArrowForward } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, ${alpha('#3b82f6', 0.05)} 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, ${alpha('#8b5cf6', 0.05)} 0%, transparent 50%)
          `,
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, py: 8 }}>
        <Grid container spacing={6}>
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '1.25rem',
                }}
              >
                N
              </Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 'bold',
                  background: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                Nexus
              </Typography>
            </Box>
            
            <Typography variant="body1" sx={{ color: '#94a3b8', lineHeight: 1.7, mb: 3 }}>
              Transform how your team collaborates with our intelligent project management platform. 
              Built for modern teams who demand excellence.
            </Typography>

            <Box sx={{ mb: 4 }}>
              {[
                { icon: <Email sx={{ fontSize: 20 }} />, text: 'hello@nexus.com' },
                { icon: <Phone sx={{ fontSize: 20 }} />, text: '+1 (555) 123-4567' },
                { icon: <LocationOn sx={{ fontSize: 20 }} />, text: 'San Francisco, CA' },
              ].map((item, index) => (
                <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                  <Box sx={{ color: '#3b82f6' }}>{item.icon}</Box>
                  <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box sx={{ display: 'flex', gap: 1 }}>
              {[
                { icon: <Twitter />, color: '#1da1f2' },
                { icon: <LinkedIn />, color: '#0077b5' },
                { icon: <GitHub />, color: '#ffffff' },
              ].map((social, index) => (
                <IconButton
                  key={index}
                  sx={{
                    backgroundColor: alpha('#ffffff', 0.1),
                    color: 'white',
                    border: `1px solid ${alpha('#ffffff', 0.2)}`,
                    '&:hover': {
                      backgroundColor: social.color,
                      transform: 'translateY(-2px)',
                      boxShadow: `0 8px 25px ${alpha(social.color, 0.3)}`,
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 'bold', 
                mb: 3,
                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Product
            </Typography>
            {['Features', 'Solutions', 'Pricing', 'Updates', 'Roadmap'].map((item) => (
              <Link
                key={item}
                href="#"
                sx={{
                  display: 'block',
                  color: '#94a3b8',
                  mb: 2,
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: '#3b82f6',
                    transform: 'translateX(4px)',
                  },
                }}
              >
                {item}
              </Link>
            ))}
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 'bold', 
                mb: 3,
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Company
            </Typography>
            {['About', 'Careers', 'Press', 'Customers', 'Contact'].map((item) => (
              <Link
                key={item}
                href="#"
                sx={{
                  display: 'block',
                  color: '#94a3b8',
                  mb: 2,
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: '#10b981',
                    transform: 'translateX(4px)',
                  },
                }}
              >
                {item}
              </Link>
            ))}
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 'bold', 
                mb: 3,
                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Resources
            </Typography>
            {['Documentation', 'Help Center', 'Community', 'Blog', 'Webinars'].map((item) => (
              <Link
                key={item}
                href="#"
                sx={{
                  display: 'block',
                  color: '#94a3b8',
                  mb: 2,
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: '#f59e0b',
                    transform: 'translateX(4px)',
                  },
                }}
              >
                {item}
              </Link>
            ))}
          </Grid>

          <Grid item xs={12} md={2}>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 'bold', 
                mb: 3,
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Stay Updated
            </Typography>
            <Typography variant="body2" sx={{ color: '#94a3b8', mb: 3 }}>
              Get the latest news and updates delivered to your inbox.
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                placeholder="Enter your email"
                size="small"
                sx={{
                  flex: 1,
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    '& fieldset': {
                      borderColor: alpha('#ffffff', 0.3),
                    },
                    '&:hover fieldset': {
                      borderColor: alpha('#ffffff', 0.5),
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#3b82f6',
                    },
                  },
                  '& .MuiInputBase-input::placeholder': {
                    color: alpha('#ffffff', 0.5),
                  },
                }}
              />
              <Button
                sx={{
                  minWidth: 'auto',
                  px: 2,
                  background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                    transform: 'translateY(-1px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <Send sx={{ fontSize: 20 }} />
              </Button>
            </Box>
          </Grid>
        </Grid>

        <Box
          sx={{
            borderTop: `1px solid ${alpha('#ffffff', 0.1)}`,
            mt: 6,
            pt: 4,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography variant="body2" sx={{ color: '#94a3b8' }}>
            © {new Date().getFullYear()} Nexus. All rights reserved.
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            {['Privacy', 'Terms', 'Security', 'Cookies'].map((item) => (
              <Link
                key={item}
                href="#"
                sx={{
                  color: '#94a3b8',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.3s ease',
                  '&:hover': {
                    color: '#3b82f6',
                  },
                }}
              >
                {item}
              </Link>
            ))}
          </Box>

          <Button
            endIcon={<ArrowForward sx={{ transform: 'rotate(-90deg)' }} />}
            sx={{
              color: '#94a3b8',
              textTransform: 'none',
              '&:hover': {
                color: '#3b82f6',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s ease',
            }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;