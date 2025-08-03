
/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var people = 2;
var perPersonAsset = area / people;
console.log(perPersonAsset);

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if(money>=25000){
    console.log("Laptop");
}
else if(money>=10000 && money<25000){
    console.log("Cycle");
}
else{
    console.log("Chocolate");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
for(var Day = 1; Day<=lastDay; Day++){
    if(Day%3 === 0){
        console.log(Day + " - medicine");
    }
    else{
        console.log(Day + " - rest");
    }
}

/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
var extension = fileName.split('.').pop().toLowerCase();
//write your code here
if(fileName.startsWith('#')){
    console.log("Store");
}
else if(extension === 'pdf'  || extension === 'docx' || extension === 'mp4'){
    console.log("Store");
}
else{
    console.log("Delete");
}

/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
var Email = student.name.concat(".",student.roll,".",student.department,"@ph.ac.bd");
console.log(Email);

/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var salaryIncrement = 0.05;
var finalSalary = startingSalary;

for(var Year = 1; Year<=experience; Year++){
    finalSalary = (finalSalary * 0.05) + finalSalary;
}

console.log(finalSalary.toFixed(2));