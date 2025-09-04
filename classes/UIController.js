export default class UIController {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
  }

  renderContact(contact) {
    const card = document.createElement('div');
    card.className = 'contact-card';

    const img = document.createElement('img');
    img.src = contact.imageUrl;
    img.alt = `${contact.name}'s photo`;
    img.className = 'contact-image';

    const name = document.createElement('h3');
    name.textContent = contact.name;

    const phone = document.createElement('p');
    phone.textContent = contact.phoneNumber;

    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(phone);

    this.container.appendChild(card);
  }
}
