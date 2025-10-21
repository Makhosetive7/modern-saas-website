import React from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography, Box, Button, alpha } from '@mui/material';
import { ExpandMore as ExpandIcon, Help as HelpIcon, Email as EmailIcon, Chat as ChatIcon } from '@mui/icons-material';

const FAQ = () => {
  const faqs = [
    {
      question: 'Can I change plans or cancel my subscription at any time?',
      answer: 'Yes, you have complete flexibility. Upgrade, downgrade, or cancel your subscription anytime through your account settings. Plan changes take effect immediately, while cancellations apply at the end of your billing cycle. No hidden fees or complicated processes.',
      category: 'Billing'
    },
    {
      question: 'Is there a free trial available?',
      answer: 'Absolutely! All paid plans include a full-featured 14-day free trial. No credit card required to start. You\'ll have access to all features, and we\'ll remind you 3 days before your trial ends. Many of our customers see value within the first 48 hours.',
      category: 'Trial'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, Google Pay, and for annual Enterprise plans, we support bank transfers and purchase orders. All payments are processed securely through PCI-compliant systems.',
      category: 'Billing'
    },
    {
      question: 'How secure is my data with Nexus?',
      answer: 'Enterprise-grade security is our foundation. We use AES-256 encryption for data at rest and TLS 1.3 for data in transit. We\'re SOC 2 Type II compliant, GDPR-ready, and undergo regular third-party security audits. Your data privacy and security are our highest priorities.',
      category: 'Security'
    },
    {
      question: 'Do you offer discounts for non-profits or educational institutions?',
      answer: 'Yes! We offer a 50% discount for registered non-profit organizations and educational institutions. We also have special programs for startups and growing businesses. Contact our sales team with your documentation, and we\'ll get you set up within 24 hours.',
      category: 'Pricing'
    },
    {
      question: 'How quickly can I get my team set up and running?',
      answer: 'Most teams are fully operational within 30 minutes. Our intuitive interface and guided onboarding make adoption seamless. We also offer personalized setup sessions and comprehensive documentation to ensure your team hits the ground running.',
      category: 'Onboarding'
    },
    {
      question: 'What kind of customer support do you offer?',
      answer: 'All plans include email support with 24-hour response times. Pro and Enterprise plans include priority chat support and dedicated account management. Enterprise customers receive 24/7 phone support and a dedicated customer success manager.',
      category: 'Support'
    },
    {
      question: 'Can I import data from other project management tools?',
      answer: 'Yes! We provide seamless import tools for Jira, Trello, Asana, Monday.com, and many other platforms. Our migration specialists can help with large-scale data transfers for Enterprise customers to ensure zero downtime during transition.',
      category: 'Migration'
    }
  ];

  // Group FAQs by category
  const faqCategories = {
    'Billing & Pricing': faqs.filter(faq => ['Billing', 'Pricing'].includes(faq.category)),
    'Security & Compliance': faqs.filter(faq => faq.category === 'Security'),
    'Getting Started': faqs.filter(faq => ['Trial', 'Onboarding', 'Migration'].includes(faq.category)),
    'Support & Services': faqs.filter(faq => faq.category === 'Support')
  };

  return (
    <Box sx={{ mb: 8 }}>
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
          <HelpIcon sx={{ fontSize: 20 }} />
          <Typography variant="caption" fontWeight="bold" letterSpacing={1}>
            NEED HELP?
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
          Frequently Asked Questions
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
          Find quick answers to common questions about Nexus. Can't find what you're looking for? 
          Our support team is always ready to help.
        </Typography>
      </Box>

      {Object.entries(faqCategories).map(([category, categoryFaqs]) => (
        <Box key={category} sx={{ mb: 6 }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              mb: 3,
              pb: 1,
              borderBottom: `2px solid ${alpha('#e2e8f0', 0.8)}`,
            }}
          >
            {category}
          </Typography>
          
          <Box sx={{ maxWidth: 800, mx: 'auto' }}>
            {categoryFaqs.map((faq, index) => (
              <Accordion 
                key={index} 
                sx={{ 
                  mb: 2,
                  background: 'white',
                  borderRadius: 3,
                  border: `1px solid ${alpha('#e2e8f0', 0.8)}`,
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.04)',
                  overflow: 'hidden',
                  '&:before': { display: 'none' },
                  '&:hover': {
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                    borderColor: alpha('#3b82f6', 0.3),
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandIcon sx={{ color: '#3b82f6' }} />}
                  sx={{ 
                    py: 3,
                    px: 4,
                    '&:hover': { 
                      backgroundColor: alpha('#3b82f6', 0.02),
                    },
                    '& .MuiAccordionSummary-content': {
                      margin: 0,
                    }
                  }}
                >
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      fontWeight: 600,
                      color: '#1e293b',
                      fontSize: '1.1rem',
                      lineHeight: 1.4,
                    }}
                  >
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ py: 3, px: 4, backgroundColor: alpha('#f8fafc', 0.5) }}>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      color: '#475569',
                      lineHeight: 1.7,
                      fontSize: '1rem',
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Box>
      ))}

      <Box 
        sx={{ 
          textAlign: 'center', 
          mt: 8,
          p: 6,
          borderRadius: 4,
          background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
          border: `1px solid ${alpha('#e2e8f0', 0.8)}`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: -20,
            right: -20,
            width: '100px',
            height: '100px',
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
            filter: 'blur(20px)',
          }}
        />
        
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            background: 'linear-gradient(135deg, #0f172a 0%, #475569 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            mb: 2,
          }}
        >
          Still have questions?
        </Typography>
        
        <Typography
          variant="h6"
          sx={{
            color: '#64748b',
            mb: 4,
            maxWidth: 500,
            mx: 'auto',
            lineHeight: 1.6,
            fontWeight: 400,
          }}
        >
          Our dedicated support team is here to help you get the most out of Nexus. 
          We're committed to your success.
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            startIcon={<ChatIcon />}
            size="large"
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              fontSize: '1.1rem',
              fontWeight: 600,
              textTransform: 'none',
              boxShadow: '0 8px 25px rgba(59, 130, 246, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
                boxShadow: '0 12px 35px rgba(59, 130, 246, 0.4)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Live Chat Support
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<EmailIcon />}
            size="large"
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 3,
              borderColor: '#3b82f6',
              color: '#3b82f6',
              fontSize: '1.1rem',
              fontWeight: 600,
              textTransform: 'none',
              borderWidth: '2px',
              '&:hover': {
                backgroundColor: alpha('#3b82f6', 0.1),
                borderColor: '#2563eb',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Email Support
          </Button>
        </Box>
        
        <Typography
          variant="body2"
          sx={{
            color: '#94a3b8',
            mt: 3,
            fontStyle: 'italic',
          }}
        >
          Average response time: under 2 hours • Available Monday-Friday, 9AM-6PM EST
        </Typography>
      </Box>
    </Box>
  );
};

export default FAQ;