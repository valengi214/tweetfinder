

document.addEventListener("DOMContentLoaded",()=>{
const includeInput=document.getElementById('include')as HTMLInputElement;
const excludeInput=document.getElementById('exclude')as HTMLInputElement;
const userIdInput=document.getElementById('userId')as HTMLInputElement;
const minFavesInput=document.getElementById('minFaves')as HTMLInputElement;
const minRetweetsInput=document.getElementById('minRetweets')as HTMLInputElement;
const sinceInput = document.getElementById('since') as HTMLInputElement;
const fromInput = document.getElementById('from') as HTMLInputElement;
const removeDailyTweets=document.getElementById('removeDailyTweets') as HTMLInputElement;

const includeContainer=document.getElementById("include-container")as HTMLElement;
const includeAddBtn=document.getElementById('includeAddBtn')as HTMLButtonElement;
const excludeContainer=document.getElementById("exclude-container")as HTMLElement;
const excludeAddBtn=document.getElementById('excludeAddBtn')as HTMLButtonElement;
const searchBtn=document.getElementById('searchBtn')as HTMLButtonElement;
const toggleSlider=document.getElementById('toggle-slider')as HTMLInputElement;

type CommandItem = {
  img: string;
  command: string;
};
let currentIndex=0; 
const commandData:CommandItem[]=[
    {
    img: "img/생일축하해료.png",
    command: "#말티즈대장_료_생일이에료",
  },
  {
    img: "img/문의.png",
    command: "@present_ima"
  },
];

const imgEl=document.getElementById('rotatingImg')as HTMLImageElement;

function rotateImage() {
  
   const { img, command } = commandData[currentIndex];
  imgEl.src = img;
  imgEl.dataset.command = command;
  currentIndex = (currentIndex + 1) % commandData.length;
}

if (commandData.length>0&&imgEl){
    rotateImage();
    setInterval(rotateImage,5000);
}
    imgEl.addEventListener('click', () => {
        const command = imgEl.dataset.command;
        if (command) {
            const encoded = encodeURIComponent(command);
            window.open(`https://x.com/search?q=${encoded}`, '_blank');
  }else{console.log('데이터 없음');}
});
    



//토글 열기
toggleSlider.addEventListener("change",function(){
    const advancedOptions=document.getElementById("advanced-options");
    if(toggleSlider.checked){
        advancedOptions?.classList.remove("d-none");
    }else{
        advancedOptions?.classList.add("d-none");
    }
    
})
//일상트윗 제거하기
removeDailyTweets.addEventListener("change",function(){
    const checked=this.checked;
    minRetweetsInput.value=checked?"30":"";
    minFavesInput.value=checked?"30":"";

})
//필수 검색어 추가
function createIncludeInput():HTMLDivElement{
    const row=document.createElement("div");
    row.className="row g-2 align-items-center mt-1";

    const emptyLabelDiv = document.createElement("div");
    emptyLabelDiv.className = "col-sm-3 col-4"; // 공간 맞추기용

    const inputDiv=document.createElement("div");
    inputDiv.className="col-sm-5 col-5";
    const input=document.createElement("input");
    input.type="text";
    input.className="form-control include";
    input.placeholder="추가 키워드 입력";
    inputDiv.appendChild(input);

    const btnDiv=document.createElement("div");
    btnDiv.className="col-sm-1 col-1";
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.style="font-family:'Pretendard-Regular'";
    removeBtn.className = "btn btn-outline-danger remove-include btn-sm";
    removeBtn.textContent = "x";
    removeBtn.addEventListener("click", () => {
        includeContainer.removeChild(row);
    });
    btnDiv.appendChild(removeBtn);

    row.appendChild(emptyLabelDiv);
    row.appendChild(inputDiv);
    row.appendChild(btnDiv);

    return row;
}
//필수 검색어 늘리기
includeAddBtn.addEventListener('click',()=>{
    const newInput=createIncludeInput();
    includeContainer.appendChild(newInput);

})
//제외 검색어 추가
function createExcludeInput():HTMLDivElement{
    const row=document.createElement("div");
    row.className="row g-2 align-items-center mt-1";

    const emptyLabelDiv = document.createElement("div");
    emptyLabelDiv.className = "col-sm-3 col-4"; // 공간 맞추기용

    const inputDiv=document.createElement("div");
    inputDiv.className="col-sm-5 col-5";
    const input=document.createElement("input");
    input.type="text";
    input.className="form-control exclude";
    input.placeholder="제외 키워드 입력";
    inputDiv.appendChild(input);

    const btnDiv=document.createElement("div");
    btnDiv.className="col-sm-1 col-1";
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";    
    removeBtn.style="font-family:'Pretendard-Regular'";
    removeBtn.className = "btn btn-outline-danger remove-exclude btn-sm";
    removeBtn.textContent = "x";
    removeBtn.addEventListener("click", () => {
        excludeContainer.removeChild(row);
    });
    btnDiv.appendChild(removeBtn);

    row.appendChild(emptyLabelDiv);
    row.appendChild(inputDiv);
    row.appendChild(btnDiv);

    return row;
}
//제외 검색어 늘리기
excludeAddBtn.addEventListener('click',()=>{
    const newInput=createExcludeInput();
    excludeContainer.appendChild(newInput);

})

searchBtn.addEventListener('click',function(){
    //최신 input 가져오기
    const includeInputs=includeContainer.querySelectorAll<HTMLInputElement>(".include");
    const excludeInputs=excludeContainer.querySelectorAll<HTMLInputElement>(".exclude");

    const queryParts:string[]=[];
    const include=includeInput.value.trim();
    const exclude=excludeInput.value.trim();
    const userId=userIdInput.value.trim();
    const minFaves=minFavesInput.value.trim();
    const minRetweets=minRetweetsInput.value.trim();
    const since=sinceInput.value.trim() || '';
    const from=fromInput.value.trim();
    
    
    if(include){queryParts.push(`"${include}"`);}
    includeInputs.forEach((input) =>{
        const val=input.value.trim();
        if(val){
            queryParts.push(`"${val}"`);
        }
    });
   
    if(exclude){ queryParts.push(`-${exclude}`);}
    excludeInputs.forEach((input) =>{
        const val=input.value.trim();
        if(val){
            queryParts.push(`-${val}`);
        }
    });
   
    if(userId){queryParts.push(`(from:${userId})`);}
    if(minFaves){ queryParts.push(`min_faves:${minFaves}`);}
    if(minRetweets){queryParts.push(`min_retweets:${minRetweets}`);}
    if(since){ queryParts.push(`since:${since}`);}
    if(from){queryParts.push(`until:${from}`);}

    const finalQuery=queryParts.join(' ');

    //console.log(finalQuery);
    const encodeQuery=encodeURIComponent(finalQuery);
    const urlLink=`https://x.com/search?q=${encodeQuery}`;

    const resultArea=document.getElementById('resultArea');
    const twitterCommandInput=document.getElementById('twitterCommand') as HTMLInputElement;
    twitterCommandInput.value=finalQuery;
    resultArea?.classList.remove('d-none');
    twitterCommandInput.focus();

    const goBtn=document.getElementById('goBtn')!;
    goBtn.onclick=()=> window.open(urlLink,'_blank');
    
})

const copyBtn=document.getElementById('copyBtn');
copyBtn?.addEventListener('click',()=>{
    const twitterCommandInput=document.getElementById('twitterCommand')as HTMLInputElement;
    twitterCommandInput.select();
    twitterCommandInput.setSelectionRange(0,99999); //모바일 호환?
    document.execCommand('copy');
    alert('명령어가 복사되었습니다!');
})

});