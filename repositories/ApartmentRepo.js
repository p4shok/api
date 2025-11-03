const Apartment = require('../models/apartment');

let apartments = [
    new Apartment(1, 'Ул. Суворова 129', 1200, 4, 1),
    new Apartment(2, 'Ул. Пушкниа 15', 1300, 5, 2)
];

let nextId = apartments.length ? Math.max(...apartments.map(a => a.id)) + 1 : 1;

class ApartmentRepo {
    getAll(){
        return[...apartments];
    }

    getById(id) {
        return apartments.find(a => a.id === id) || null;
    }

    create(data) {
        const apt = new Apartment(nextId++, data.address, data.price, data.rooms, data.userId);
        apartments.push(apt);
        return apt;
    }

    update(id, data) {
        const index = apartments.findIndex(a => a.id === id);
        if(index === -1) return null;

        const update = new Apartment(
            id,
            data.address ?? apartments[index].address,
            date.price ?? apartments[index].price,
            data.rooms ?? apartments[index].rooms,
            data.userId ?? apartments[index].userId
        );
        apartments[index] = update;
        return update;
    }

    deleteById(id) {
        const index = apartments.findIndex(a => a.id === id);
        if(index === -1) return false;
        apartments.splice(index, 1);
        return true;
    }
}

module.exports = ApartmentRepo;