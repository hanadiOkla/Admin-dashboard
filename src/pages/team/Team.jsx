// @ts-nocheck
import { DataGrid } from '@mui/x-data-grid'
import React from 'react'
import { rows } from './data'
import { useTheme } from '@emotion/react'
import { Box, Typography } from '@mui/material'
import { AdminPanelSettingsOutlined, LockOpenOutlined, SecurityOutlined } from '@mui/icons-material'
import Header from '../../components/Header'




const Team = () => {
    const theme = useTheme()

    const columns = [
        { field: 'id', headerName: 'ID', align: 'center', headerAlign: 'center', flex: 1 },
        { field: 'name', headerName: 'name', align: 'center', headerAlign: 'center', flex: 1 },
        { field: 'email', headerName: 'email', align: 'center', headerAlign: 'center', flex: 1 },
        { field: 'age', headerName: 'age', align: 'center', headerAlign: 'center', flex: 1 },
        { field: 'phone', headerName: 'phone', align: 'center', headerAlign: 'center', flex: 1 },
        {
            field: 'access', headerName: 'access', align: 'center', headerAlign: 'center', flex: 1
            , renderCell: ({ row: { access } }) => {
                return (
                    <Box sx={{
                        p: '5px',
                        width: '99px',
                        borderRadius: '3px',
                        textAlign: 'center',
                        display: 'flex',
                        justifyContent: 'space-evenly',
                        margin: '10px',
                        backgroundColor:
                            access === 'Admin' ? theme.palette.primary.dark
                                : access === 'Manager' ? theme.palette.secondary.dark
                                    : '#3da58a'
                    }}>
                        {access === 'Admin' && (<AdminPanelSettingsOutlined sx={{ color: '#fff' }} fontSize='small' />)}
                        {access === 'Manager' && (<SecurityOutlined sx={{ color: '#fff' }} fontSize='small' />)}
                        {access === 'User' && (<LockOpenOutlined sx={{ color: '#fff' }} fontSize='small' />)}

                        <Typography sx={{ fontSize: '13px', color: '#fff' }} >{access}</Typography>
                    </Box>
                )
            }
        },
    ];
    return (
        <Box sx={{ height: 600, width: '98%', mx: 'auto' }}>
            <Header title={'TEAM'} subTitle={'Managing the Them Members'}/>

            <DataGrid
                rows={rows}
                // @ts-ignore
                columns={columns}
            />
        </Box>
    )
}

export default Team
