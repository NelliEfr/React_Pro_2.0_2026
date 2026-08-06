import { TextField, Typography } from '@mui/material';
import { useEffect, useEffectEvent, useState, type FC } from 'react';

export const UseEffectEvent: FC = () => {
    const [value, setValue] = useState('');

    const loggerCb = useEffectEvent((counter: number) => {
        console.log({ value, counter });
    });

    useEffect(() => {
        let counter = 0;

        const intervalId = setInterval(() => loggerCb(counter++), 1e3);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <>
            <Typography align="center" variant="h3" sx={{ mb: 2 }}>
                useEffectEvent
            </Typography>

            <div>
                <TextField
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="FIO"
                    id="outlined-basic"
                    label="FIO"
                    variant="outlined"
                />
            </div>
        </>
    );
};
