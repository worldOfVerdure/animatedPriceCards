import { Button, Typography } from '@mui/material';
import type { PriceCardBtnData as PriceCardBtnProps } from '../helpers/priceCardBtnType.ts';

const PriceCardBtn = ({ text, link, gradient } : PriceCardBtnProps) => {
  return (
    <Button
      component="a"
      href={link}
      rel="noopener noreferrer"
      size="large"
      sx={{
        backgroundImage: gradient,
        color: '#fff'
      }}
      target="_blank"
    >
      <Typography component="span" variant="btnContained">{text}</Typography>
    </Button>
  );
}

export default PriceCardBtn;
