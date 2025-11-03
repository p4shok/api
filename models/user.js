class User {
    constructor(id, name, email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }

    static validate(data) {
        return data.name && typeof data.name === 'string'
            && data.email && typeof data.email === 'string';
    }
}

module.exports = User;