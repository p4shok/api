const User = require('../models/user');

let users = [
    {id: 1, name: 'Tom', email: 'tom@example.com'},
    {id: 2, name: 'John', email: 'john@mail.com'}
];

let nextId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;

class UserRepo {
    getAll() {
        return[...users];
    }

    getById(id) {
        return users.find(u => u.id === id) || null;
    }

    create(data) {
        const user = new User(nextId++, data.name, data.email);
        users.push(user);
        return user;
    }

    deleteById(id) {
        const index = users.findIndex(u => u.id === id);

        if(index === -1) return false;

        users.splice(index, 1);
        return true;
    }

    exists(id) {
        return users.some(u => u.id === id);
    }
}

module.exports = UserRepo;