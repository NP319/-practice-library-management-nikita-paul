// ---------- BASE CLASS: LibraryItem ----------
class LibraryItem {
  #isAvailable; // Encapsulation: private property

  constructor(title, id) {
    this.title = title;
    this.id = id;
    this.#isAvailable = true; // All items start as available
  }

  // Check out the item (Step 4: inherited method)
  checkOut() {
    if (this.#isAvailable) {
      this.#isAvailable = false;
      const res = { success: true, message: `${this.title} (ID: ${this.id}) checked out.` };
      console.log(res.message);
      return res;
    } else {
      const res = { success: false, message: `${this.title} is already checked out.` };
      console.log(res.message);
      return res;
    }
  }

  // Return the item (Step 4: inherited method)
  returnItem() {
    if (!this.#isAvailable) {
      this.#isAvailable = true;
      const res = { success: true, message: `${this.title} (ID: ${this.id}) returned.` };
      console.log(res.message);
      return res;
    } else {
      const res = { success: false, message: `${this.title} was not checked out.` };
      console.log(res.message);
      return res;
    }
  }

  // Display availability status
  displayStatus() {
    console.log(`${this.title} (ID: ${this.id}) is ${this.#isAvailable ? "available" : "unavailable"}.`);
  }

  // Getter for availability
  get isAvailable() {
    return this.#isAvailable;
  }

  // Polymorphic method: overridden by subclasses
  getDetails() {
    return {
      type: "LibraryItem",
      title: this.title,
      id: this.id,
      isAvailable: this.isAvailable
    };
  }

  // Static helper to count items
  static countItems(items) {
    return items.length;
  }
}

// ---------- CHILD CLASS: Book ----------
class Book extends LibraryItem {
  constructor(title, id, author, genre) {
    super(title, id); // Inherit title & id
    this.author = author;
    this.genre = genre;
  }

  // Override getDetails for polymorphism
  getDetails() {
    return {
      ...super.getDetails(),
      type: "Book",
      author: this.author,
      genre: this.genre
    };
  }

  // Display unique book info
  displayDetails() {
    const d = this.getDetails();
    console.log(`Book: "${d.title}" by ${d.author} | Genre: ${d.genre} | ID: ${d.id}`);
  }
}

// ---------- CHILD CLASS: DVD ----------
class DVD extends LibraryItem {
  constructor(title, id, director, durationMinutes = 90) {
    super(title, id);
    this.director = director;
    this.durationMinutes = durationMinutes;
  }

  getDetails() {
    return {
      ...super.getDetails(),
      type: "DVD",
      director: this.director,
      durationMinutes: this.durationMinutes
    };
  }

  displayDetails() {
    const d = this.getDetails();
    console.log(`DVD: "${d.title}" | Director: ${d.director} | Duration: ${d.durationMinutes} min | ID: ${d.id}`);
  }
}

// ---------- CHILD CLASS: Magazine ----------
class Magazine extends LibraryItem {
  constructor(title, id, issueNumber, publisher = "Unknown") {
    super(title, id);
    this.issueNumber = issueNumber;
    this.publisher = publisher;
  }

  getDetails() {
    return {
      ...super.getDetails(),
      type: "Magazine",
      issueNumber: this.issueNumber,
      publisher: this.publisher
    };
  }

  displayDetails() {
    const d = this.getDetails();
    console.log(`Magazine: "${d.title}" | Issue: ${d.issueNumber} | Publisher: ${d.publisher} | ID: ${d.id}`);
  }
}

// ---------- INSTANCES ----------
const book1 = new Book("Harry Potter and the Sorcerer's Stone", "B001", "J.K. Rowling", "Fantasy");
const book2 = new Book("The Lion, the Witch and the Wardrobe", "B002", "C.S. Lewis", "Fantasy");
const book3 = new Book("Charlie and the Chocolate Factory", "B003", "Roald Dahl", "Children");

const dvd1 = new DVD("Star Wars: A New Hope", "D001", "George Lucas", 121);
const dvd2 = new DVD("Star Trek: The Motion Picture", "D002", "Robert Wise", 132);
const dvd3 = new DVD("Interstellar", "D003", "Christopher Nolan", 169);

const mag1 = new Magazine("National Geographic Kids", "M001", "Nov 2025", "NatGeo Society");
const mag2 = new Magazine("Highlights", "M002", "Dec 2025", "Highlights Press");
const mag3 = new Magazine("TIME for Kids", "M003", "Jan 2026", "TIME Inc");

const libraryItems = [book1, book2, book3, dvd1, dvd2, dvd3, mag1, mag2, mag3];

// ---------- POLYMORPHISM DEMO ----------
console.log("=== Library Items Overview ===");
libraryItems.forEach(item => {
  const d = item.getDetails();
  console.log(`${d.type} - ${d.title} (ID:${d.id}) - Available: ${d.isAvailable}`);
});

// ---------- STEP 4: TESTING INHERITANCE (ALL ITEMS) ----------
console.log("=== Inherited Methods ===");

// Books
book1.checkOut(); book1.returnItem();
book2.checkOut(); book2.returnItem();
book3.checkOut(); book3.returnItem();

// DVDs
dvd1.checkOut(); dvd1.returnItem();
dvd2.checkOut(); dvd2.returnItem();
dvd3.checkOut(); dvd3.returnItem();

// Magazines
mag1.checkOut(); mag1.returnItem();
mag2.checkOut(); mag2.returnItem();
mag3.checkOut(); mag3.checkOut(); // double checkout edge case
mag3.returnItem();

// ---------- STEP 4: DISPLAY UNIQUE CHILD PROPERTIES (ALL ITEMS) ----------
console.log("===  Display Child Properties ===");

// Books
book1.displayDetails();
book2.displayDetails();
book3.displayDetails();

// DVDs
dvd1.displayDetails();
dvd2.displayDetails();
dvd3.displayDetails();

// Magazines
mag1.displayDetails();
mag2.displayDetails();
mag3.displayDetails();
