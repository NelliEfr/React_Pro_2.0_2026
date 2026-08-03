import { Box, Button, Typography, type ButtonOwnProps } from '@mui/material';
import { Modal } from '@zh2s/my-modal';
import { toastObserver } from '@zh2s/my-toast';
import { useState, type FC } from 'react';
import { toast } from 'react-toastify';

const BUTTON_VARIANT: ButtonOwnProps['variant'] = 'contained';

export const Main: FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toastHandler = (type: 'success' | 'error', text: string) => {
        toast[type](text);
    };

    const myToastHandler = (type: 'success' | 'error', title: string) => {
        toastObserver.notify({ type, title });
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography sx={{ mb: 4 }}>Main page</Typography>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                <Button onClick={() => toastHandler('success', 'Success')} variant={BUTTON_VARIANT} color="success">
                    Open Success Toast
                </Button>
                <Button onClick={() => toastHandler('error', 'Error')} variant={BUTTON_VARIANT} color="error">
                    Open Error Toast
                </Button>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                <Button onClick={() => myToastHandler('success', 'Success')} variant={BUTTON_VARIANT} color="success">
                    Open My Success Toast
                </Button>
                <Button onClick={() => myToastHandler('error', 'Error')} variant={BUTTON_VARIANT} color="error">
                    Open My Error Toast
                </Button>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                <Button onClick={() => setIsOpen(true)} variant={BUTTON_VARIANT} color="info">
                    Open My Modal
                </Button>
            </Box>

            <Modal
                isOpen={isOpen}
                title={'My custom modal'}
                body={
                    <Button
                        sx={{ mr: 2 }}
                        onClick={() => myToastHandler('success', 'From modal')}
                        variant="contained"
                        color="success"
                    >
                        Open MyToast
                    </Button>
                }
                closeHandler={() => setIsOpen(false)}
            />
        </Box>
    );
};
