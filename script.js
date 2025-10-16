function toRoman(num){
    const romanMap=[
        { value:1000,numeral:'M'},
        { value:900,numeral:'CM'},
        { value:500,numeral:'D'},
        { value:400,numeral:'CD'},
        { value:100,numeral:'C'},
        { value:90,numeral:'XC'},
        { value:50,numeral:'L'},
        { value:40,numeral:'XL'},
        { value:10,numeral:'X'},
        { value:9,numeral:'IX'},
        { value:5,numeral:'V'},
        { value:4,numeral:'IV'},
        { value:1,numeral:'I'},
];
let result='';
for(const {value,numeral} of romanMap){
while(num>=value){
    result+=numeral;
    num-=value;
}
}
return result;
}
document.getElementById('convertBtn').addEventListener('click',()=>{
    const numberInput=parseInt(document.getElementById('numberInput').value);
    const output=document.getElementById('output');
    if(numberInput=='' || numberInput<0 ){
        alert('Please enter a vlid Number');
    }else{
        output.textContent=toRoman(numberInput);
    }
})
document.getElementById('copyBtn').addEventListener('click',()=>{
    const text=document.getElementById('output').textContent;
    navigator.clipboard.writeText(text);
});
document.getElementById('resetBtn').addEventListener('click',()=>{
    document.getElementById('output').textContent='';
    document.getElementById('numberInput').value='';
})