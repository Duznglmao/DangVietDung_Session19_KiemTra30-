let persons = [
    { id: 1, name: "Vũ Lê Minh Hiếu", phone: "0123456789", gmail: "abcd@email.com" },
    { id: 2, name: "Quách Trần Anh", phone: "0123456789", gmail: "abcd@email.com" },
    { id: 3, name: "Hà Đức Minh", phone: "0123456789", gmail: "abcd@email.com" },
    { id: 4, name: "Nguyễn Tấn Dũng", phone: "0123456789", gmail: "abcd@email.com" }
];

const contactTbody = document.getElementById("contact-tbody");
const contactForm = document.getElementById("contact-form");
const btnSubmit = document.querySelector(".btn-add");
let editId = null;

const render = () => {
    let str = "";
    for (let i = 0; i < persons.length; i++) {
        str += `<tr>
            <td>${i + 1}</td>
            <td>${persons[i].name} đẹp try</td>
            <td>${persons[i].phone}</td>
            <td>${persons[i].gmail}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editFunction(${persons[i].id})">Sửa</button>
                    <button class="btn-delete" onclick="deleteFunction(${persons[i].id})">Xóa</button>
                </div>
            </td>
        </tr>`;
    }
    contactTbody.innerHTML = str;
};

const deleteFunction = (id) => {
    if (confirm("Bạn có chắc chắn muốn xóa liên hệ này?")) {
        persons = persons.filter(person => person.id !== id);
        alert("Xóa liên hệ thành công!");
        render();
    }
};

const editFunction = (id) => {
    const person = persons.find(person => person.id === id);
    if (person) {
        document.getElementById("contact-name").value = person.name;
        document.getElementById("contact-phone").value = person.phone;
        document.getElementById("contact-email").value = person.gmail;

        editId = id;
        btnSubmit.innerText = "Cập nhật";
    }
};

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const phone = document.getElementById("contact-phone").value.trim();
    const gmail = document.getElementById("contact-email").value.trim();

    const phoneRegex = /^(0|\+84)[0-9]{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!phoneRegex.test(phone)) {
        return alert("Số điện thoại không hợp lệ!");
    }
    if (!emailRegex.test(gmail)) {
        return alert("Email không hợp lệ!");
    }

    for (let i = 0; i < persons.length; i++) {
        if (persons[i].id === editId) {
            persons[i].name = name;
            persons[i].phone = phone;
            persons[i].gmail = gmail;
            break;
        }
    }

    alert("Cập nhật liên hệ thành công!");
    editId = null;
    btnSubmit.innerText = "Thêm";
    contactForm.reset();
    render();
});

render();