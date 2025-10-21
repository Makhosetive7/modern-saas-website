import React from 'react';
import { Container, Box, Typography, Avatar, alpha } from '@mui/material';

const TrustBar = () => {
  const companies = [
    { name: 'TechCorp', logo: 'T', color: '#3b82f6' },
    { name: 'InnovateCo', logo: 'I', color: '#8b5cf6' },
    { name: 'GlobalSoft', logo: 'G', color: '#10b981' },
    { name: 'NextGen', logo: 'N', color: '#f59e0b' },
    { name: 'Visionary', logo: 'V', color: '#ef4444' },
    { name: 'CloudScale', logo: 'C', color: '#06b6d4' },
    { name: 'DataFlow', logo: 'D', color: '#84cc16' },
    { name: 'SecureNet', logo: 'S', color: '#f97316' },
    { name: 'MetaSys', logo: 'M', color: '#8b5cf6' },
    { name: 'QuantumLeap', logo: 'Q', color: '#3b82f6' },
    { name: 'AlphaTech', logo: 'A', color: '#10b981' },
    { name: 'NovaCore', logo: 'N', color: '#f59e0b' },
  ];

  const duplicatedCompanies = [...companies, ...companies];

  return (
    <Box
      sx={{
        py: 8,
        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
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
            radial-gradient(circle at 20% 80%, ${alpha('#3b82f6', 0.03)} 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, ${alpha('#8b5cf6', 0.03)} 0%, transparent 50%)
          `,
        }}
      />
      
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="caption"
            sx={{
              color: '#64748b',
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: 'uppercase',
              display: 'block',
              mb: 1,
            }}
          >
            Trusted By Industry Leaders
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #0f172a 0%, #475569 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Join 10,000+ Teams Worldwide
          </Typography>
        </Box>

        <Box
          sx={{
            position: 'relative',
            width: '100%',
            overflow: 'hidden',
            py: 2,
            '&::before, &::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: '100px',
              zIndex: 2,
            },
            '&::before': {
              left: 0,
              background: 'linear-gradient(90deg, #f8fafc 0%, transparent 100%)',
            },
            '&::after': {
              right: 0,
              background: 'linear-gradient(270deg, #f8fafc 0%, transparent 100%)',
            },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              gap: 4,
              animation: 'marquee 40s linear infinite',
              '&:hover': {
                animationPlayState: 'paused',
              },
            }}
          >
            {duplicatedCompanies.map((company, index) => (
              <Box
                key={`${company.name}-${index}`}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  px: 3,
                  py: 2,
                  borderRadius: 3,
                  background: 'white',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  border: '1px solid',
                  borderColor: alpha('#e2e8f0', 0.8),
                  minWidth: '200px',
                  flexShrink: 0,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
                    borderColor: alpha(company.color, 0.3),
                  },
                }}
              >
                <Avatar
                  sx={{
                    width: 40,
                    height: 40,
                    fontWeight: 'bold',
                    fontSize: '1rem',
                    background: `linear-gradient(135deg, ${company.color} 0%, ${alpha(company.color, 0.8)} 100%)`,
                    boxShadow: `0 4px 15px ${alpha(company.color, 0.3)}`,
                  }}
                >
                  {company.logo}
                </Avatar>
                <Box>
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 600,
                      color: '#1e293b',
                      fontSize: '0.9rem',
                    }}
                  >
                    {company.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#64748b',
                      fontSize: '0.7rem',
                    }}
                  >
                    Enterprise
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>

          <Box
            sx={{
              display: 'flex',
              gap: 4,
              animation: 'marquee 30s linear infinite',
              mt: 2,
              '&:hover': {
                animationPlayState: 'paused',
              },
            }}
          >
            {duplicatedCompanies.reverse().map((company, index) => (
              <Box
                key={`${company.name}-reverse-${index}`}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  px: 3,
                  py: 2,
                  borderRadius: 3,
                  background: 'white',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  border: '1px solid',
                  borderColor: alpha('#e2e8f0', 0.8),
                  minWidth: '200px',
                  flexShrink: 0,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
                    borderColor: alpha(company.color, 0.3),
                  },
                }}
              >
                <Avatar
                  sx={{
                    width: 40,
                    height: 40,
                    fontWeight: 'bold',
                    fontSize: '1rem',
                    background: `linear-gradient(135deg, ${company.color} 0%, ${alpha(company.color, 0.8)} 100%)`,
                    boxShadow: `0 4px 15px ${alpha(company.color, 0.3)}`,
                  }}
                >
                  {company.logo}
                </Avatar>
                <Box>
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 600,
                      color: '#1e293b',
                      fontSize: '0.9rem',
                    }}
                  >
                    {company.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#64748b',
                      fontSize: '0.7rem',
                    }}
                  >
                    Partner
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 6,
            mt: 8,
            pt: 6,
            borderTop: `1px solid ${alpha('#e2e8f0', 0.5)}`,
            flexWrap: 'wrap',
          }}
        >
          {[
            { value: '10K+', label: 'Active Teams', color: '#3b82f6' },
            { value: '98%', label: 'Satisfaction', color: '#10b981' },
            { value: '4.9/5', label: 'Rating', color: '#f59e0b' },
            { value: '24/7', label: 'Support', color: '#8b5cf6' },
          ].map((stat, index) => (
            <Box
              key={stat.label}
              sx={{
                textAlign: 'center',
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  background: `linear-gradient(135deg, ${stat.color} 0%, ${alpha(stat.color, 0.8)} 100%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  mb: 1,
                }}
              >
                {stat.value}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: '#64748b',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                }}
              >
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography
            variant="body1"
            sx={{
              color: '#475569',
              mb: 3,
              maxWidth: 500,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Join thousands of forward-thinking companies that trust Nexus to power their team collaboration.
          </Typography>
        </Box>
      </Container>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </Box>
  );
};

export default TrustBar;