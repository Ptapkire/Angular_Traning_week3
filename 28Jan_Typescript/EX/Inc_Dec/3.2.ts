class DOM
{
     private incBtn: HTMLElement;
     private decBtn: HTMLElement;
     private counter: HTMLElement;

     public _getDom(selector: string): HTMLElement
     { 
          return document.querySelector(selector) as HTMLElement;
     }
    
     constructor(){
         this.incBtn=this._getDom('#Incbtn');
         this.decBtn=this._getDom('#Decbtn');
          this.counter=this._getDom('#counter');
     }
    
     public _incBtn():HTMLElement{
            return this.incBtn;
     }
     public _decBtn():HTMLElement{
        return this.decBtn;
     }
     
     public _counter():number
     {
          return parseInt(this.counter.innerText);
     }

     set _count(value:number)
     {
         this.counter.innerText=value.toString();
     }





}