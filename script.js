document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("seniorModal");
    const orderBtn = document.getElementById("orderBtn");
    const orderDrk = document.getElementById("orderDrk");
    const orderDsrt = document.getElementById("orderDsrt");
    const closeBtn = document.querySelector(".close");
    const closeDrk = document.querySelector(".closeDrk");
    const closeDrst = document.querySelector(".closeDsrt");
    const confirmBtn = document.getElementById("modalConfirm");
    const confirmDrk = document.getElementById("modalConfirmDrk");
    const confirmDsrt = document.getElementById("modalConfirmDsrt");

    /* =============================
       Compute Total Function
    ============================== */
    function computeMainCourse() {

        const chicken = parseInt(document.getElementById("chickenQty").value) || 0;
        const karekare = parseInt(document.getElementById("karekareQty").value) || 0;
        const sinigang = parseInt(document.getElementById("sinigangQty").value) || 0;
        

        const total = (chicken * 350) +
                      (karekare * 420) +
                      (sinigang * 380) ;
                      

        document.getElementById("totalMain").textContent = total.toFixed(2);

        return total;
    }

    function computeDrinks() {

    const coke = parseInt(document.getElementById("cokeQty").value) || 0;
    const tea = parseInt(document.getElementById("teaQty").value) || 0;
    const shake = parseInt(document.getElementById("shakeQty").value) || 0;

    const totalDrk = (coke * 80) +
                  (tea * 90) +
                  (shake * 120);

    document.getElementById("totalDrinks").textContent = totalDrk.toFixed(2);
    
    return totalDrk;
}

function computeDesert() {

    const letcheFlan = parseInt(document.getElementById("flanQty").value) || 0;
    const haloHalo = parseInt(document.getElementById("haloQty").value) || 0;
    const cCake = parseInt(document.getElementById("cakeQty").value) || 0;

    const totalDsrt = (letcheFlan * 150) +
                  (haloHalo * 180) +
                  (cCake * 200);

    document.getElementById("totalDessert").textContent = totalDsrt.toFixed(2);

    return totalDsrt;
}

 /* =============================
       Open Modal + Compute Total
    ============================== */

if (orderDrk) {
        orderDrk.addEventListener("click", function () {

            computeDrinks();

            if (modal) {
                modal.style.display = "flex";
            }

        });
    }

    if (orderDsrt) {
        orderDsrt.addEventListener("click", function () {

            computeDesert();

            if (modal) {
                modal.style.display = "flex";
            }

        });
    }


   

   
    if (orderBtn) {
        orderBtn.addEventListener("click", function () {

            computeMainCourse();

            if (modal) {
                modal.style.display = "flex";
            }

        });
    }

    /* =============================
       Close Modal
    ============================== */
    if (closeBtn && closeDrk && closeDrst) {
        closeBtn.addEventListener("click", function () {
            modal.style.display = "none";
        });
    }

    window.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

    /* =============================
       Discount Logic
    ============================== */
    if (confirmBtn) {
    confirmBtn.addEventListener("click", applyDiscount);
}

if (confirmDrk) {
    confirmDrk.addEventListener("click", applyDiscount);
}

if (confirmDsrt) {
    confirmDsrt.addEventListener("click", applyDiscount);
}


function applyDiscount() {

    const age = parseInt(document.getElementById("modalAge").value);

    let total = parseFloat(document.getElementById("totalMain")?.textContent) || 0;
    let totalDrk = parseFloat(document.getElementById("totalDrinks")?.textContent) || 0;
    let totalDsrt = parseFloat(document.getElementById("totalDessert")?.textContent) || 0;

    if (!isNaN(age) && age >= 60) {

        total *= 0.88;
        totalDrk *= 0.88;
        totalDsrt *= 0.88;

        if (document.getElementById("totalMain"))
            document.getElementById("totalMain").textContent = total.toFixed(2);

        if (document.getElementById("totalDrinks"))
            document.getElementById("totalDrinks").textContent = totalDrk.toFixed(2);

        if (document.getElementById("totalDessert"))
            document.getElementById("totalDessert").textContent = totalDsrt.toFixed(2);

        alert("Senior discount applied!");

    } else {
        alert("No discount applied.");
    }

    modal.style.display = "none";
}


});