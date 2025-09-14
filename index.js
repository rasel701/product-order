const order_section = document.querySelector(".order-section");
const orderContainer = document.querySelector(".order-container");

order_section.addEventListener("click", (e) => {
  const orderBox = e.target.closest(".order-box");
  const back = e.target.closest(".back");
  if (orderBox) {
    showNewContainer();
  }
  if (back) {
    previusEleShow(back);
  }
});

// show the new container and replace orderContainer

const showNewContainer = () => {
  order_section.innerHTML = "";
  const newContainer = document.createElement("div");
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
  <h2>Thi is a new div</h2>
  
  
  `;
  order_section.append(newContainer);
};

// previusEleShow function

const previusEleShow = (back) => {
  const parentDiv = back.parentElement;
  parentDiv.replaceWith(orderContainer);
};
