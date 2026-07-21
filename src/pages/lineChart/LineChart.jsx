import React from 'react'
import Line from './Line'
import Header from '../../components/Header'
import { Box } from '@mui/material'


const LineChart = () => {
    return (
        <Box>
            <Header title="Line Chart" subTitle="Simple Line Chart" />

            <Line />
        </Box>
    )
}

export default LineChart
