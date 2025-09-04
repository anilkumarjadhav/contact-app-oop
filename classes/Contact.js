export default class Contact {
    constructor(name, phoneNumber, imageUrl) {
      this.name = name;
      this.phoneNumber = phoneNumber;
      this.imageUrl = imageUrl || "https://via.placeholder.com/100";
      this.id = Date.now(); // unique ID
    }
  }
  