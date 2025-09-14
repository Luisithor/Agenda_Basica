const db = new Dexie("Agenda Basica");
db.version(1).stores({
    contactos: '++id, nombre, telefono, correo',
});

const form = document.getElementById('contact-form');
const inputNombre = document.getElementById('nombre');
const inputTelefono = document.getElementById('telefono');
const inputCorreo = document.getElementById('correo');
const contactList = document.getElementById('contact-list');
const searchInput = document.getElementById('search');
const openFormBtn = document.getElementById('open-form-btn');
const closeFormBtn = document.getElementById('close-form-btn');
const addContactModal = document.getElementById('add-contact-modal');

form.onsubmit = async (event) => {
    event.preventDefault();
    const nombre = inputNombre.value.trim();
    const telefono = inputTelefono.value.trim();
    const correo = inputCorreo.value.trim();

    if(nombre && telefono && correo) {
        await db.contactos.add({ nombre, telefono, correo });
        form.reset();
        getContacts();
    }
};

const getContacts = async (filter = '') => {
    const allContacts = await db.contactos.toArray();
    const filtered = allContacts.filter(c =>
        c.nombre.toLowerCase().includes(filter) ||
        c.telefono.toLowerCase().includes(filter) ||
        c.correo.toLowerCase().includes(filter)
    );

    contactList.innerHTML = filtered
        .map(
            (contact) => `
            <tr>
                <td>${contact.nombre}</td>
                <td>${contact.telefono}</td>
                <td>${contact.correo}</td>
                <td><button class="delete-btn" data-id="${contact.id}">Eliminar</button></td>
            </tr>
            `
        )
        .join('');
};

searchInput.oninput = async (event) => {
    const filter = event.target.value.toLowerCase();
    getContacts(filter);
};

contactList.addEventListener('click', async (e) => {
    if(e.target.closest('.delete-btn')) {
        const id = Number(e.target.closest('.delete-btn').dataset.id);
        await db.contactos.delete(id);
        getContacts();
    }
});

openFormBtn.addEventListener('click', () => {
    addContactModal.style.display = 'flex'; 
});

closeFormBtn.addEventListener('click', () => {
    addContactModal.style.display = 'none'; 
});

addContactModal.addEventListener('click', (e) => {
    if(e.target === addContactModal) {
        addContactModal.style.display = 'none';
    }
});


getContacts();
