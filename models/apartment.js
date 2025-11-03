class Apartment {
    constructor(id, address, price, rooms, userId) {
        this.id = id;
        this.address = address;
        this.price = price;
        this.rooms = rooms;
        this.userId = id;
    }

    static validate(data) {
        return data.address && typeof data.address === 'string'
            && typeof data.price === 'number' && data.price > 0
            && Number.isInteger(data.rooms) && data.rooms > 0
            && typeof data.userId === 'number';
    }
}

module.exports = Apartment;