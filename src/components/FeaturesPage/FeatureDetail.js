import React from 'react';
import { Grid, Typography, Box, Card, List, ListItem, ListItemIcon, ListItemText, Divider, alpha, IconButton } from '@mui/material';
import { CheckCircle as CheckIcon, ExpandMore as ExpandIcon, Bolt as BoltIcon } from '@mui/icons-material';
import { useState } from 'react';
import { Collapse } from '@mui/material';

const FeatureDetail = () => {
  const [expandedCategory, setExpandedCategory] = useState(0)

  const featureCategories = [
    {
      title: 'Project Management',
      icon: '📊',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
      color: '#3b82f6',
      features: [
        'Customizable project boards with drag & drop',
        'Task dependencies and critical path analysis',
        'Interactive Gantt chart views',
        'Milestone tracking with automated notifications',
        'Real-time progress reporting and insights'
      ]
    },
    {
      title: 'Team Collaboration',
      icon: '👥',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      color: '#8b5cf6',
      features: [
        'Real-time messaging with threaded conversations',
        'Secure file sharing with version control',
        'Comment threads with @mentions',
        'Smart notifications and reminders',
        'Shared team calendars and scheduling'
      ]
    },
    {
      title: 'AI Analytics',
      icon: '🤖',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: '#10b981',
      features: [
        'AI-powered predictive analytics',
        'Custom dashboards with smart widgets',
        'Automated burndown and velocity charts',
        'Time tracking with intelligent insights',
        'Exportable reports in multiple formats'
      ]
    },
    {
      title: 'Integrations & API',
      icon: '🔗',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      color: '#f59e0b',
      features: [
        'Slack, Teams, and Discord integration',
        'Google Workspace and Microsoft 365',
        'GitHub, GitLab, and Bitbucket sync',
        'Jira import and migration tools',
        'REST API with comprehensive documentation'
      ]
    },
    {
      title: 'Security & Compliance',
      icon: '🛡️',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      color: '#ef4444',
      features: [
        'Enterprise-grade encryption (AES-256)',
        'SOC 2 Type II and GDPR compliance',
        'Two-factor authentication and SSO',
        'Advanced audit logs and reporting',
        'Role-based access control (RBAC)'
      ]
    },
    {
      title: 'Automation',
      icon: '⚡',
      gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
      color: '#06b6d4',
      features: [
        'Custom workflow automation',
        'Smart task assignment and routing',
        'Automated status updates',
        'AI-powered deadline predictions',
        'Custom trigger and action system'
      ]
    }
  ];

  const handleExpandClick = (index) => {
    setExpandedCategory(expandedCategory === index ? null : index);
  };

  return (
    <Box sx={{ mb: 12 }}>
      <Box sx={{ textAlign: 'center', mb: 8 }}>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1,
            backgroundColor: alpha('#8b5cf6', 0.1),
            color: '#8b5cf6',
            px: 3,
            py: 1,
            borderRadius: 2,
            border: `1px solid ${alpha('#8b5cf6', 0.2)}`,
            mb: 3,
          }}
        >
          <BoltIcon sx={{ fontSize: 20 }} />
          <Typography variant="caption" fontWeight="bold" letterSpacing={1}>
            DEEP DIVE INTO FEATURES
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
          Explore Our Powerful Features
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
          Dive deep into the comprehensive suite of tools designed to streamline your workflow, 
          enhance collaboration, and drive exceptional results for your team.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {featureCategories.map((category, index) => (
          <Grid item xs={12} md={6} lg={4} key={index}>
            <Card 
              sx={{ 
                background: 'white',
                borderRadius: 4,
                border: `1px solid ${alpha('#e2e8f0', 0.8)}`,
                boxShadow: expandedCategory === index 
                  ? `0 25px 50px -12px ${alpha(category.color, 0.25)}`
                  : '0 4px 20px rgba(0, 0, 0, 0.08)',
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
                  background: category.gradient,
                },
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: `0 20px 40px ${alpha(category.color, 0.15)}`,
                  borderColor: alpha(category.color, 0.3),
                },
              }}
            >
              <Box 
                sx={{ 
                  p: 4,
                  cursor: 'pointer',
                  '&:hover .expand-icon': {
                    transform: 'scale(1.1)',
                  }
                }}
                onClick={() => handleExpandClick(index)}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: 3,
                        background: category.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                        boxShadow: `0 8px 25px ${alpha(category.color, 0.3)}`,
                      }}
                    >
                      {category.icon}
                    </Box>
                    <Typography 
                      variant="h5" 
                      sx={{ 
                        fontWeight: 700,
                        background: category.gradient,
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        color: 'transparent',
                      }}
                    >
                      {category.title}
                    </Typography>
                  </Box>
                  <IconButton 
                    size="small" 
                    className="expand-icon"
                    sx={{
                      color: category.color,
                      transition: 'all 0.3s ease',
                      transform: expandedCategory === index ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  >
                    <ExpandIcon />
                  </IconButton>
                </Box>

                <Collapse in={expandedCategory === index} timeout="auto" unmountOnExit>
                  <Divider sx={{ my: 3, borderColor: alpha(category.color, 0.2) }} />
                  <List dense sx={{ py: 0 }}>
                    {category.features.map((feature, featureIndex) => (
                      <ListItem 
                        key={featureIndex}
                        sx={{
                          px: 0,
                          py: 1.5,
                          borderLeft: `3px solid transparent`,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            borderLeft: `3px solid ${category.color}`,
                            backgroundColor: alpha(category.color, 0.04),
                            borderRadius: 1,
                          },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          <CheckIcon 
                            sx={{ 
                              color: category.color,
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
                </Collapse>

                {expandedCategory !== index && (
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#94a3b8',
                      fontStyle: 'italic',
                      display: 'block',
                      mt: 2,
                      textAlign: 'center',
                    }}
                  >
                    Click to expand features
                  </Typography>
                )}
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ textAlign: 'center', mt: 6 }}>
        <Typography
          variant="body2"
          sx={{
            color: '#64748b',
            fontStyle: 'italic',
            maxWidth: 500,
            mx: 'auto',
          }}
        >
          All features include enterprise-grade security, 24/7 support, and regular updates with new capabilities.
        </Typography>
      </Box>
    </Box>
  );
};

export default FeatureDetail;