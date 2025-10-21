import React, { useState, useEffect } from 'react';
import { Container, Card, CardContent, Typography, Avatar, Box, IconButton, alpha, Grid } from '@mui/material';
import { FormatQuote as QuoteIcon, ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';

const Testimonial = () => {
  const testimonials = [
    {
      id: 1,
      quote: "Nexus has completely transformed how our team collaborates. We've seen a 40% increase in productivity and project delivery times have been cut in half. The intuitive interface made adoption seamless across all departments.",
      name: "Sarah Chen",
      position: "CTO, TechCorp",
      avatar: "SC",
      company: "TechCorp",
      rating: 5,
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
      color: '#3b82f6'
    },
    {
      id: 2,
      quote: "The AI-powered analytics have been a game-changer for our decision-making process. We're now able to predict project bottlenecks weeks in advance and allocate resources more effectively.",
      name: "Marcus Rodriguez",
      position: "Product Director, InnovateCo",
      avatar: "MR",
      company: "InnovateCo",
      rating: 5,
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      color: '#8b5cf6'
    },
    {
      id: 3,
      quote: "Implementation was incredibly smooth, and our team was up and running in under 48 hours. The customer support team is exceptional - they're always available and incredibly knowledgeable.",
      name: "Jessica Williams",
      position: "Operations Manager, GlobalSoft",
      avatar: "JW",
      company: "GlobalSoft",
      rating: 5,
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: '#10b981'
    },
    {
      id: 4,
      quote: "The security features give us complete peace of mind while handling sensitive client data. Nexus meets all our compliance requirements while maintaining incredible performance.",
      name: "David Kim",
      position: "Security Lead, SecureNet",
      avatar: "DK",
      company: "SecureNet",
      rating: 5,
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      color: '#f59e0b'
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 6000);
    return () => clearInterval(interval);
  }, []);

  const current = testimonials[currentTestimonial];

  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
        position: 'relative',
        overflow: 'hidden',
        py: 12,
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.05) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="caption"
            sx={{
              color: '#64748b',
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: 'uppercase',
              display: 'block',
              mb: 2,
            }}
          >
            What Our Clients Say
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              background: 'linear-gradient(135deg, #0f172a 0%, #475569 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              mb: 2,
            }}
          >
            Trusted by Industry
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
              Leaders
            </Box>
          </Typography>
        </Box>

        <Box sx={{ position: 'relative', mb: 6 }}>
          <Card
            sx={{
              background: current.gradient,
              color: 'white',
              borderRadius: 4,
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              transition: 'all 0.5s ease-in-out',
              transform: isAnimating ? 'scale(0.98)' : 'scale(1)',
              opacity: isAnimating ? 0.8 : 1,
            }}
          >
            <CardContent sx={{ p: { xs: 4, md: 6 }, textAlign: 'center', position: 'relative', zIndex: 2 }}>
              <QuoteIcon
                sx={{
                  fontSize: 64,
                  opacity: 0.1,
                  position: 'absolute',
                  top: 20,
                  left: 20,
                }}
              />

              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5, mb: 3 }}>
                {[...Array(current.rating)].map((_, i) => (
                  <Box
                    key={i}
                    component="span"
                    sx={{
                      color: '#fbbf24',
                      fontSize: '1.5rem',
                    }}
                  >
                    ★
                  </Box>
                ))}
              </Box>

              {/* Quote */}
              <Typography
                variant="h5"
                component="blockquote"
                sx={{
                  fontStyle: 'italic',
                  mb: 4,
                  maxWidth: 800,
                  mx: 'auto',
                  lineHeight: 1.6,
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                "{current.quote}"
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
                <Avatar
                  sx={{
                    width: 64,
                    height: 64,
                    fontWeight: 'bold',
                    fontSize: '1.25rem',
                    background: alpha('#fff', 0.2),
                    backdropFilter: 'blur(10px)',
                    border: `2px solid ${alpha('#fff', 0.3)}`,
                  }}
                >
                  {current.avatar}
                </Avatar>
                <Box sx={{ textAlign: 'left' }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                    {current.name}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9, mb: 0.5 }}>
                    {current.position}
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.8, fontStyle: 'italic' }}>
                    {current.company}
                  </Typography>
                </Box>
              </Box>
            </CardContent>

            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `
                  radial-gradient(circle at 20% 80%, ${alpha('#fff', 0.1)} 0%, transparent 50%),
                  radial-gradient(circle at 80% 20%, ${alpha('#fff', 0.05)} 0%, transparent 50%)
                `,
              }}
            />
          </Card>

          <IconButton
            onClick={prevTestimonial}
            sx={{
              position: 'absolute',
              left: { xs: 10, md: -20 },
              top: '50%',
              transform: 'translateY(-50%)',
              backgroundColor: 'white',
              color: current.color,
              width: 56,
              height: 56,
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
              '&:hover': {
                backgroundColor: 'white',
                transform: 'translateY(-50%) scale(1.1)',
              },
              transition: 'all 0.3s ease',
              zIndex: 3,
            }}
          >
            <ArrowBackIos />
          </IconButton>

          <IconButton
            onClick={nextTestimonial}
            sx={{
              position: 'absolute',
              right: { xs: 10, md: -20 },
              top: '50%',
              transform: 'translateY(-50%)',
              backgroundColor: 'white',
              color: current.color,
              width: 56,
              height: 56,
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
              '&:hover': {
                backgroundColor: 'white',
                transform: 'translateY(-50%) scale(1.1)',
              },
              transition: 'all 0.3s ease',
              zIndex: 3,
            }}
          >
            <ArrowForwardIos />
          </IconButton>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 6 }}>
          {testimonials.map((_, index) => (
            <Box
              key={index}
              onClick={() => {
                if (!isAnimating) {
                  setIsAnimating(true);
                  setCurrentTestimonial(index);
                  setTimeout(() => setIsAnimating(false), 500);
                }
              }}
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: index === currentTestimonial ? current.color : alpha('#cbd5e1', 0.5),
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: index === currentTestimonial ? current.color : alpha('#94a3b8', 0.8),
                  transform: 'scale(1.2)',
                },
              }}
            />
          ))}
        </Box>

      </Container>
    </Box>
  );
};

export default Testimonial;