import React from 'react';

import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export type CustomKeyValueInfo = { key: string; value: string | React.ReactNode };

const CustomKeyValueDisplay = (props: { keyValueData: CustomKeyValueInfo[] }) => {
    const { keyValueData } = props;

    return (
        <Box className="key-value-layout" style={{ marginTop: '5px' }}>
            {keyValueData.map((kv) => (
                <Typography
                    variant="body2"
                    className="key-value-row"
                    key={kv.key.replaceAll(' ', '-').toLowerCase()}
                >
                    <span className={'text-normal key-value-label'}>{kv.key}</span>
                    <span>{kv.value}</span>
                </Typography>
            ))}
        </Box>
    );
};

export default CustomKeyValueDisplay;
