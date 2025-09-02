export default class Team {
    constructor(name) {
        this.name = name;
        this.members = new Set();
    }

    add(character) {
        if (this.members.has(character)) {
            throw new Error("Персонаж уже существует");
        }
        this.members.add(character);
    }

    addAll(...characters) {
        characters.forEach((character) => this.add(character));
    }

    toArray() {
        return [...this.members];
    }

    *[Symbol.iterator]() {
        for (const member of this.members) {
            yield member;
        }
    }
}
