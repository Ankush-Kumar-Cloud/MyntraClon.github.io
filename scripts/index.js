
let bagItem;
onLoad();

function onLoad() {

  let bagItemStr = localStorage.getItem('bagItem');
  bagItem = bagItemStr ? JSON.parse(bagItemStr) : [];
  
  displayItemOnHomePage();
  disbagICount();

}

function addToBag(itemid) {
  bagItem.push(itemid);
  localStorage.setItem('bagItem', JSON.stringify(bagItem));
  disbagICount();

  
}

function disbagICount(){
  let bagItemCountElement = document.querySelector(".add-iten-count");
  if (bagItem.length > 0) {
    bagItemCountElement.innerText = bagItem.length;
    bagItemCountElement.style.visibility= 'visible';
  }else {
    bagItemCountElement.style.visibility = 'hidden';

  }
  
}



function displayItemOnHomePage(){
  let itemContainer = document.querySelector(`.items-container`);

  if(!itemContainer){
    return
  }


innerHTML = '';
for (let item of items) {
    innerHTML += `
        <div class="item">
            <img src="${item.image}" alt="${item.item_name}">
            <div class="item-details">
                <div class="rating">
                    <span class="stars">${item.rating.stars}</span>
                    <span class="no-of-reviews">(${item.rating.count} reviews)</span>
                </div>
                <div class="company-name">${item.company}</div>
                <div class="item-name">${item.item_name}</div>
                <div class="price">
                    <span class="current-price">₹${item.current_price}</span>
                    <span class="original-price">₹${item.original_price}</span>
                    <span class="discount">(${item.discount_percentage}% OFF)</span>
                </div>
            </div>
             <button class="btn-add-bag" onclick= "addToBag(${item.id})">add-to-bag</button>                
        </div>`;
  };

itemContainer.innerHTML = innerHTML;

};