import Contact from "./classes/Contact.js";
import UIController from "./classes/UIController.js";

document.addEventListener("DOMContentLoaded", () => {
  const ui = new UIController("contacts-container");

  const c1 = new Contact(
    "Anil",
    "9876543210",
    "https://randomuser.me/api/portraits/men/1.jpg"
  );
  const c2 = new Contact(
    "Ashish",
    "9876543211",
    "https://randomuser.me/api/portraits/men/2.jpg"
  );
  const c3 = new Contact(
    "Deepesh",
    "9876543212",
    "https://randomuser.me/api/portraits/men/3.jpg"
  );

  ui.renderContact(c1);
  ui.renderContact(c2);
  ui.renderContact(c3);
});
