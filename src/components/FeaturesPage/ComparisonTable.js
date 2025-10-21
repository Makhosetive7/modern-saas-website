import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Box, Chip, alpha, Button } from '@mui/material';
import { Check as CheckIcon, Close as CloseIcon, Star as StarIcon, Bolt as BoltIcon } from '@mui/icons-material';

const ComparisonTable = () => {
  const plans = {
    core: {
      name: 'Core',
      price: '$19',
      period: 'per month',
      description: 'Perfect for small teams',
      gradient: 'linear-gradient(135deg, #64748b 0%, #475569 100%)',
      color: '#64748b',
      popular: false
    },
    pro: {
      name: 'Pro',
      price: '$49',
      period: 'per month',
      description: 'Everything growing teams need',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
      color: '#3b82f6',
      popular: true
    },
    enterprise: {
      name: 'Enterprise',
      price: '$99',
      period: 'per month',
      description: 'For large organizations',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      color: '#8b5cf6',
      popular: false
    }
  };

  const features = [
    { name: 'Unlimited Projects', core: true, pro: true, enterprise: true },
    { name: 'Team Members', core: 'Up to 5', pro: 'Up to 25', enterprise: 'Unlimited' },
    { name: 'Storage Space', core: '10GB', pro: '100GB', enterprise: '1TB +' },
    { name: 'Advanced Analytics', core: false, pro: true, enterprise: true },
    { name: 'AI-Powered Insights', core: false, pro: true, enterprise: true },
    { name: 'Custom Fields & Workflows', core: false, pro: true, enterprise: true },
    { name: 'API Access', core: false, pro: 'Limited', enterprise: 'Full Access' },
    { name: 'Priority Support', core: false, pro: 'Business Hours', enterprise: '24/7' },
    { name: 'SAML SSO', core: false, pro: false, enterprise: true },
    { name: 'Custom Onboarding', core: false, pro: false, enterprise: true },
    { name: 'Dedicated Account Manager', core: false, pro: false, enterprise: true },
    { name: 'Advanced Security Controls', core: false, pro: false, enterprise: true },
  ];

  const renderFeatureValue = (value, planColor) => {
    if (value === true) {
      return <CheckIcon sx={{ color: planColor, fontSize: '1.5rem' }} />;
    }
    if (value === false) {
      return <CloseIcon sx={{ color: '#94a3b8', fontSize: '1.25rem' }} />;
    }
    return (
      <Typography 
        variant="body2" 
        sx={{ 
          fontWeight: 600,
          color: planColor,
          fontSize: '0.875rem'
        }}
      >
        {value}
      </Typography>
    );
  };

  return (
    <Box sx={{ mb: 12 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 8 }}>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1,
            backgroundColor: alpha('#f59e0b', 0.1),
            color: '#f59e0b',
            px: 3,
            py: 1,
            borderRadius: 2,
            border: `1px solid ${alpha('#f59e0b', 0.2)}`,
            mb: 3,
          }}
        >
          <BoltIcon sx={{ fontSize: 20 }} />
          <Typography variant="caption" fontWeight="bold" letterSpacing={1}>
            COMPARE PLANS
          </Typography>
        </Box>
        
        <Typography
          variant="h3"
          sx={{
            fontWeight: 800,
            fontSize: { xs: '2.25rem', md: '3rem' },
            background: 'linear-gradient(135deg, #0f172a 0%, #475569 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            mb: 3,
          }}
        >
          Choose Your Perfect Plan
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
          Select the plan that grows with your team. All plans include a 14-day free trial 
          with full access to all features.
        </Typography>
      </Box>

      <TableContainer 
        component={Paper} 
        elevation={0} 
        sx={{ 
          border: `1px solid ${alpha('#e2e8f0', 0.8)}`,
          borderRadius: 4,
          overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
        }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: '#f8fafc' }}>
              <TableCell sx={{ borderBottom: `2px solid ${alpha('#e2e8f0', 0.8)}` }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a' }}>
                  Feature Comparison
                </Typography>
              </TableCell>
              {Object.entries(plans).map(([key, plan]) => (
                <TableCell 
                  key={key}
                  align="center"
                  sx={{ 
                    borderBottom: `2px solid ${alpha('#e2e8f0', 0.8)}`,
                    position: 'relative',
                    background: plan.popular ? alpha(plan.color, 0.05) : 'transparent',
                    borderLeft: plan.popular ? `4px solid ${plan.color}` : 'none',
                  }}
                >
                  <Box sx={{ py: 2 }}>
                    {plan.popular && (
                      <Chip 
                        icon={<StarIcon />}
                        label="Most Popular"
                        size="small"
                        sx={{
                          background: plan.gradient,
                          color: 'white',
                          fontWeight: 'bold',
                          mb: 2,
                          '& .MuiChip-icon': { color: 'white' }
                        }}
                      />
                    )}
                    <Typography 
                      variant="h5" 
                      sx={{ 
                        fontWeight: 800,
                        background: plan.gradient,
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        color: 'transparent',
                        mb: 1,
                      }}
                    >
                      {plan.name}
                    </Typography>
                    <Box sx={{ mb: 1 }}>
                      <Typography variant="h4" sx={{ fontWeight: 800, color: plan.color }}>
                        {plan.price}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
                        {plan.period}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: '#64748b', mb: 2 }}>
                      {plan.description}
                    </Typography>
                    <Button
                      variant={plan.popular ? "contained" : "outlined"}
                      size="small"
                      sx={{
                        background: plan.popular ? plan.gradient : 'transparent',
                        color: plan.popular ? 'white' : plan.color,
                        borderColor: plan.color,
                        borderRadius: 2,
                        fontWeight: 600,
                        textTransform: 'none',
                        px: 3,
                        '&:hover': {
                          background: plan.popular ? plan.gradient : alpha(plan.color, 0.1),
                          transform: 'translateY(-1px)',
                          boxShadow: plan.popular ? `0 8px 25px ${alpha(plan.color, 0.3)}` : 'none',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      Start Free Trial
                    </Button>
                  </Box>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {features.map((feature, index) => (
              <TableRow 
                key={feature.name}
                sx={{ 
                  '&:nth-of-type(even)': { bgcolor: '#f8fafc' },
                  '&:hover': {
                    bgcolor: alpha('#3b82f6', 0.02),
                  },
                  transition: 'background-color 0.2s ease',
                }}
              >
                <TableCell 
                  component="th" 
                  scope="row" 
                  sx={{ 
                    borderBottom: `1px solid ${alpha('#e2e8f0', 0.5)}`,
                    fontWeight: 600,
                    color: '#1e293b',
                    fontSize: '0.9rem',
                  }}
                >
                  {feature.name}
                </TableCell>
                {Object.entries(plans).map(([key, plan]) => (
                  <TableCell 
                    key={key}
                    align="center"
                    sx={{ 
                      borderBottom: `1px solid ${alpha('#e2e8f0', 0.5)}`,
                      background: plan.popular ? alpha(plan.color, 0.02) : 'transparent',
                      borderLeft: plan.popular ? `4px solid ${plan.color}` : 'none',
                    }}
                  >
                    {renderFeatureValue(feature[key], plan.color)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ textAlign: 'center', mt: 6 }}>
        <Typography
          variant="body1"
          sx={{
            color: '#64748b',
            mb: 3,
            fontStyle: 'italic',
          }}
        >
          All plans include a 14-day free trial • No credit card required • Cancel anytime
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            sx={{
              borderColor: '#3b82f6',
              color: '#3b82f6',
              fontWeight: 600,
              textTransform: 'none',
              px: 4,
              py: 1.5,
              borderRadius: 2,
              '&:hover': {
                backgroundColor: alpha('#3b82f6', 0.1),
                transform: 'translateY(-1px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            📞 Schedule a Demo
          </Button>
          <Button
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              fontWeight: 600,
              textTransform: 'none',
              px: 4,
              py: 1.5,
              borderRadius: 2,
              boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                boxShadow: '0 12px 35px rgba(16, 185, 129, 0.4)',
                transform: 'translateY(-1px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            💬 Chat with Sales
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ComparisonTable;