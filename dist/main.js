"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const includeInput = document.getElementById('include');
    const excludeInput = document.getElementById('exclude');
    const userIdInput = document.getElementById('userId');
    const minFavesInput = document.getElementById('minFaves');
    const minRetweetsInput = document.getElementById('minRetweets');
    const sinceInput = document.getElementById('since');
    const fromInput = document.getElementById('from');
    const removeDailyTweets = document.getElementById('removeDailyTweets');
    const includeContainer = document.getElementById("include-container");
    const includeAddBtn = document.getElementById('includeAddBtn');
    const excludeContainer = document.getElementById("exclude-container");
    const excludeAddBtn = document.getElementById('excludeAddBtn');
    const searchBtn = document.getElementById('searchBtn');
    const toggleSlider = document.getElementById('toggle-slider');
    let currentIndex = 0;
    const commandData = [
        {
            img: "img/생일축하해료.png",
            command: "#말티즈대장_료_생일이에료",
        },
        {
            img: "img/문의.png",
            command: "@present_ima"
        },
    ];
    const imgEl = document.getElementById('rotatingImg');
    function rotateImage() {
        const { img, command } = commandData[currentIndex];
        imgEl.src = img;
        imgEl.dataset.command = command;
        currentIndex = (currentIndex + 1) % commandData.length;
    }
    if (commandData.length > 0 && imgEl) {
        rotateImage();
        setInterval(rotateImage, 5000);
    }
    imgEl.addEventListener('click', () => {
        const command = imgEl.dataset.command;
        if (command) {
            const encoded = encodeURIComponent(command);
            window.open(`https://x.com/search?q=${encoded}`, '_blank');
        }
        else {
            console.log('데이터 없음');
        }
    });
    //토글 열기
    toggleSlider.addEventListener("change", function () {
        const advancedOptions = document.getElementById("advanced-options");
        if (toggleSlider.checked) {
            advancedOptions === null || advancedOptions === void 0 ? void 0 : advancedOptions.classList.remove("d-none");
        }
        else {
            advancedOptions === null || advancedOptions === void 0 ? void 0 : advancedOptions.classList.add("d-none");
        }
    });
    //일상트윗 제거하기
    removeDailyTweets.addEventListener("change", function () {
        const checked = this.checked;
        minRetweetsInput.value = checked ? "30" : "";
        minFavesInput.value = checked ? "30" : "";
    });
    //필수 검색어 추가
    function createIncludeInput() {
        const row = document.createElement("div");
        row.className = "row g-2 align-items-center mt-1";
        const emptyLabelDiv = document.createElement("div");
        emptyLabelDiv.className = "col-sm-3 col-4"; // 공간 맞추기용
        const inputDiv = document.createElement("div");
        inputDiv.className = "col-sm-5 col-5";
        const input = document.createElement("input");
        input.type = "text";
        input.className = "form-control include";
        input.placeholder = "추가 키워드 입력";
        inputDiv.appendChild(input);
        const btnDiv = document.createElement("div");
        btnDiv.className = "col-sm-1 col-1";
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.style = "font-family:'Pretendard-Regular'";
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
    includeAddBtn.addEventListener('click', () => {
        const newInput = createIncludeInput();
        includeContainer.appendChild(newInput);
    });
    //제외 검색어 추가
    function createExcludeInput() {
        const row = document.createElement("div");
        row.className = "row g-2 align-items-center mt-1";
        const emptyLabelDiv = document.createElement("div");
        emptyLabelDiv.className = "col-sm-3 col-4"; // 공간 맞추기용
        const inputDiv = document.createElement("div");
        inputDiv.className = "col-sm-5 col-5";
        const input = document.createElement("input");
        input.type = "text";
        input.className = "form-control exclude";
        input.placeholder = "제외 키워드 입력";
        inputDiv.appendChild(input);
        const btnDiv = document.createElement("div");
        btnDiv.className = "col-sm-1 col-1";
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.style = "font-family:'Pretendard-Regular'";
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
    excludeAddBtn.addEventListener('click', () => {
        const newInput = createExcludeInput();
        excludeContainer.appendChild(newInput);
    });
    searchBtn.addEventListener('click', function () {
        //최신 input 가져오기
        const includeInputs = includeContainer.querySelectorAll(".include");
        const excludeInputs = excludeContainer.querySelectorAll(".exclude");
        const queryParts = [];
        const include = includeInput.value.trim();
        const exclude = excludeInput.value.trim();
        const userId = userIdInput.value.trim();
        const minFaves = minFavesInput.value.trim();
        const minRetweets = minRetweetsInput.value.trim();
        const since = sinceInput.value.trim() || '';
        const from = fromInput.value.trim();
        if (include) {
            queryParts.push(`"${include}"`);
        }
        includeInputs.forEach((input) => {
            const val = input.value.trim();
            if (val) {
                queryParts.push(`"${val}"`);
            }
        });
        if (exclude) {
            queryParts.push(`-${exclude}`);
        }
        excludeInputs.forEach((input) => {
            const val = input.value.trim();
            if (val) {
                queryParts.push(`-${val}`);
            }
        });
        if (userId) {
            queryParts.push(`(from:${userId})`);
        }
        if (minFaves) {
            queryParts.push(`min_faves:${minFaves}`);
        }
        if (minRetweets) {
            queryParts.push(`min_retweets:${minRetweets}`);
        }
        if (since) {
            queryParts.push(`since:${since}`);
        }
        if (from) {
            queryParts.push(`until:${from}`);
        }
        const finalQuery = queryParts.join(' ');
        //console.log(finalQuery);
        const encodeQuery = encodeURIComponent(finalQuery);
        const urlLink = `https://x.com/search?q=${encodeQuery}`;
        const resultArea = document.getElementById('resultArea');
        const twitterCommandInput = document.getElementById('twitterCommand');
        twitterCommandInput.value = finalQuery;
        resultArea === null || resultArea === void 0 ? void 0 : resultArea.classList.remove('d-none');
        twitterCommandInput.focus();
        const goBtn = document.getElementById('goBtn');
        goBtn.onclick = () => window.open(urlLink, '_blank');
    });
    const copyBtn = document.getElementById('copyBtn');
    copyBtn === null || copyBtn === void 0 ? void 0 : copyBtn.addEventListener('click', () => {
        const twitterCommandInput = document.getElementById('twitterCommand');
        twitterCommandInput.select();
        twitterCommandInput.setSelectionRange(0, 99999); //모바일 호환?
        document.execCommand('copy');
        alert('명령어가 복사되었습니다!');
    });
});
