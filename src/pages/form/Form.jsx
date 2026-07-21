import { Alert, Box, Button, MenuItem, Snackbar, Stack, TextField } from '@mui/material'
import React from 'react'
import { useForm } from "react-hook-form"
import Header from '../../components/Header'

const regEmail =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const phoneRegExp = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const data = [
    {
        value: 'Admin',
        label: 'Admin',
    },
    {
        value: 'Manager',
        label: 'Manager',
    },
    {
        value: 'User',
        label: 'User',
    },

];

const Form = () => {

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()

    const handleClick = () => {
        setOpen(true);
    };

    const [open, setOpen] = React.useState(false);

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setOpen(false);
    };
    const onSubmit = () => {
        console.log('Doneeee')
        handleClick()
    }
    return (
        <Box
            onSubmit={handleSubmit(onSubmit)}
            component="form"
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 3
            }}
            noValidate
            autoComplete="off"
        >
            <Header title={'CREATE USER'} subTitle={'Create a New User Profile'}/>

            <Stack sx={{ gap: 2 }} direction={'row'}>
                <TextField
                    error={Boolean(errors.firstName)}
                    helperText={Boolean(errors.firstName) ? "This field is required min 3 Characters." : null}
                    {...register("firstName", { required: true, minLength: 3 })}
                    sx={{ flex: 1 }}
                    label="First Name"
                    variant="filled"
                />
                <TextField
                    error={Boolean(errors.lastName)}
                    helperText={Boolean(errors.lastName) ? "This field is required min 3 Characters." : null}
                    {...register("lastName", { required: true, minLength: 3 })}
                    sx={{ flex: 1 }}
                    label="Last Name"
                    variant="filled"
                />
            </Stack>


            <TextField
                error={Boolean(errors.email)}
                helperText={Boolean(errors.email) ? "Please provide a valid email address." : null}
                {...register("email", { required: true, pattern: regEmail })}
                label="Email"
                variant="filled"
            />
            <TextField
                error={Boolean(errors.contactNumber)}
                helperText={Boolean(errors.contactNumber) ? "Please provide a valid contact number." : null}
                {...register("contactNumber", { required: true, pattern: phoneRegExp })}
                label="Contact Number"
                variant="filled"
            />
            <TextField label="Address 1" variant="filled" />
            <TextField label="Address 2" variant="filled" />
            <TextField variant="filled"
                id="outlined-select-currency"
                select
                label="Role"
                defaultValue="User"
            >
                {data.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </TextField>
            <Box sx={{ textAlign: 'right' }}>
                <Button type='submit' sx={{ textTransform: 'capotalize' }} variant='contained'>
                    Create New user
                </Button>

                <Snackbar anchorOrigin={{ vertical:'top', horizontal:'right' }} open={open} autoHideDuration={3000} onClose={handleClose}>
                    
                    <Alert
                        onClose={handleClose}
                        severity="success"
                        variant="filled"
                        sx={{ width: '100%' }}
                    >
                        Account created successfully...
                    </Alert>
                </Snackbar>
            </Box>
        </Box>
    )
}

export default Form
