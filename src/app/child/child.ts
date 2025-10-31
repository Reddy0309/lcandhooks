import { Component, Input, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {

@Input()
  message:string=''

  ngOnChanges(ob:SimpleChanges){
    console.log("current value "+ob['message'].currentValue)
    console.log("previous value "+ob['message'].previousValue)
    console.log('message from parent is '+this.message)
    console.log("OnChange event called")
  }
  ngOnInit(){
    // console.log('message from parent is '+this.message)
    console.log("OnInit event called")
  }

  ngDoCheck(){
    console.log('do check called')
  }

  ngAfterContentInit(){
    console.log('content init called')
  }

  ngAfterContentChecked(){
    console.log('content checked called')
  }

  
  ngAfterViewInit(){
    console.log('view init called')
  }

  ngAfterViewChecked(){
    console.log('view checked called')
  }

ngOnDestroy(){
  console.log('Destroy event called.')
}
}
