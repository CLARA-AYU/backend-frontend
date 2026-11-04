export function setError(inputElement, message) {
    const formGroup = inputElement.parentElement;
    const errorDisplay = formGroup.querySelector('.error-text');

    formGroup.classList.add('has-error');
    formGroup.classList.remove('has-success');
    
    if (errorDisplay) {
        errorDisplay.textContent = message;
    }
}

export function setSuccess(inputElement) {
    const formGroup = inputElement.parentElement;
    const errorDisplay = formGroup.querySelector('.error-text');

    formGroup.classList.add('has-success');
    formGroup.classList.remove('has-error');
    
    if (errorDisplay) {
        errorDisplay.textContent = '';
    }
}

export function validateAuthForm(usernameInput, emailInput, passwordInput, confirmPasswordInput) {
    let isValid = true;

    const usernameVal = usernameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const passwordVal = passwordInput.value.trim();
    const confirmPasswordVal = confirmPasswordInput.value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (usernameVal.length < 4) {
        setError(usernameInput, 'Username minimal 4 karakter!');
        isValid = false;
    } else {
        setSuccess(usernameInput);
    }

    if (!emailVal) {
        setError(emailInput, 'Email tidak boleh kosong!');
        isValid = false;
    } else if (!emailRegex.test(emailVal)) {
        setError(emailInput, 'Format email tidak valid (contoh: user@stikom.ac.id)!');
        isValid = false;
    } else {
        setSuccess(emailInput);
    }

    if (passwordVal.length < 6) {
        setError(passwordInput, 'Password minimal 6 karakter!');
        isValid = false;
    } else {
        setSuccess(passwordInput);
    }

    if (!confirmPasswordVal) {
        setError(confirmPasswordInput, 'Konfirmasi password wajib diisi!');
        isValid = false;
    } else if (confirmPasswordVal !== passwordVal) {
        setError(confirmPasswordInput, 'Konfirmasi password tidak cocok dengan password!');
        isValid = false;
    } else {
        setSuccess(confirmPasswordInput);
    }

    return isValid;
}

export function validateLahanForm(namaLahan, luasLahan, jenisTanaman, statusLahan) {
    let isValid = true;
    const errors = {
        namaLahan: '',
        luasLahan: '',
        jenisTanaman: '',
        statusLahan: ''
    };

    if (!namaLahan || namaLahan.trim() === '') {
        errors.namaLahan = 'Nama lahan tidak boleh kosong!';
        isValid = false;
    }

    if (!luasLahan || parseFloat(luasLahan) <= 0) {
        errors.luasLahan = 'Luas lahan harus berupa angka lebih dari 0!';
        isValid = false;
    }

    if (!jenisTanaman || jenisTanaman.trim() === '') {
        errors.jenisTanaman = 'Jenis tanaman tidak boleh kosong!';
        isValid = false;
    }

    if (!statusLahan) {
        errors.statusLahan = 'Pilih status lahan terlebih dahulu!';
        isValid = false;
    }

    return { isValid, errors };
}