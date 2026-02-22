class Greeter{
    private _messenger:HTMLElement; 
    greeting:string;

    constructor(msg:string)
    {
         this._messenger=document.querySelector('#messenger') as HTMLElement;
         this.greeting=msg;
    }

   
    public greet(){
          this._messenger.innerText=this.greeting;
    }
};

let greeter = new Greeter("Hello To TS World");
greeter.greet();