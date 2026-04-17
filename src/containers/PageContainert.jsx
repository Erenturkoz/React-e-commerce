import React from 'react'
import Container from '@mui/material/Container';

function PageContainert({ children }) {
    return (
        <Container maxWidth="lg">
            {children}
        </Container>
    )
}

export default PageContainert