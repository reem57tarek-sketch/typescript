
class User {
    public id: number;
    public name: string;
    public email: string;

    private password: string;

    protected phone: string;

    private _age: number = 0;
    public notebooks: NoteBook[] = [];

    constructor(
        id: number,
        name: string,
        email: string,
        password: string,
        phone: string,
        age: number
    ) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.age = age;
    }

    get age(): number {
        return this._age;
    }

    set age(value: number) {
        if (value >= 18 && value <= 60) {
            this._age = value;
        } else {
            throw new Error("Age must be between 18 and 60");
        }
    }

    addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
   }

    displayInfo(): void {
        console.log("ID:", this.id);
        console.log("Name:", this.name);
        console.log("Email:", this.email);
        console.log("Phone:", this.phone);
        console.log("Age:", this.age);
    }
}


class Admin extends User {

    manageNotes(): void {
        console.log(this.name + " is managing notes");
    }

}


class Note {
    public id: number;
    public title: string;
    public content: string;
    public userId: User;

    constructor(
        id: number,
        title: string,
        content: string,
        userId: User
    ) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }

    preview(): string {
        return this.content.substring(0, 30) + "...";
    }
}


class NoteBook {
    private notes: Note[] = [];

    addNote(note: Note): void {
        this.notes.push(note);
        console.log("Note added successfully");
    }

    removeNote(id: number): void {
        this.notes = this.notes.filter(note => note.id !== id);
        console.log("Note removed successfully");
    }

    getNotes(): Note[] {
        return this.notes;
    }
}

class Storage<T> {
    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
    }

    removeItem(item: T): void {
        this.items = this.items.filter(i => i !== item);
    }

    getAllItems(): T[] {
        return this.items;
    }
}

const user1 = new User(
    1,
    "Reem",
    "reem@gmail.com",
    "123456",
    "01000000000",
    22
);

user1.displayInfo();

const admin1 = new Admin(
    2,
    "Admin",
    "admin@gmail.com",
    "123456",
    "01100000000",
    30
);

admin1.displayInfo();
admin1.manageNotes();

const note1 = new Note(
    1,
    "My First Note",
    "This is my first note in TypeScript project",
    user1
);

console.log("Note Preview:", note1.preview());
const notebook1 = new NoteBook();

notebook1.addNote(note1);

console.log("All Notes:", notebook1.getNotes());

notebook1.removeNote(1);

console.log("After Remove:", notebook1.getNotes());



const notebook3 = new NoteBook();
const notebook4 = new NoteBook();

user1.addNotebook(notebook3);
user1.addNotebook(notebook4);

console.log("Reem's Notebooks:", user1.notebooks);
console.log("Note Author:", note1.userId.name);
console.log("Note Author Email:", note1.userId.email);

const storage1 = new Storage<string>();
storage1.addItem("Hello");
storage1.addItem("TypeScript");
storage1.addItem("OOP");
console.log("Storage Items:", storage1.getAllItems());
storage1.removeItem("Hello");
console.log("After Remove:", storage1.getAllItems());

const storage2 = new Storage<number>();
storage2.addItem(10);
storage2.addItem(20);
storage2.addItem(30);
console.log("Numbers:", storage2.getAllItems());