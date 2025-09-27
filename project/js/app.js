let input=document.getElementById("input");
let from=document.getElementById("from");
let to=document.getElementById("to");
let result=document.getElementById("result");
let historyList=document.getElementById("history-list");

function createOption(x,y,z) {
    let o=document.createElement("option");
    let t=document.createTextNode(y);
    o.setAttribute("value",toNum(z));
    o.appendChild(t);
    x.appendChild(o);
}

function toNum(x) {
    return Number(x.replace(",",""));
}

// Ensure data is available before looping
if (typeof data !== 'undefined' && data.rates) {
    for(x in data.rates){
        createOption(from,x,data.rates[x]);
        createOption(to,x,data.rates[x]);
    }
}

function createTr(x){
    let rowSpacer=document.getElementById("rowSpacer");
    if (rowSpacer){
        rowSpacer.remove();
    }
    let tr=document.createElement("tr");

    x.map(function (el) {
        let td=document.createElement("td");
        let text=document.createTextNode(el);
        td.appendChild(text);
        tr.appendChild(td);
    });

    // Add delete button column
    let deleteTd = document.createElement("td");
    let deleteButton = document.createElement("button");
    deleteButton.innerHTML = '<i class="fas fa-trash-alt"></i>';
    deleteButton.classList.add("delete-btn"); // Add a class for styling
    deleteButton.onclick = function() {
        deleteRow(tr);
    };
    deleteTd.appendChild(deleteButton);
    tr.appendChild(deleteTd);

    historyList.appendChild(tr);
}

function deleteRow(rowElement) {
    if (confirm("Are you sure you want to delete this record?")) {
        rowElement.remove();
        store(); // Update localStorage after deletion
        if (historyList.childElementCount === 0) {
            historyList.innerHTML = `<tr id="rowSpacer"><td colspan="5">There is no Record</td></tr>`;
        }
    }
}

function deleteAllRecords() {
    if (confirm("Are you sure you want to delete all records?")) {
        localStorage.removeItem("record");
        historyList.innerHTML = `<tr id="rowSpacer"><td colspan="5">There is no Record</td></tr>`;
    }
}

function store(){
    localStorage.setItem("record", historyList.innerHTML);
}

document.getElementById("calc").addEventListener("submit",function (e) {
    e.preventDefault();
    //get state
    let x=input.value;
    let y=from.value;
    let z=to.value;

    console.log(x,y,z);

    //process
    let fromText=x+" "+from.options[from.selectedIndex].innerText;
    let toText=to.options[to.selectedIndex].innerText;
    let first=x*y;
    let second=first/z;
    let resultNum=second.toFixed(2);
    let date=new Date().toLocaleString();

    let arr=[date,fromText,toText,resultNum];
    createTr(arr);
    store();

    //set State
    result.innerHTML=resultNum;
    input.value="";
    input.focus();
    from.value="";
    to.value="1";
});

(function () {
    if (localStorage.getItem("record")){
        historyList.innerHTML=localStorage.getItem("record");
        // Re-attach event listeners to the delete buttons after loading from localStorage
        const deleteButtons = document.querySelectorAll(".delete-btn");
        deleteButtons.forEach(button => {
            button.onclick = function() {
                deleteRow(button.closest("tr"));
            };
        });
    }
    else {
        historyList.innerHTML=`<tr id="rowSpacer"><td colspan="5">There is no Record</td></tr>`
    }
})();

function changeMode() {
    document.body.classList.toggle("night-mode");
    document.getElementById("modeIcon").classList.toggle("fa-sun");
}