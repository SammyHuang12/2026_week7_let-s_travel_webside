let data = [];

const regionSearch = document.querySelector(".regionSearch");
const searchResultText = document.querySelector("#searchResult-text");

const ticketName = document.querySelector("#ticketName");
const ticketImgUrl = document.querySelector("#ticketImgUrl");
const ticketRegion = document.querySelector("#ticketRegion");
const ticketPrice = document.querySelector("#ticketPrice");
const ticketNum = document.querySelector("#ticketNum");
const ticketRate = document.querySelector("#ticketRate");
const ticketDescription = document.querySelector("#ticketDescription");
const addTicketBtn = document.querySelector(".addTicket-btn");
const addTicketForm = document.querySelector(".addTicket-form");

//add data
addTicketBtn.addEventListener('click', () =>{
  if (!checkData()) return; 
  const obj =  {
      id         :data.length,
      name       : ticketName.value,
      imgUrl     : ticketImgUrl.value,
      area       : ticketRegion.value,
      description: ticketDescription.value,
      group      : ticketNum.value,
      price      : ticketPrice.value,
      rate       : ticketRate.value,
    };
  //console.log(obj);
  data.push(obj);
  regionSearch.value ='';   
  addTicketForm.reset();
  handleRender(data);
});
//filter
regionSearch.addEventListener('change', () => {
  const filterData = regionSearch.value === ''? data : data.filter(item => item.area === regionSearch.value);
  printData(filterData);
});

//渲染資料到畫面上
function printData(infoData){
  let str = "";
  const ticketCardArea = document.querySelector(".ticketCard-area");
  infoData.forEach(item =>{
    str +=`<li class="ticketCard">
        <div class="ticketCard-img">
          <a href="#">
            <img src="${item.imgUrl}" alt="">
          </a>
          <div class="ticketCard-region">${item.area}</div>
          <div class="ticketCard-rank">${item.rate}</div>
        </div>
        <div class="ticketCard-content">
          <div>
            <h3>
              <a href="#" class="ticketCard-name">${item.name}</a>
            </h3>
            <p class="ticketCard-description">${item.description}</p>
          </div>
          <div class="ticketCard-info">
            <p class="ticketCard-num">
              <span><i class="fas fa-exclamation-circle"></i></span>
              剩下最後 <span id="ticketCard-num"> ${item.group} </span> 組
            </p>
            <p class="ticketCard-price">
              TWD <span id="ticketCard-price">$${item.price}</span>
            </p>
          </div>
        </div>
      </li>`
  })
  ticketCardArea.innerHTML = str;   //html結構+內容渲染到畫面上
  searchResultText.textContent = `本次搜尋共 ${infoData.length} 筆資料`;    //只有內容渲染到畫面上
}
printData(data);

//checkData
function checkData() {
  let isValid = true;

  const fields = [
    { input: ticketName, message: 'ticketName-message' },
    { input: ticketImgUrl, message: 'ticketImgUrl-message' },
    { input: ticketRegion, message: 'ticketRegion-message' },
    { input: ticketDescription, message: 'ticketDescription-message' },
    { input: ticketNum, message: 'ticketNum-message' },
    { input: ticketPrice, message: 'ticketPrice-message' },
    { input: ticketRate, message: 'ticketRate-message' }
  ];

  // 1. 檢查所有欄位是否必填
  fields.forEach(item => {
    const message = document.getElementById(item.message);
    const value = item.input.value.trim();

    message.textContent = '';

    if (value === '') {
      message.textContent = '必填！';
      isValid = false;
    }
  });
// console.log(fields);
  // 2. 移除字串前後空白
  ticketName.value = ticketName.value.trim();
  ticketImgUrl.value = ticketImgUrl.value.trim();
  ticketDescription.value = ticketDescription.value.trim();

  // 3. 檢查套票描述最多 100 字
  if (ticketDescription.value.length > 100) {
    document.getElementById('ticketDescription-message')
      .textContent = '套票描述不可超過 100 字！';
    isValid = false;
  }

  // 4. 檢查套票組數
  if (ticketNum.value.trim() !== '') {
    const num = Number(ticketNum.value);

    if (!Number.isInteger(num) || num <= 0) {
      document.getElementById('ticketNum-message')
        .textContent = '套票組數必須是大於 0 的整數！';
      isValid = false;
    }
  }

  // 5. 檢查套票金額
  if (ticketPrice.value.trim() !== '') {
    const price = Number(ticketPrice.value);

    if (!Number.isFinite(price) || price < 0) {
      document.getElementById('ticketPrice-message')
        .textContent = '套票金額必須是大於或等於 0 的數字！';
      isValid = false;
    }
  }

  // 6. 檢查套票星級
  if (ticketRate.value.trim() !== '') {
    const rate = Number(ticketRate.value);

    if (!Number.isFinite(rate) || rate < 1 || rate > 10) {
      document.getElementById('ticketRate-message')
        .textContent = '套票星級必須介於 1～10！';
      isValid = false;
    }
  }

  // 7. 回傳驗證結果
  return isValid;
};

//async await練習
async function getData(){
  try{
    const url='https://raw.githubusercontent.com/hexschool/js-training/main/travelApi.json';
    const response = await axios.get(url);
    // console.log(response.data.data);
    data = response.data.data;
    handleRender(data);
  }catch(error){
     console.log('資料取得失敗', error.message);
  }

}

getData();

function handleRender(data){
  printData(data);
  printChart(data);
}

function printChart(data){
  // 篩選地區，並累加數字上去
// totalObj 會變成 {高雄: 2, 台北: 1, 台中: 2}
let totalObj = {};
data.forEach(function(item,index){
  if(totalObj[item.area]==undefined){
    totalObj[item.area] = 1;
  }else{
     totalObj[item.area] +=1;
  }
})


// newData = [["高雄", 2], ["台北",1], ["台中", 1]]
let newData = [];
let area = Object.keys(totalObj);
// area output ["高雄","台北","台中"]
area.forEach(function(item,index){
  let ary = [];
  ary.push(item);
  ary.push(totalObj[item]);
  newData.push(ary);
})
console.log(newData);
// 將 newData 丟入 c3 產生器
const chart = c3.generate({
  bindto: "#chart",
  size: {
    width: 200,
    height: 200,
  },
  data: {
    columns: newData,
    type : 'donut',
    colors:{
      台北:'#26C0C7',
      台中:'#5151D3',
      高雄: '#E68618'
    }
  },
  donut: {
    title: "套票地區比重",
    width: 10,
    label: {
      show: false,
    }
  }
});
}
