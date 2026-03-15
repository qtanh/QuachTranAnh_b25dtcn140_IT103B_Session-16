let isEditing = false; 
let currentEditId = null;
let deletedStaff = null;
let staffArray = [
    {id: 1, name: "Nguyễn Văn A", mail: "a.nguyen@example.com", dob: "01/01/1995", posi: "Nhân viên"},
    {id: 2, name: "Trần Thị B", mail: "b.tran@example.com", dob: "12/03/1993", posi: "Trưởng nhóm"},
    {id: 3, name: "Lê Văn C", mail: "c.le@example.com", dob: "20/07/1990", posi: "Trưởng phòng"}
]
function displayTotal(){
    let blankBlank = "";
        blankBlank +=`
        <h2>Danh Sách Nhân Viên</h2>
        <span class="badge">${staffArray.length} nhân viên</span>
        `
    document.getElementsByClassName("table-header")[0].innerHTML = blankBlank;
    let blankFooter = `<span>Tổng số nhân viên: ${staffArray.length}</span>`;
    document.getElementsByClassName("footer")[0].innerHTML = blankFooter;
}
displayTotal();
function displayDisplay(){
    let blankDisplay = "";
    for(let i=0;i<staffArray.length;i++){
        blankDisplay+=`
           <tr>
              <td>${staffArray[i].id}</td>
              <td>${staffArray[i].name}</td>
              <td>${staffArray[i].mail}</td>
              <td>${staffArray[i].dob}</td>
              <td>${staffArray[i].posi}</td>
              <td><button onclick="clickUpd(${staffArray[i].id})" class = "btn-edit">Update</button><button onclick = "clickDel(${staffArray[i].id})" class = "btn-delete">Delete</button></td>
            </tr>
        `
    }
    document.getElementById("information").innerHTML = blankDisplay;
    displayTotal();
}
let createId = 3;
displayDisplay();
function addBtn(){
    event.preventDefault();
    let nameVal = document.getElementById("fullName").value;
    let mailVal = document.getElementById("email").value;
    let dobVal = document.getElementById("dateOfBirth").value;
    let posiVal = document.getElementById("position").value;

    if (isEditing) {
        for (let i = 0; i < staffArray.length; i++) {
            if (staffArray[i].id == currentEditId) {
                staffArray[i].name = nameVal;
                staffArray[i].mail = mailVal;
                staffArray[i].dob = dobVal;
                staffArray[i].posi = posiVal;
            }
        }
        cancelBtn();
    } else {
        let blankForIt = {
            id: ++createId,
            name: nameVal,
            mail: mailVal,
            dob: dobVal,
            posi: posiVal,
        };
        staffArray.push(blankForIt);
        cancelBtn();
    }
    displayDisplay();
    
}
displayDisplay();
function clickUpd(index) {
    isEditing = true;
    currentEditId = index;

    for (let i = 0; i < staffArray.length; i++) {
        if (staffArray[i].id == index) {
            document.getElementById("fullName").value = staffArray[i].name;
            document.getElementById("email").value = staffArray[i].mail;
            document.getElementById("dateOfBirth").value = staffArray[i].dob;
            document.getElementById("position").value = staffArray[i].posi;
            document.getElementsByClassName("header")[0].getElementsByTagName("h1")[0].innerText = "Đang Chỉnh Sửa";
            document.getElementsByClassName("btn-primary")[0].innerText = "Cập Nhật";
            break;
        }
    }
}
function clickDel (index){
    if(confirm("Wanan delete this?")){
        for(let i =0;i<staffArray.length;i++){
            if(staffArray[i].id==index){
                deletedStaff = staffArray[i];
                staffArray.splice(i,1);
            }
        }

    }
    displayDisplay();
}
function displayFooter(){
    let blankFooter = "";
    blankFooter +=`
    <span>Tổng số nhân viên: ${staffArray.length}</span>
    `
    document.getElementsByClassName("footer").innerHTML = blankFooter;
}
displayFooter();
function cancelBtn() {
    if (event) event.preventDefault(); 
    if (deletedStaff !== null) {
        staffArray.push(deletedStaff); 
        deletedStaff = null;   
        displayDisplay();     
    }
    document.getElementById("fullName").value = "";
    document.getElementById("email").value = "";
    document.getElementById("dateOfBirth").value = "";
    document.getElementById("position").value = "";
    document.getElementsByClassName("header")[0].getElementsByTagName("h1")[0].innerText = "Quản Lý Nhân Viên";
    document.getElementsByClassName("btn-primary")[0].innerText = "Thêm Nhân Viên";
    isEditing = false;
    currentEditId = null;
}