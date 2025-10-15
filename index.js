var colors;
(function (colors) {
    colors[colors["red"] = 0] = "red";
    colors[colors["green"] = 1] = "green";
    colors[colors["blue"] = 2] = "blue";
})(colors || (colors = {}));
var username = "Name";
var age = 0;
var button = document.getElementById('mainBTN');
var select = document.getElementById('mainSL');
var div = document.getElementById('mainD');
var hobbyel = document.getElementById('hobbyInp');
var stagel = document.getElementById('stagInp');
username = prompt("Введи своє ім'я", "Відсутнє");
age = Number(prompt("Введи свій вік", "0"));
function cycleEnum(container) {
    var elemType = "";
    if (container instanceof HTMLSelectElement) {
        elemType = "option";
    }
    else if (container instanceof HTMLUListElement) {
        elemType = "li";
    }
    for (var color in colors) {
        if (isNaN(Number(color))) {
            var listEl = document.createElement(elemType);
            listEl.textContent = color;
            container.appendChild(listEl);
        }
    }
}
function greet(hobby, stag) {
    if (hobby === void 0) { hobby = ""; }
    if (stag === void 0) { stag = 0; }
    if (hobby == "")
        return "\u041F\u0440\u0438\u0432\u0456\u0442, ".concat(username, "! \u0422\u043E\u0431\u0456 ").concat(age, " \u0440\u043E\u043A\u0438.");
    else if (stag > 5)
        return "\u041F\u0440\u0438\u0432\u0456\u0442, ".concat(username, "! \u0422\u043E\u0431\u0456 ").concat(age, " \u0440\u043E\u043A\u0438. \u0422\u0432\u043E\u0454 \u0445\u043E\u0431\u0431\u0456 \u2014 ").concat(hobby, ". \u0412\u0430\u0443, \u0442\u0438 \u0441\u043F\u0440\u0430\u0432\u0436\u043D\u0456\u0439 \u0435\u043A\u0441\u043F\u0435\u0440\u0442 \u0443 ").concat(hobby, "!");
    else if (stag >= 1)
        return "\u041F\u0440\u0438\u0432\u0456\u0442, ".concat(username, "! \u0422\u043E\u0431\u0456 ").concat(age, " \u0440\u043E\u043A\u0438. \u0422\u0432\u043E\u0454 \u0445\u043E\u0431\u0431\u0456 \u2014 ").concat(hobby, ". \u0427\u0443\u0434\u043E\u0432\u043E, \u0442\u0438 \u0432\u0436\u0435 \u043C\u0430\u0454\u0448 \u0434\u043E\u0441\u0432\u0456\u0434 \u0443 ").concat(hobby, "!");
    else
        return "\u041F\u0440\u0438\u0432\u0456\u0442, ".concat(username, "! \u0422\u043E\u0431\u0456 ").concat(age, " \u0440\u043E\u043A\u0438. \u0422\u0432\u043E\u0454 \u0445\u043E\u0431\u0431\u0456 \u2014 ").concat(hobby, ". \u0412\u0441\u0435 \u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0443! \u041F\u043E\u0447\u0438\u043D\u0430\u0442\u0438 \u043D\u043E\u0432\u0435 \u0445\u043E\u0431\u0456 \u2014 \u0446\u0435 \u0446\u0456\u043A\u0430\u0432\u043E.");
}
alert(greet());
cycleEnum(select);
button.addEventListener('click', function (e) {
    div.textContent = greet(hobbyel.value, Number(stagel.value));
    var list = document.createElement("ul");
    cycleEnum(list);
    div.appendChild(list);
    var newColor = select.value;
    div.style.backgroundColor = newColor;
});
