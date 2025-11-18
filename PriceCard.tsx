'use client';

import { Card, CardActions, CardContent, Grid, Stack, Typography } from '@mui/material';
import PriceCardBtn from './reuseables/PriceCardBtn.tsx';
import PriceCardData from './helpers/PriceCardClass.ts';
import PriceCardList from './PriceCardList.tsx';

type PriceCardProps = InstanceType<typeof PriceCardData>;

const PriceCard = ({
  title,
  description,
  listContent,
  price,
  baseColor,
  gradient,
  btns
}: PriceCardProps) => {
  return (
    <Grid size={{ xs: 12, lg: 4 }} sx={{ display: 'flex' }}>
      <Card
        sx={{ 
          bgcolor: '#FAFAFA',
          borderColor: `${baseColor}`,
          borderRadius: 4,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flexGrow: 1,
          maxWidth: {
            xs: '33.5rem',
            sm: '45rem',
            md: '49rem',
            xl: '51rem'
          },
          minWidth: {
            md: '35rem'
          },
          mx: 'auto',
          pb: 4,
          textAlign: 'center',
        }}
        variant="outlined"
      >
        <CardContent sx={{p: '0'}}>
          {/* Title */}
          <Typography
            component="h3"
            sx={{
              alignItems: 'center',
              backgroundImage: gradient,
              clipPath: 'polygon(0 0, 100% 0, 100% 80%, 0% 100%)',
              color: '#fff',
              display: 'flex',
              height: '10rem',
              justifyContent: 'center',
              mb: 4,
              width: '100%'
            }}
            variant="cardTitle"
          >
            {title}
          </Typography>
          {/* Price  */}
          <Typography
            component="p"
            sx={{ color: `${baseColor}`, mb: 5, textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)', }}
            variant="cardPrice"
          >
            {price}
          </Typography>
          {/* Description */}
          <Typography
            component="p"
            sx={{
              bgcolor: '#E8E8E8',
              borderLeft: `4px solid ${baseColor}`,
              borderRadius: 2,
              boxShadow: 1,
              color: 'text.primary',
              mb: 3,
              mx: 'auto',
              p: 2,
              width: '65%',
            }}
            variant="cardDescription"
          >
            {description}
          </Typography>
          <PriceCardList listItems={listContent} />
        </CardContent>
        <CardActions
          sx={{
            mx: 'auto',
            width: 'fit-content',
          }}
        >
          <Stack
            direction="row"
            spacing={5}
          >
            {btns.map((btn, i) => (
              <PriceCardBtn key={`${btn.text} Tier${i+1}`} {...btn} />
            ))}
          </Stack>
        </CardActions>
      </Card>
    </Grid>
  );
}

export default PriceCard;
