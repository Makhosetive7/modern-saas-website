import React from 'react';
import { Box } from '@mui/material';
import Header from '../components/Layout/Header';
import Hero from '../components/Home/Hero';
import TrustBar from '../components/Home/TrustBar';
import Features from '../components/Home/Features';
import Footer from '../components/Layout/Footer';
import Testimonials from '../components/Home/Testimonials';

const HomePage = () => {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Header />
      <Hero />
      <TrustBar />
      <Features />
      <Testimonials/>
      <Footer />
    </Box>
  );
};

export default HomePage;