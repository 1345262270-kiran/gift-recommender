function recommendGift() {

    let target = document.getElementById("target").value;
    let budget = Number(document.getElementById("budget").value);
    let scene = document.getElementById("scene").value;

    let result = `
推荐礼物：定制相册 + 晚餐 + 专属视频

推荐理由：这类礼物不是单纯送东西，而是在制造共同回忆，适合关系维护和情绪表达。

适合指数：⭐⭐⭐⭐⭐

祝福文案：今天不只是你的生日，也是我再次认真喜欢你的日子。
`;
    document.getElementById("result").innerText = result;
}
