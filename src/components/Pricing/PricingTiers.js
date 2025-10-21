import React from 'react';
import { Grid, Card, CardContent, Typography, Button, List, ListItem, ListItemIcon, ListItemText, Box, alpha } from '@mui/material';
import { Check as CheckIcon, Star as StarIcon, Bolt as BoltIcon } from '@mui/icons-material';

const PricingTiers = () => {
  const plans = [
    {
      name: 'Starter',
      price: '$19',
      period: 'per month',
      description: 'Perfect for small teams getting started with basic project management',
      gradient: 'linear-gradient(135deg, #64748b 0%, #475569 100%)',
      color: '#64748b',
      features: [
        'Up to 5 team members',
        '10GB secure storage',
        'Basic project boards',
        'Email support',
        'Standard security',
        'Basic analytics'
      ],
      buttonText: 'Start Free Trial',
      buttonVariant: 'outlined',
      highlighted: false,
      popular: false
    },
    {
      name: 'Professional',
      price: '$49',
      period: 'per month',
      description: 'Everything growing teams need to scale their operations',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
      color: '#3b82f6',
      features: [
        'Up to 25 team members',
        '100GB secure storage',
        'Advanced analytics & AI insights',
        'Priority support',
        'Custom fields & workflows',
        'API access (limited)',
        'Advanced security features',
        'SLA: 99.5% uptime'
      ],
      buttonText: 'Try Pro Free',
      buttonVariant: 'contained',
      highlighted: true,
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$99',
      period: 'per month',
      description: 'For large organizations with complex security and compliance needs',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      color: '#8b5cf6',
      features: [
        'Unlimited team members',
        '1TB+ secure storage',
        'Custom AI analytics',
        '24/7 phone & chat support',
        'SAML SSO & advanced RBAC',
        'Full API access',
        'Custom onboarding',
        'Dedicated account manager',
        'SLA: 99.9% uptime'
      ],
      buttonText: 'Contact Sales',
      buttonVariant: 'outlined',
      highlighted: false,
      popular: false
    }
  ];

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
            FLEXIBLE PLANS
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
          Choose Your Plan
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
          Start with a 14-day free trial. No credit card required. Upgrade, downgrade, or cancel anytime.
        </Typography>
      </Box>

      <Grid container spacing={4} alignItems="stretch">
        {plans.map((plan, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card 
              sx={{ 
                height: '100%',
                background: 'white',
                borderRadius: 4,
                border: `2px solid ${plan.highlighted ? plan.color : alpha('#e2e8f0', 0.8)}`,
                position: 'relative',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                overflow: 'visible',
                '&:hover': {
                  transform: plan.highlighted ? 'translateY(-8px) scale(1.02)' : 'translateY(-4px)',
                  boxShadow: plan.highlighted 
                    ? `0 25px 50px -12px ${alpha(plan.color, 0.3)}`
                    : '0 20px 40px rgba(0, 0, 0, 0.15)',
                },
                ...(plan.highlighted && {
                  boxShadow: `0 20px 40px ${alpha(plan.color, 0.2)}`,
                })
              }}
            >
              {plan.popular && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: -16,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: plan.gradient,
                    color: 'white',
                    px: 4,
                    py: 1,
                    borderRadius: 3,
                    fontSize: '0.875rem',
                    fontWeight: 'bold',
                    boxShadow: `0 8px 25px ${alpha(plan.color, 0.4)}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    zIndex: 2,
                  }}
                >
                  <StarIcon sx={{ fontSize: 16 }} />
                  MOST POPULAR
                </Box>
              )}
              <Box
                sx={{
                  height: 6,
                  background: plan.gradient,
                  borderTopLeftRadius: 4,
                  borderTopRightRadius: 4,
                }}
              />
              
              <CardContent sx={{ p: 4, height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Typography 
                  variant="h4" 
                  sx={{ 
                    fontWeight: 800,
                    background: plan.gradient,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                    mb: 1,
                    textAlign: 'center',
                  }}
                >
                  {plan.name}
                </Typography>
                
                <Box sx={{ textAlign: 'center', my: 3 }}>
                  <Typography 
                    variant="h2" 
                    sx={{ 
                      fontWeight: 800,
                      color: plan.color,
                      lineHeight: 1,
                      mb: 1,
                    }}
                  >
                    {plan.price}
                  </Typography>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      color: '#64748b',
                      fontWeight: 500,
                    }}
                  >
                    {plan.period}
                  </Typography>
                </Box>
                
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: '#64748b',
                    textAlign: 'center',
                    mb: 4,
                    lineHeight: 1.6,
                  }}
                >
                  {plan.description}
                </Typography>
                
                <Button 
                  variant={plan.buttonVariant}
                  fullWidth 
                  size="large"
                  sx={{ 
                    mb: 4,
                    py: 2,
                    borderRadius: 3,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    background: plan.buttonVariant === 'contained' ? plan.gradient : 'transparent',
                    color: plan.buttonVariant === 'contained' ? 'white' : plan.color,
                    borderColor: plan.color,
                    borderWidth: plan.buttonVariant === 'outlined' ? '2px' : '1px',
                    boxShadow: plan.buttonVariant === 'contained' ? `0 8px 25px ${alpha(plan.color, 0.3)}` : 'none',
                    '&:hover': {
                      background: plan.buttonVariant === 'contained' ? plan.gradient : alpha(plan.color, 0.1),
                      transform: 'translateY(-2px)',
                      boxShadow: plan.buttonVariant === 'contained' ? `0 12px 35px ${alpha(plan.color, 0.4)}` : `0 8px 25px ${alpha(plan.color, 0.2)}`,
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  {plan.buttonText}
                </Button>
                
                <List dense sx={{ flexGrow: 1 }}>
                  {plan.features.map((feature, featureIndex) => (
                    <ListItem 
                      key={featureIndex} 
                      sx={{ 
                        px: 0,
                        py: 1.5,
                        borderLeft: `3px solid transparent`,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          borderLeft: `3px solid ${plan.color}`,
                          backgroundColor: alpha(plan.color, 0.04),
                          borderRadius: 1,
                        },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <CheckIcon 
                          sx={{ 
                            color: plan.color,
                            fontSize: '1.25rem',
                          }} 
                        />
                      </ListItemIcon>
                      <ListItemText 
                        primary={feature}
                        primaryTypographyProps={{
                          variant: 'body2',
                          sx: {
                            color: '#475569',
                            fontWeight: 500,
                            lineHeight: 1.5,
                          }
                        }}
                      />
                    </ListItem>
                  ))}
                </List>

                <Typography
                  variant="caption"
                  sx={{
                    color: '#94a3b8',
                    textAlign: 'center',
                    mt: 3,
                    fontStyle: 'italic',
                  }}
                >
                  {plan.name === 'Enterprise' ? 'Custom pricing available' : '14-day free trial included'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ textAlign: 'center', mt: 6 }}>
        <Typography
          variant="body2"
          sx={{
            color: '#64748b',
            maxWidth: 500,
            mx: 'auto',
            lineHeight: 1.6,
          }}
        >
          💰 All plans include enterprise-grade security, regular updates, and access to our customer community.
          Need a custom solution? <strong>Contact our sales team</strong> for personalized pricing.
        </Typography>
      </Box>
    </Box>
  );
};

export default PricingTiers;