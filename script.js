function handleLogin(event) {
    event.preventDefault();

    //get input values
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    //clear previous errors and success messages
    document.getElementById('usernameError').style.display = 'none';
    document.getElementById('passwordError').style.display = 'none';
    document.getElementById('successMessage').style.display = 'none';

    //validation
    let isValid = true;

    //validate username
    if (username === '') {
        document.getElementById('usernameError').textContent = 'Username is required';
        document.getElementById('usernameError').style.display = 'block';
        isValid = false;
    }

    //validate password 
    if (password === '') {
        document.getElementById('passwordError').textContent = 'Password is required';
        document.getElementById('passwordError').style.display = 'block';
        isValid = false;
    }
    else if (password.length < 8) {
        document.getElementById('passwordError').textContent = 'Password must be at least 8 characters';
        document.getElementById('passwordError').style.display = 'block';
        isValid = false;
    }

    //if valid, display success message
    if (isValid) {
        console.log('Login attempt:', { username, password });
        document.getElementById('successMessage').style.display = 'block';
        document.getElementById('loginForm').reset();
    }
}