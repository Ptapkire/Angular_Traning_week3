(function () {
    var button = document.querySelector('.button');
    var input: HTMLInputElement = <HTMLInputElement>document.querySelector('.form-control');
    var messenger: HTMLElement = document.querySelector('.messenger') as HTMLElement;
    button.addEventListener('click', handleButtonClick('Hello', 'Please Enter Your Name'));

    var name: string = 'John';
    console.log(name);

    var age: number = 18;
    console.log(age);

    var siblings: string[] = ['Lisa', 'Anna', 'Wili'];
    console.log(siblings);

    var attributes: any = { legs: 2, hands: 2, happy: true }
    console.log(attributes)

    function handleButtonClick(prefix, noNameErrMsg) {
        return function () {
            if (input.value.length === 0) {
                if (typeof noNameErrMsg !== 'string') {
                    alert('Something went wrong, and no valid error msg was provided');
                    return;
                }
                alert(noNameErrMsg);
                return;
            }
            if (typeof prefix !== 'string') {
                alert('Improper types for prefix or error msg');
            }
            messenger.innerHTML = prefix + input.value;
        };
    }

})();