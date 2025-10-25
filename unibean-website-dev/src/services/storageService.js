import config from "../firebase/config";

const { storageKeys } = config

const storageService = {
    setAccessToken(token) {
        localStorage.setItem(storageKeys.ACCESS_KEY, token)
    },

    getAccessToken() {
        return localStorage.getItem(storageKeys.ACCESS_KEY);
    },

    removeAccessToken() {
        localStorage.removeItem(storageKeys.ACCESS_KEY);
    },

    getNameLogin() {
        return localStorage.getItem('name');
    },

    setNameLogin(name) {
        localStorage.setItem('name', name);
    },

    removeNameLogin() {
        localStorage.removeItem('name');
    },

    setLoginId(idLogin) {
        localStorage.setItem('id', idLogin);
    },

    getLoginId() {
        return localStorage.getItem('id');
    },

    removeLoginId() {
        localStorage.removeItem('id');
    },

    setAvatarLogin(avatarLogin) {
        localStorage.setItem('avatarLogin', avatarLogin);
    },

    getAvatarLogin() {
        return localStorage.getItem('avatarLogin');
    },

    removeAvatarLogin() {
        localStorage.removeItem('avatarLogin');
    },

    setRoleLogin(roleLogin) {
        localStorage.setItem('roleLogin', roleLogin);
    },

    getRoleLogin() {
        return localStorage.getItem('roleLogin');
    },

    removeRoleLogin() {
        localStorage.removeItem('roleLogin');
    },

    setFormRegister(formRegister) {
        localStorage.setItem('formRegister', JSON.stringify(formRegister));
    },

    getFormRegister() {
        const storedNewBrand = localStorage.getItem('formRegister');
        return JSON.parse(storedNewBrand);
    },

    removeFormRegister() {
        localStorage.removeItem('formRegister');
    }
}

export default storageService;