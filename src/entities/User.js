class User {
    constructor({ id, name, email, password, avatar }) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password; 
        this.avatar = avatar;
    }
}

module.exports = User;