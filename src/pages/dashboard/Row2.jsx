import { Box, IconButton, Paper, Stack, Typography, useTheme } from '@mui/material'
import Line from '../../pages/lineChart/Line'
import React from 'react'
import { DownloadOutlined } from '@mui/icons-material'
import { Transactions } from './data.js'

const Row2 = () => {
    const theme = useTheme()
    return (
        <Stack direction={'row'} flexWrap={'wrap'} gap={1.5} mt={2}>
            <Paper sx={{
                // maxWidth: 900,
                flexGrow: 1,
                minWidth:'400px',
                flex:2
            }}>
                <Stack 
                    alignItems={'center'} 
                    direction={'row'} 
                    flexWrap={'wrap'} 
                    // gap={1} mt={3} 
                    justifyContent={"space-between"}
                >
                    <Box>
                        <Typography
                            color={theme.palette.secondary.main}
                            mb={1}
                            mt={2}
                            ml={4}
                            variant='h6'
                            fontWeight={"bold"}
                        >
                            Revenue Genrated
                        </Typography>
                        <Typography variant='body2' ml={4}>
                            $59,342,32
                        </Typography>
                    </Box>
                    <Box>
                        <IconButton sx={{ mr: 3 }}>
                            <DownloadOutlined />
                        </IconButton>
                    </Box>
                </Stack>
                <Line isDashboard={true} />
            </Paper>
            <Box sx={{
                overflow: 'auto',
                minWidth: '280px',
                maxHeight: 380,
                flexGrow: 1,
                flex:1
            }}>
                <Paper>
                    <Typography
                        color={theme.palette.secondary.main}
                        fontWeight={'bold'}
                        p={1.2}
                        variant='h6'
                    >
                        Recent Transactions
                    </Typography>
                </Paper>

                {Transactions.map((item) => {
                    return (
                        <Paper
                            sx={{
                                mt: 1,
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}
                        >
                            <Box p={1.2}>
                                <Typography variant='body1' fontWeight={'600'}>
                                    {item.txId}
                                </Typography>
                                <Typography variant='body2' >
                                    {item.user}

                                </Typography>
                            </Box>
                            <Typography variant='body1' >
                                {item.date}
                            </Typography>
                            <Typography
                                borderRadius={1.4}
                                width={0.11}
                                p={1}
                                bgcolor={theme.palette.error.main}
                                color={theme.palette.getContrastText(theme.palette.error.main)}
                                variant='body2'
                            >
                                ${item.cost}
                            </Typography>

                        </Paper>
                    )
                })}
            </Box>
        </Stack>
    )
}

export default Row2
