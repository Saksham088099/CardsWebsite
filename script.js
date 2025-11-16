document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".view-btn");
  const modals = document.querySelectorAll(".modal");
  const closeBtns = document.querySelectorAll(".close");


  
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalId = btn.getAttribute("data-modal");
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.style.display = "block";
        modal.querySelector(".modal-content").style.animation = "popIn 0.4s ease";
      }
    });
  });
  



  
  closeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const modal = btn.closest(".modal");
      modal.style.display = "none";
    });
  });

    
  
  
  window.addEventListener("click", (e) => {
    modals.forEach((modal) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });
  });
});