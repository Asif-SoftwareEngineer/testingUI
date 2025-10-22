import React from 'react';
import { Box, Typography, Container, Grid, Card, CardContent, CardMedia } from '@mui/material';

import prodImage from '../../assets/Images/ym_token.jpg';

const Product = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Typography variant="h2" component="h1" align="center" gutterBottom>
        YAM Token
      </Typography>

      {/* Product Image */}
      <Box sx={{ my: 4, textAlign: 'center' }}>
        <img 
          src={prodImage} 
          alt="YAM Token"
          style={{ maxWidth: '100%', height: 'auto', maxHeight: '400px' }}
        />
      </Box>

      {/* Product Description */}
      <Typography variant="h5" component="div" align="center" sx={{ my: 4 }}>
        YAM Token is a revolutionary cryptocurrency that combines security, 
        speed, and sustainability in one powerful package.
      </Typography>

      {/* Features */}
      <Grid container spacing={4} sx={{ my: 4 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Secure Transactions
              </Typography>
              <Typography>
                Advanced encryption and blockchain technology ensure your transactions are always secure.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Lightning Fast
              </Typography>
              <Typography>
                Experience near-instant transactions with our optimized network.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Eco-Friendly
              </Typography>
              <Typography>
                Our proof-of-stake consensus mechanism minimizes environmental impact.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Footer */}
      <Box sx={{ 
        mt: 8, 
        py: 3, 
        borderTop: 1, 
        borderColor: 'divider',
        textAlign: 'center' 
      }}>
        <Typography variant="h6" gutterBottom>
          Contact Us
        </Typography>
        <Typography>
          Email: contact@yamtoken.com
        </Typography>
        <Typography>
          Phone: +1 (555) 123-4567
        </Typography>
      </Box>
    </Container>
  );
};

export default Product;