import axios from "axios";
import iziToast from "izitoast";


const list = document.querySelector(".list");
const backdrop = document.querySelector(".backdrop");
const modalImg = document.querySelector(".modal-img");
const closeBtn = document.querySelector(".close-btn");
const closeBtn1 = document.querySelector(".close-btn1");
const addPhotoBtn = document.querySelector(".add-photo-btn");
const backdrop1 = document.querySelector(".backdrop1");
const photoForm = document.querySelector(".photo-form");
photoForm.addEventListener("submit",  async (evt)=> {
    evt.preventDefault();

    const preview = evt.target.preview.value;
    const original = evt.target.original.value;
    const description = evt.target.description.value;
    try{
        const res = await axios.post("http://localhost:3000/images/",{preview,original,description});
        console.log(res.data);
        const item  = res.data;
        const markup = `
            <li data-bigimg="${item.original}">
                <img src="${item.preview}" alt="${item.description}">
                <p>${item.description}</p>
            </li>`;
        list.insertAdjacentHTML("beforeend", markup);
    }

    catch (error) {
        console.error(error);
    }
    backdrop1.classList.add("hidden");
});
function createMarkup(arr){
    return arr.map((item)=>{
        return`
            <li data-imagelightbox="basic" >
            <img src="${item.preview}" alt="${item.original}" class="miniImg">
            <p>${item.description}</p>
            </li>`;
    }).join("");
} 

async function GetImages(){
    try{
        const res = await axios.get("https://happy-bday-backend.onrender.com/images");
        list.innerHTML = createMarkup(res.data);
        console.log(res.data);
        
    }
    catch (error) {
        console.log(error);
        iziToast.error({
          title: "Помилка",
          message: "Не вдалося відправити заявку",
          position: "topRight",
        });
  }
}
GetImages();

list.addEventListener("click", (evt)=> {

    if (evt.target.tagName !== "IMG") {
        return;
    }
    console.log(evt.target);
    
    modalImg.src = evt.target.alt;
    modalImg.alt = evt.target.alt;

    backdrop.classList.remove("hidden");
});

closeBtn.addEventListener("click",  ()=> {
    backdrop.classList.add("hidden");
});

backdrop.addEventListener("click",  (evt)=> {
    if (evt.target === backdrop) {
        backdrop.classList.add("hidden");
    }
});

document.addEventListener("keydown",  (evt)=> {
    if (evt.key === "Escape") {
        backdrop.classList.add("hidden");
        backdrop1.classList.add("hidden");
    }
});
closeBtn1.addEventListener("click",  ()=> {
    backdrop1.classList.add("hidden");
});



addPhotoBtn.addEventListener("click",  ()=> {
    backdrop1.classList.toggle("hidden");
});

backdrop1.addEventListener("click",  (evt)=> {
    if (evt.target === backdrop1) {
        backdrop1.classList.add("hidden");
    }
});

