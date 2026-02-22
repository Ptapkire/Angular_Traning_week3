var Greeter = /** @class */ (function () {
    function Greeter(msg) {
        this._messenger = document.querySelector('#messenger');
        this.greeting = msg;
    }
    Greeter.prototype.greet = function () {
        this._messenger.innerText = this.greeting;
    };
    return Greeter;
}());
;
var greeter = new Greeter("Hello To TS World");
greeter.greet();
