// input data
const goldPrice = document.getElementById("gold-price-data");
const goldWeight = document.getElementById("gold-weight-data");
const makingPrice = document.getElementById("making-price-data");
const sellProfit = document.getElementById("sell-profit-data");

const makingPercent = document.getElementById("making-percent-online"); //قیمت طلا x 18%
const sellProfitPercent = document.getElementById("sell-profit-percent"); //(قیمت طلا + اجرت ساخت) × 7%
const goldTaxPercent = document.getElementById("gold-tax-percent"); //(سود فروش طلا + اجرت ساخت) × 9%
const sellprofitTalaseaPercent = document.getElementById(
  "sell-profit- talasea-percent",
); //قیمت طلا × 1.00%

const btnOffline = document.getElementById("btn-offline");
const btnOnline = document.getElementById("btn-online");

let isOnline = true;

btnOnline.addEventListener("click", () => {
  btnOnline.classList.add("hidden");
  btnOffline.classList.remove("hidden");
  isOnline = false;
  localStorage.setItem("LastGold18Price", goldPrice.value);
});

btnOffline.addEventListener("click", () => {
  btnOffline.classList.add("hidden");
  btnOnline.classList.remove("hidden");
  isOnline = true;
  localStorage.setItem("LastGold18Price", goldPrice.value);
});

async function getGold18Price() {
  const apiKey = "FreezXfXVy9978oy1FuO5h1ZLdnGDUXC";
  const url = `https://BrsApi.ir/Api/Market/Gold_Currency.php?key=${apiKey}`;
  try {
    const response = await axios.get(url);
    return response.data.gold[0].price;
  } catch (e) {
    console.error("خطا در دریافت قیمت:", e);
    return false;
  }
}

goldTaxPercent.innerHTML = `(سود فروش طلا + اجرت ساخت) × ${Number(
  9,
).toLocaleString("fa-IR")}%`;

sellprofitTalaseaPercent.innerHTML = `قیمت طلا × ${Number(1.0).toLocaleString(
  "fa-IR",
  { minimumFractionDigits: 2, maximumFractionDigits: 2 },
)}%`;

function PercentChange() {
  makingPercent.innerHTML = `قیمت طلا × ${Number(
    makingPrice.value,
  ).toLocaleString("fa-IR")}%`;

  sellProfitPercent.innerHTML = `(قیمت طلا + اجرت ساخت) × ${Number(
    sellProfit.value,
  ).toLocaleString("fa-IR")}%`;
}

goldPrice.addEventListener("input", () => {
  localStorage.setItem("LastGold18Price", goldPrice.value);
  // make offline
  btnOnline.classList.add("hidden");
  btnOffline.classList.remove("hidden");
  isOnline = false;

  goldCalculateOnlineMarket();
  goldCalculateTalasea();
});

goldWeight.addEventListener("input", () => {
  goldCalculateOnlineMarket();
  goldCalculateTalasea();
});

makingPrice.addEventListener("input", () => {
  PercentChange();
  goldCalculateOnlineMarket();
});

sellProfit.addEventListener("input", () => {
  PercentChange();
  goldCalculateOnlineMarket();
});

function goldCalculateOnlineMarket() {
  let goldPriceProduct = Math.floor(
    Number(goldPrice.value) * Number(goldWeight.value),
  );
  let goldMakingPrice = Math.floor(
    (goldPriceProduct * Number(makingPrice.value)) / 100.0,
  );
  let sellProfitPrice = Math.floor(
    ((goldPriceProduct + goldMakingPrice) * Number(sellProfit.value)) / 100.0,
  );
  let goldTax = Math.floor((sellProfitPrice + goldMakingPrice) * 0.09);

  document.getElementById("gold-price-calc-online").innerHTML =
    goldPriceProduct.toLocaleString("fa-IR") + " تومان";
  document.getElementById("making-price-calc-online").innerHTML =
    goldMakingPrice.toLocaleString("fa-IR") + " تومان";
  document.getElementById("sell-profit-calc-online").innerHTML =
    sellProfitPrice.toLocaleString("fa-IR") + " تومان";
  document.getElementById("gold-tax-calc-online").innerHTML =
    goldTax.toLocaleString("fa-IR") + " تومان";
  document.getElementById("gold-total-price-online").innerHTML =
    (
      goldPriceProduct +
      goldMakingPrice +
      sellProfitPrice +
      goldTax
    ).toLocaleString("fa-IR") + " تومان";
}

function goldCalculateTalasea() {
  const goldPriceProduct = Math.floor(
    Number(goldPrice.value) * Number(goldWeight.value),
  );
  const sellProfitPrice = Math.floor(goldPriceProduct * 0.01);

  document.getElementById("gold-price-calc-talasea").innerHTML =
    goldPriceProduct.toLocaleString("fa-IR") + " تومان";
  document.getElementById("sell-profit-calc-talasea").innerHTML =
    sellProfitPrice.toLocaleString("fa-IR") + " تومان";
  document.getElementById("gold-total-price-talasea").innerHTML =
    (goldPriceProduct + sellProfitPrice).toLocaleString("fa-IR") + " تومان";
}

goldCalculateOnlineMarket();
goldCalculateTalasea();
PercentChange();

setInterval(() => {
  getGold18Price().then((price) => {
    if (!price) {
      btnOnline.classList.add("hidden");
      btnOffline.classList.remove("hidden");
      isOnline = false;

      const LastGoldPrice = localStorage.getItem("LastGold18Price");

      if (LastGoldPrice === "") {
        goldPrice.value = 0;
      } else {
        goldPrice.value = LastGoldPrice;
      }
    } else {
      if (isOnline) {
        goldPrice.value = price;
        goldCalculateOnlineMarket();
        goldCalculateTalasea();
        localStorage.setItem("LastGold18Price", price);
      }
    }
  });
}, 5000);