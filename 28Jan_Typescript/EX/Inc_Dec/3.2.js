var DOM = /** @class */ (function () {
    function DOM() {
        this.incBtn = this._getDom('#Incbtn');
        this.decBtn = this._getDom('#Decbtn');
        this.counter = this._getDom('#counter');
    }
    DOM.prototype._getDom = function (selector) {
        return document.querySelector(selector);
    };
    DOM.prototype._incBtn = function () {
        return this.incBtn;
    };
    DOM.prototype._decBtn = function () {
        return this.decBtn;
    };
    DOM.prototype._counter = function () {
        return parseInt(this.counter.innerText);
    };
    Object.defineProperty(DOM.prototype, "_count", {
        set: function (value) {
            this.counter.innerText = value.toString();
        },
        enumerable: false,
        configurable: true
    });
    return DOM;
}());
