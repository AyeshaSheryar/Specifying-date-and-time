let currentDate = new Date(); 
console.log(currentDate);
console.log(currentDate.getDay()); //0-6
console.log(currentDate.getMonth()); //0-11
console.log('Current Date'+currentDate.getDate());//1-31
console.log(currentDate.getFullYear()); //noRange
console.log(currentDate.getHours());//0-23 0-12,23=11
console.log(currentDate.getMinutes());//0-59,0=1min
console.log(currentDate.getSeconds());//0-59b0=1sec
console.log(currentDate.getMilliseconds());//0-999 =1000ms=1sec
console.log(currentDate.getTime());//28 0ct 2025 since 12am how many miliseconds spend 
console.log(currentDate.getTimezoneOffset());