const userRepo = require('../repositories/UserRepo');
const User = require('../models/user');

class UserController {
    getAll(req, res) {
        res.json(userRepo.getAll());
    }

    getById(req, res) {
        const id = parseInt(req.params.id);
        const user = userRepo.getById(id);
        if(!user) return res.status(404).json({error: 'Пользователь не найден'});
        res.json(user);
    }

    create(req, res) {
        if(!User.validate(req.body)) {
            return res.status(404).json({error: 'Некорректные данные пользователя'});
        }
        const newUser = userRepo.create(req.body);
        res.status(201).json(newUser);
    }

    delete(req, res) {
        const id = parseInt(req.params.id);
        const deleted = userRepo.delete(id);
        if(!deleted) return res.status(404).json({error: 'Пользователь не найден'});
        res.status(204).send();
    }
}

module.exports = UserController;