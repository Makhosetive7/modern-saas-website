import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
  Container,
  alpha,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import { Menu as MenuIcon, Close as CloseIcon, Lock as LockIcon } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signInModalOpen, setSignInModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { text: 'Features', path: '/features' },
    { text: 'Pricing', path: '/pricing' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSignInClick = () => {
    setSignInModalOpen(true);
  };

  const handleCloseSignInModal = () => {
    setSignInModalOpen(false);
  };

  const drawer = (
    <Box sx={{ 
      width: 280, 
      height: '100%',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
    }}>
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography
          variant="h6"
          sx={{ 
            fontWeight: 'bold',
            color: 'white',
            cursor: 'pointer'
          }}
          onClick={() => { navigate('/'); setMobileOpen(false); }}
        >
          Nexus
        </Typography>
        <IconButton
          onClick={handleDrawerToggle}
          sx={{ color: 'white' }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
      
      <List sx={{ px: 2, mt: 2 }}>
        {menuItems.map((item) => (
          <ListItem 
            key={item.text} 
            disablePadding
            sx={{ 
              mb: 1,
              borderRadius: 1,
              backgroundColor: location.pathname === item.path ? alpha('#fff', 0.1) : 'transparent',
              '&:hover': {
                backgroundColor: alpha('#fff', 0.1),
              }
            }}
            onClick={() => { navigate(item.path); setMobileOpen(false); }}
          >
            <ListItemText 
              primary={item.text} 
              sx={{ 
                textAlign: 'left',
                '& .MuiListItemText-primary': {
                  color: 'white',
                  fontWeight: location.pathname === item.path ? 600 : 400,
                }
              }}
            />
          </ListItem>
        ))}
      </List>
      
      <Box sx={{ p: 2, mt: 2 }}>
        <Button
          variant="outlined"
          fullWidth
          sx={{ 
            mb: 2,
            borderColor: 'white',
            color: 'white',
            '&:hover': {
              borderColor: 'white',
              backgroundColor: alpha('#fff', 0.1),
            }
          }}
          onClick={handleSignInClick}
        >
          Sign In
        </Button>
        <Button
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: 'white',
            color: theme.palette.primary.main,
            fontWeight: 'bold',
            '&:hover': {
              backgroundColor: alpha('#fff', 0.9),
            }
          }}
        >
          Get Started Free
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar 
        position="fixed" 
        color="transparent" 
        elevation={scrolled ? 4 : 0}
        sx={{
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          backgroundColor: scrolled ? alpha('#ffffff', 0.9) : 'transparent',
          transition: 'all 0.3s ease',
          borderBottom: scrolled ? `1px solid ${alpha('#000', 0.1)}` : 'none',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ 
            justifyContent: 'space-between',
            py: scrolled ? 1 : 2,
            transition: 'all 0.3s ease',
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '0.875rem',
                }}
              >
                N
              </Box>
              <Typography
                variant="h6"
                sx={{ 
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
                onClick={() => navigate('/')}
              >
                Nexus
              </Typography>
            </Box>

            {!isMobile && (
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1,
              }}>
                {menuItems.map((item) => (
                  <Button
                    key={item.text}
                    color="inherit"
                    sx={{
                      color: location.pathname === item.path ? 'primary.main' : 'text.primary',
                      fontWeight: location.pathname === item.path ? 600 : 400,
                      position: 'relative',
                      '&:after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: '50%',
                        width: location.pathname === item.path ? '80%' : '0%',
                        height: '2px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        transition: 'all 0.3s ease',
                        transform: 'translateX(-50%)',
                      },
                      '&:hover': {
                        color: 'primary.main',
                        '&:after': {
                          width: '80%',
                        }
                      }
                    }}
                    onClick={() => navigate(item.path)}
                  >
                    {item.text}
                  </Button>
                ))}
              </Box>
            )}

            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Button
                  color="inherit"
                  sx={{
                    fontWeight: 500,
                    color: 'text.primary',
                    '&:hover': {
                      color: 'primary.main',
                    }
                  }}
                  onClick={handleSignInClick}
                >
                  Sign In
                </Button>
                <Button
                  variant="contained"
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: 3,
                    px: 3,
                    py: 1,
                    fontWeight: 'bold',
                    textTransform: 'none',
                    fontSize: '0.875rem',
                    boxShadow: '0 4px 14px 0 rgba(102, 126, 234, 0.3)',
                    '&:hover': {
                      boxShadow: '0 6px 20px 0 rgba(102, 126, 234, 0.4)',
                      transform: 'translateY(-1px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Get Started Free
                </Button>
              </Box>
            )}

            {isMobile && (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{
                  color: 'text.primary',
                }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: 280,
            border: 'none',
          },
        }}
      >
        {drawer}
      </Drawer>

      <Dialog
        open={signInModalOpen}
        onClose={handleCloseSignInModal}
        aria-labelledby="signin-modal-title"
        aria-describedby="signin-modal-description"
        PaperProps={{
          sx: {
            borderRadius: 4,
            background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          }
        }}
      >
        <DialogTitle 
          id="signin-modal-title"
          sx={{ 
            textAlign: 'center',
            pb: 2,
            position: 'relative',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              mb: 2,
            }}
          >
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              <LockIcon sx={{ fontSize: 32 }} />
            </Box>
          </Box>
          <Typography 
            variant="h4" 
            component="div"
            sx={{
              fontWeight: 800,
              background: 'linear-gradient(135deg, #0f172a 0%, #475569 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Authentication Required
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ px: 4, pb: 3 }}>
          <DialogContentText 
            id="signin-modal-description"
            sx={{ 
              textAlign: 'center',
              color: '#475569',
              fontSize: '1.1rem',
              lineHeight: 1.6,
              mb: 3,
            }}
          >
            <strong>Sign-in functionality is currently unavailable</strong> as this is a 
            demonstration website showcasing the Nexus platform's user interface and design.
          </DialogContentText>
          
          <Box
            sx={{
              backgroundColor: alpha('#f59e0b', 0.1),
              border: `1px solid ${alpha('#f59e0b', 0.3)}`,
              borderRadius: 3,
              p: 3,
              textAlign: 'center',
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: '#d97706',
                fontWeight: 600,
                mb: 1,
              }}
            >
              🚀 What You Can Do
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#92400e',
                lineHeight: 1.6,
              }}
            >
              • Explore all features and pricing plans<br/>
              • View interactive demos and examples<br/>
              • Learn about our platform capabilities<br/>
              • Contact us for a live demo
            </Typography>
          </Box>
          
          <Box
            sx={{
              backgroundColor: alpha('#3b82f6', 0.1),
              border: `1px solid ${alpha('#3b82f6', 0.3)}`,
              borderRadius: 3,
              p: 3,
              mt: 2,
              textAlign: 'center',
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: '#1d4ed8',
                fontWeight: 600,
                mb: 1,
              }}
            >
              💡 Interested in Nexus?
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#1e40af',
                lineHeight: 1.6,
              }}
            >
              This is a functional UI demonstration. For a fully operational version 
              with authentication and all features, please contact our sales team.
            </Typography>
          </Box>
        </DialogContent>
        
        <DialogActions sx={{ justifyContent: 'center', pb: 4, px: 4 }}>
          <Button
            onClick={handleCloseSignInModal}
            variant="contained"
            size="large"
            sx={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              borderRadius: 3,
              px: 4,
              py: 1.5,
              fontWeight: 600,
              textTransform: 'none',
              fontSize: '1rem',
              boxShadow: '0 8px 25px rgba(59, 130, 246, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
                boxShadow: '0 12px 35px rgba(59, 130, 246, 0.4)',
                transform: 'translateY(-1px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Got It - Continue Exploring
          </Button>
        </DialogActions>
      </Dialog>

      <Toolbar sx={{ 
        minHeight: { xs: scrolled ? '80px' : '100px', md: scrolled ? '80px' : '120px' },
        transition: 'all 0.3s ease',
      }} />
    </>
  );
};

export default Header;