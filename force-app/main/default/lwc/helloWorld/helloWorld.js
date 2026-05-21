import { LightningElement } from 'lwc';

export default class HelloWorld extends LightningElement {

   fnm = 'pinky';
   lnm = 'patra';
   get completeName()
   {
    return this.fnm + ' '+ this.lnm;
   }

   
   
    //track properties
   address = 
   {
    city : 'Melbourne',
    postcode:3008,
    country:'Australia'
,
   }
   
   
   
    //2 way data binding
    fn = 'zero to hero';
    lwc = 'lwc';
    changeHandlers(event)
    {
        this.lwc = event.target.value;
    }



    title = 'zero to hero';
    changeTitle()
    {
        this.title = 'New Title';
    }
    //2 way data binding
    


    name; // by default, this is undefined
    age=30;
    fullname = 'pinky patra';
    showData = false;
    details = 
    {
        name : 'pinky patra',
        age : 30,
        city : 'kolkata'
    }
    userList = ['A','B']
}