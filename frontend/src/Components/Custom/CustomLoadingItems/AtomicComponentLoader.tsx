import React from 'react';

import { Spinner } from 'react-bootstrap';

const AtomicComponentLoader = ({ size = 32 }: { size?: number }) => {
    return <Spinner style={{ width: `${size}px`, height: `${size}px`, color: '#158901' }} />;
};

export default AtomicComponentLoader;
