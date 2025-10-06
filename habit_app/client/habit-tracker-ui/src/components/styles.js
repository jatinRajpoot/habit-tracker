import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';

export const StyledButton = styled(Button)({
    background: "black",
    borderRadius: 3,
    border: '1px solid white',
    color: 'white',
    height: 36,
    padding: '10px 10px',
    textTransform: 'capitalize',
});

export const StyledDrawer = styled(Drawer)({
    '& .MuiDrawer-paper': {
        background:"black",
    },
});