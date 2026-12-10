const el = document.querySelector(".icon-mobile");

el.addEventListener('click',() => {
    let menu = document.querySelector('.items-mobile');

    if(menu.style.height == "400px") {
        menu.style.height = 0;
          let btnClose = document.querySelector(".btn-close");
         btnClose.style.display  = "none";
         el.style.display = "block";
    } else {
        menu.style.height = "400px";
        let btnClose = document.querySelector(".btn-close");
        btnClose.style.display  = "block";
        el.style.display = "none";
    }
})