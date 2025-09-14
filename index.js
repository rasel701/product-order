const order_section = document.querySelector(".order-section");
const orderContainer = document.querySelector(".order-container");
const productName = document.querySelector(".product-name");
const quantity = document.querySelector(".quantity");

order_section.addEventListener("click", (e) => {
  const orderBox = e.target.closest(".order-box");
  const back = e.target.closest(".back");
  const orderBtn = e.target.closest(".orderBtn");
  const removeBtn = e.target.closest(".removeBtn");
  if (orderBox) {
    showNewContainer();
  }
  if (back) {
    previusEleShow(back);
  }
  if (orderBtn) {
    userDataFun();
  }
  if (removeBtn) {
    productItemRemoveFun(removeBtn);
  }
});

// productItemRemoveFun(removeBtn) function

const productItemRemoveFun = (removeBtn) => {
  let parentDiv = removeBtn.parentElement;
  const product = removeBtn.dataset.product;
  const productList = JSON.parse(localStorage.getItem("productList"));
  const targetItemIndex = productList.findIndex((ele) => {
    return ele.productName === product;
  });
  productList.splice(targetItemIndex, 1);
  parentDiv.remove();
  localStorage.setItem("productList", JSON.stringify(productList));
};

// show the new container and replace orderContainer

const showNewContainer = () => {
  order_section.innerHTML = "";
  const newContainer = document.createElement("div");
  showOrderData(newContainer);
};

// showOrderData()

const showOrderData = (newContainer) => {
  const orderData = JSON.parse(localStorage.getItem("productList")) || [];
  newContainer.classList.add(
    "w-[80%]",
    "mx-auto",
    "bg-slate-200",
    "h-auto",
    "my-10",
    "p-3",
    "rounded-lg",
    "newContainer"
  );
  newContainer.innerHTML = `
  <span class="back text-lg underline cursor-pointer"><i class="fa-solid fa-arrow-left"></i>Back</span>
  <div class="user-order-box">
  <h1 class="text-center text-lg my-5 mb-3">Your-Order-Items</h1>
  </div>
  `;

  const userOrderBox = newContainer.querySelector(".user-order-box");
  orderData.forEach((element) => {
    console.log(element);
    const div = document.createElement("div");
    div.classList.add(
      "bg-red-300",
      "p-2",
      "m-3",
      "rounded-lg",
      "flex",
      "justify-between",
      "items-center",
      "product-item-box"
    );
    div.innerHTML = `
    <div class="">
    <h2 class="text-[19px] text-white">Product:<span class="text-[16px] text-black"> ${element.productName}</span></h2>
    <p>Quantity: ${element.quantity}</p>
    </div>
    <button data-product='${element.productName}' class="removeBtn btn">Remove</button>    
    `;
    userOrderBox.append(div);
  });

  order_section.append(newContainer);
};

// previusEleShow function

const previusEleShow = (back) => {
  const parentDiv = back.parentElement;
  parentDiv.replaceWith(orderContainer);
};

// userDataFun collection user data

const userDataFun = () => {
  let productValue = productName.value.trim();
  let quantityValue = quantity.value.trim();
  dataValidationFun(productValue, quantityValue);

  productName.value = "";
  quantity.value = "";
};

// user data validate

const dataValidationFun = (productValue, quantityValue) => {
  if (quantityValue === "" || productValue === "") {
    alert("Enter the valid information");
    return;
  } else {
    sendDatabase(productValue, quantityValue);
  }
};

// send localStorage

const sendDatabase = async (product, quantity) => {
  const productObj = {
    productName: product,
    quantity,
  };
  const productList = JSON.parse(localStorage.getItem("productList")) || [];

  const findValue = productList.find((ele) => {
    return ele.productName === productObj.productName;
  });
  if (findValue) {
    findValue.quantity =
      parseInt(findValue.quantity) + parseInt(productObj.quantity);
  } else {
    productList.push(productObj);
  }

  localStorage.setItem("productList", JSON.stringify(productList));
};
