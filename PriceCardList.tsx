import { Box, List, ListItem, ListItemText } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

type PriceCardListProps = {
  listItems: string[];
}

const PriceCardList = ({ listItems }: PriceCardListProps) => {
  return (
    <Box sx={{ mb: 4, mx:'auto', width: 'fit-content'}} >
      <List>
        {listItems.map( listItem => (
          <ListItem
            key={listItem}
            sx={{width:'fit-content'}}
          >
            <CheckCircleIcon
              sx={{
                color: 'success.main',
                fontSize: '2.4rem',
                mr: 1
              }}
            />
            <ListItemText
              primary={listItem}
              slotProps={{
                primary: {
                sx: { textAlign: 'left' },
                variant: 'navItemCard'
                }
              }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default PriceCardList;
