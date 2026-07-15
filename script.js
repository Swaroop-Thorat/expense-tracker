const credit=document.querySelector("#credit");
const debit=document.querySelector("#debit");
const reason=document.querySelector("#reason");
const submit=document.querySelector("#submit");
const showBal=document.querySelector("#Bal");
const hisList=document.querySelector("ul");


let balance=0;
let history=JSON.parse(localStorage.getItem("history")) || [];

submit.addEventListener("click", function() {
    console.log("Hello")
    const cred=Number(credit.value);
    const deb=Number(debit.value);
    const reas=reason.value.trim();

   if((credit.value !== "") !== (debit.value !== "") && reas !== "") {
        let amount=0;
        let isCredit=false;

        if(credit.value !== "") {
            amount=cred;
            balance+=amount;
            isCredit=true;
        } else if(debit.value !== "") {
            amount=deb;
            balance-=amount;
        }

        showBal.textContent = balance.toFixed(2);
        const dateObj=new Date();
        const dateStr=dateObj.toLocaleDateString("en-US",{month:"short",day:"numeric"});

        const li=document.createElement("li");
        li.className="his";
        li.innerHTML= `
            <div class="txt">${reas}</div>
            <div class="txt" style="color: ${isCredit ? 'green':'red'};">${isCredit ? "+" : "-"}${amount.toFixed(2)}</div>
            <div class="txt">${balance.toFixed(2)}</div>
            <div class="txt">${dateStr}</div>
        `;
        hisList.insertBefore(li,hisList.children[1]);

        credit.value="";
        debit.value="";
        reason.value="";



        history.unshift({ reason: reas, amount: amount, isCredit: isCredit, balance: balance, date: dateStr });
        localStorage.setItem("history", JSON.stringify(history));
        localStorage.setItem("balance", balance);
    } else{
        alert("Error in values!")
    }
});


window.addEventListener("load", () => {
    const Balance=localStorage.getItem("balance");
    if(Balance!==null) {
        balance=Number(Balance);
        showBal.textContent=balance.toFixed(2);
    }

    history.forEach(entry => {
        const li = document.createElement("li");
        li.className = "his";
        li.innerHTML = `
            <div class="txt">${entry.reason}</div>
            <div class="txt" style="color: ${entry.isCredit ? 'green':'red'};">${entry.isCredit ? "+" : "-"}${entry.amount.toFixed(2)}</div>
            <div class="txt">${entry.balance.toFixed(2)}</div>
            <div class="txt">${entry.date}</div>
        `;
        hisList.appendChild(li);
    });
});