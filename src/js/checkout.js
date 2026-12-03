import { loadHeaderFooter } from "./utils.mjs";
import CheckoutProcess from "./CheckoutProcess.mjs";

loadHeaderFooter();

const myCheckout = new CheckoutProcess("so-cart", "#order-summary");
myCheckout.init();
document.querySelector("#zip").addEventListener("change", () => {
  myCheckout.calculateOrderTotal();
});
document
  .querySelector("#checkoutSubmit")
  .addEventListener("click", async (e) => {
    e.preventDefault();
    const myForm = document.querySelector("#checkout-form");
    const isValid = myForm.checkValidity();
    myForm.reportValidity();
    if (isValid) {
      const result = await myCheckout.checkout(myForm);
      if (result) {
        localStorage.removeItem("so-cart");
        window.location.href = "/checkout/success.html";
      }
      console.log(result);
    }
  });
