    import { login, signUp } from '@app/api/auth.api';

    const loginPayload = {
        email: 'example@example.com',
        password: 'password123'
    };

    login(loginPayload)
        .then(response => {
            console.log(response.token);
            console.log(response.user);
        })
        .catch(error => {
            console.error(error);
        });

    const signUpData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'johndoe@example.com',
        password: 'password123'
    };

    signUp(signUpData)
        .then(response => {
            console.log(response.token);
            console.log(response.user);
        })
        .catch(error => {
            console.error(error);
        });