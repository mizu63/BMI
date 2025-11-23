let weight = document.getElementById("weight")
let height = document.getElementById("height")
let result= document.querySelector("h2")
let btn= document.querySelector("button")

btn.addEventListener("click", function(){
    let bmi = weight.value /(height.value * height.value );
     bmi = Math.round(bmi);
   if(bmi < 18.5){
    let imgurl='https://www.shutterstock.com/image-vector/body-mass-index-bmi-classification-600nw-2482010681.jpg'
    result.innerHTML =  `
        <p> score: ${bmi}</p>
        <img src="${imgurl}" alt="BMI Classification" width="300" style="margin-top:10px; border-radius:8px;"> "underweight"
    `;
   }
   else if(bmi < 24.4){
    
    let imgurl='https://www.shutterstock.com/image-vector/body-mass-index-bmi-classification-600nw-2482010681.jpg'
    result.innerHTML =  `
        <p> score: ${bmi}</p>
        <img src="${imgurl}" alt="BMI Classification" width="300" style="margin-top:10px; border-radius:8px;">"normal"
    `;
   }
   else if(bmi < 25.0){
    
    let imgurl='https://www.shutterstock.com/image-vector/body-mass-index-bmi-classification-600nw-2482010681.jpg'
    result.innerHTML =  `
        <p> score: ${bmi}</p>
        <img src="${imgurl}" alt="BMI Classification" width="300" style="margin-top:10px; border-radius:8px;">"Overweight"
    `;
   }else {
    let imgurl = 'https://www.shutterstock.com/image-vector/body-mass-index-bmi-classification-600nw-2482010681.jpg';
    result.innerHTML = `
        <p>Score: ${bmi} </p>
        <img src="${imgurl}" alt="BMI Classification" width="300" style="margin-top:10px; border-radius:8px;">"Obesity"
    `;
}


});