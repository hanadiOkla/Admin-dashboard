import React from 'react'
import Geography from './Geography'
import { Box } from '@mui/material'
import Header from '../../components/Header'

const GeographyChart = () => {
    return (
        <Box>
            <Header title="Geography" subTitle="Simple Geography Chart" />

            <Geography />
        </Box>
    )
}

export default GeographyChart
