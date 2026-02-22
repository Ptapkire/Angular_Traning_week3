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

    function handleButtonClick(prefix: string, noNameErrMsg: string) {
        return function(e: Event) {
        if(input.value.length === 0) {
        alert(noNameErrMsg);
        return;
        }
        messenger.innerHTML = prefix + input.value;
        }
       }

})();