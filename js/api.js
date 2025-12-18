
const apiKey = "xxxxxxx"; // OpenWeatherMapのAPIキー

$("#checkBtn").on("click", function () {
  const date = $("#gameDate").val();
  const stadium = $("#stadium").val();

  // 球場座標マップ
  const stadiums = {
    tokyo: { lat: 35.7056, lon: 139.7519 },
    osaka: { lat: 34.6695, lon: 135.4768 },
    nagoya: { lat: 35.1856, lon: 136.8993 }
  };

  const { lat, lon } = stadiums[stadium];

  // 天気API呼び出し
  $.getJSON(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=ja&appid=${apiKey}`, function (data) {
    $("#temp").text(data.main.temp);
    $("#weather").text(data.weather[0].description);
    $("#pop").text(data.clouds.all); // 簡易的に雲量を降水確率代わりに
  });

  // 参加人数ランダム生成
  const participants = Math.floor(Math.random() * 20) + 5; // 5〜25人
  $("#count").text(participants);
  $("#participants").empty();
  for (let i = 1; i <= participants; i++) {
    $("#participants").append(`<li>選手${i}</li>`);
  }

  // 判定ロジック
  let decision = "試合決行！";
  if ($("#pop").text() > 70 || participants < 9) {
    decision = "中止…";
  }
  $("#decision").text(decision);
});