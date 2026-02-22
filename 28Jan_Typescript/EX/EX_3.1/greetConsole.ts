class Greeter{
     private greeting:string;

    public constructor(msg:string)
     {
          this.greeting=msg;
     }

     public greet():string{
          return this.greeting;
     }
};

let greeter=new Greeter("Hello World");
console.log(greeter.greet()); 
