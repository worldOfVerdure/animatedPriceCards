import priceCards from './helpers/PriceCardData.ts';
import PriceCard from './PriceCard.tsx';
import { Container, Grid, Typography } from '@mui/material';

const PriceCards = () => {
  return (
    <Container
      component="section"
      maxWidth="xxl"
      sx={{ 
        bgcolor: 'background.default',
        py: { xs: 4, md: 5 },
        width: '100%'
      }}
    >
      <Typography sx={{ mb: 4, textAlign: 'center' }} variant="h2" >Pricing</Typography>
      <Grid container spacing={4} sx={{ width: '100%' }} >
        {priceCards.map( priceCard => (
          <PriceCard key={priceCard.title} {...priceCard} />
        ))}
      </Grid>
    </Container>
  );
}

export default PriceCards;
